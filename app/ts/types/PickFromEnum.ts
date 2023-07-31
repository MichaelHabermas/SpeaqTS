// Gets the key of an object by its value
export function getKeyByValue<T extends Record<keyof T, string>>(obj: T, value: string): keyof T | undefined {
    return Object.keys(obj).find((key) => obj[key] === value) as keyof T;
}

type InternalTuple<TElement, Count extends number, TArray extends TElement[] = []> = Count extends TArray['length']
    ? TArray
    : InternalTuple<TElement, Count, [...TArray, TElement]>;

/**
 * Allows you to make an array of a specific number of the same type
 */
export type Tuple<TElement, Count extends number> = InternalTuple<TElement, Count>;

export function keysOf<T extends object>(obj: T): Array<keyof T> {
    return Object.keys(obj) as Array<keyof T>;
}

/**
 * Type for the property keys of an object that have corresponding property values of a specific type.
 */
export type KeyForType<TParent extends object, TProperty> = { [key in keyof TParent]: TParent[key] extends TProperty ? key : never }[keyof TParent];

/**
 * This type allows you to extract specific values from an enum.
 * Ex.: PickFromEnum<DeckName, DeckName.Numbers1 | DeckName.Food1>
 */
export type PickFromEnum<T, K extends keyof T> = {
    [P in keyof K]: P extends K ? P : never;
};
