interface ICacheValue {
    key: string;
    value: string;
    prev: string | null;
    next: string | null;
}

/** 
 * Least Recently Used Cache
 * 100 3-second base64 audio string should take up a bit over half a GB of Memory
 */ 
export class LRUCache {
    private capacity: number;
    private cache: Map<string, ICacheValue>;
    private head: string | null;
    protected tail: string | null;
  
    constructor(capacity: number = 100) {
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
  
    private addToFront(key: string, value: string): void {
        const newNode = {
            key,
            value,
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
  
    public get(key: string): string | undefined {
        const entry = this.cache.get(key);

        if (entry) {
            const { value } = entry;
            this.removeNode(key);
            this.addToFront(key, value);
            return value;
        }

        return undefined;
    }
  
    protected put(key: string, value: string): boolean {
        let retVal = false;

        if (this.cache.has(key)) {
            this.removeNode(key);
            retVal = true;
        } else if (this.cache.size >= this.capacity) {
            if (this.tail !== null) {
                this.removeNode(this.tail);
                retVal = true;
            }
        }

        this.addToFront(key, value);
        return retVal;
    }
  
    public display(): void {
        let current = this.head;

        while (current !== null) {
            const node = this.cache.get(current);

            if (node) {
                console.log(`Key: ${node.key}, Value: ${node.value}`);
                current = node.next;
            } else {
                break;
            }
        }
    }
}
  
const remove = (key: string): void => {
    console.log('Remove [', key, ']');
};

const add = (key: string, value: string): void => {
    console.log('Add [', key, '->', value, ']');
};

/**
 * Dynamic Least Recently Used Cache
 */
export class DLRUCache extends LRUCache {
  
    put(key: string, value: string): boolean {
        const curTail = { key: this.tail };
        const isPut = super.put(key, value);

        if (isPut && curTail.key) {
            remove(curTail.key);
        }

        add(key, value);

        return true;
    }
}
