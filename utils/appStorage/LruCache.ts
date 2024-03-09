import { IDbEntry, localDb } from './localSql';

interface ICacheValue {
    key: string;
    // value: string;
    prev: string | null;
    next: string | null;
}

/** 
 * Least Recently Used Cache
 * 100 3-second base64 audio string should take up a bit over half a GB of Memory
 * public display()
 * public put(entry: IDbEntry)
 * public get(key: string)
 */ 
abstract class LRUCache {
    private capacity: number;
    private cache: Map<string, ICacheValue>;
    private head: string | null;
    protected tail: string | null;
  
    // make this 100, then later adjust
    constructor(capacity: number = 7) {
        this.capacity = capacity;
        this.cache = new Map<string, ICacheValue>();
        this.head = null;
        this.tail = null;
    }
  
    private removeNode(key: string): void {
        const node = this.cache.get(key);

        if (node) {
            if (node.prev !== null) {
                const prevNode = this.cache.get(node.prev);

                if (prevNode) {
                    prevNode.next = node.next;
                }
            } else {
                this.head = node.next;
            }
  
            if (node.next !== null) {
                const nextNode = this.cache.get(node.next);

                if (nextNode) {
                    nextNode.prev = node.prev;
                }
            } else {
                this.tail = node.prev;
            }
        }

        this.cache.delete(key);
    }
  
    private addToFront(key: string): void {
        const newNode = {
            key,
            prev: null,
            next: this.head,
        };
  
        if (this.head !== null) {
            const headNode = this.cache.get(this.head);

            if (headNode) {
                headNode.prev = key;
            }
        } else {
            this.tail = key;
        }
  
        this.cache.set(key, newNode);
        this.head = key;
    }
  
    /** 
     * Takes a hashed key and returns the audio file, if it exists.
     */
    public async get(key: string): Promise<string | null> {
        const entry = this.cache.get(key);

        if (entry) {
            const localEntry = await localDb.getAudioEntry(key);

            if (localEntry) {
                this.removeNode(key);
                this.addToFront(key);
                return localEntry.value;
            }
        }

        return null;
    }
  
    /** 
     * Add an entry to the cache.
     */
    protected put(entry: IDbEntry): boolean {
        let retVal = false;

        if (this.cache.has(entry.key)) {
            this.removeNode(entry.key);
            retVal = true;
        } else if (this.cache.size >= this.capacity) {
            if (this.tail !== null) {
                this.removeNode(this.tail);
                retVal = true;
            }
        }

        this.addToFront(entry.key);
        return retVal;
    }
  
    /**
     * Log out all current entries.
     */
    public display(): void {
        let current = this.head;

        while (current !== null) {
            const node = this.cache.get(current);

            if (node) {
                console.log(`Key: ${node.key}`);
                current = node.next;
            } else {
                break;
            }
        }
    }
}
  
const remove = (key: string): void => {
    console.log('Remove [', key, ']');
    localDb.removeEntry(key);
};

const add = (entry: IDbEntry): void => {
    console.log('Add [', entry.key, '->', entry.value.substring(0, 10), ']');
    localDb.addEntry(entry);
};

/**
 * Dynamic Least Recently Used Cache: 
 * public display(); 
 * public put(entry: IDbEntry); 
 * public get(key: string);
 */ 
export class DLRUCache extends LRUCache {
    constructor(capacity: number = 7) {
        super(capacity);
        this.init();
    }   
  
    put(entry: IDbEntry): boolean {
        const curTail = { key: this.tail };
        const isPut = super.put(entry);

        if (isPut && curTail.key) {
            remove(curTail.key);
        }

        add(entry);
        this.display(); // for testing, remove
        
        return true;
    }

    private init (): void {
        localDb.createAudioTable()
            .then((res) => {
                console.log('localDb entries: ', res);
                return localDb.getEntries();
            })
            .then((entries) => {
                console.log('handle entries: ', entries);
                entries.forEach((entry) => {
                    this.put(entry);
                });
            });
    }
}
