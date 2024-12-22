import { deepClone } from './clonefrancois';

describe('deepClone', () => {
  test('clones primitive values', () => {
    expect(deepClone(42)).toBe(42);
    expect(deepClone('hello')).toBe('hello');
    expect(deepClone(true)).toBe(true);
    expect(deepClone(null)).toBe(null);
    expect(deepClone(undefined)).toBe(undefined);
    expect(deepClone(Symbol('sym'))).not.toBe(Symbol('sym')); // Symbols are unique
  });

  test('clones Date objects', () => {
    const date = new Date();
    const clonedDate = deepClone(date);
    expect(clonedDate).toEqual(date);
    expect(clonedDate).not.toBe(date); // Ensure it's a new instance
  });

  test('clones arrays', () => {
    const array = [1, 2, 3, { a: 4 }];
    const clonedArray = deepClone(array);
    expect(clonedArray).toEqual(array);
    expect(clonedArray).not.toBe(array); // Ensure it's a new instance
    expect(clonedArray[3]).not.toBe(array[3]); // Nested object is cloned
  });

  test('clones Maps', () => {
    const map = new Map();
    map.set('key', { nested: 'value' });
    const clonedMap = deepClone(map);
    expect(clonedMap).toEqual(map);
    expect(clonedMap).not.toBe(map);
    expect(clonedMap.get('key')).not.toBe(map.get('key')); // Nested object is cloned
  });

  test('clones Sets', () => {
    const set = new Set();
    const obj = { a: 1 };
    set.add(obj);
    const clonedSet = deepClone(set);
    expect(clonedSet).toEqual(set);
    expect(clonedSet).not.toBe(set);
    clonedSet.forEach((item: {[k: string]: number}) => {
      expect(item).not.toBe(obj); // Ensure items are cloned
    });
  });

  test('clones plain objects', () => {
    const obj = { a: 1, b: { c: 2 } };
    const clonedObj = deepClone(obj);
    expect(clonedObj).toEqual(obj);
    expect(clonedObj).not.toBe(obj);
    expect(clonedObj.b).not.toBe(obj.b); // Nested object is cloned
  });

  test('handles circular references', () => {
    const obj: any = { a: 1 };
    obj.self = obj; // Circular reference
    const clonedObj = deepClone(obj);
    expect(clonedObj).toEqual(obj);
    expect(clonedObj).not.toBe(obj);
    expect(clonedObj.self).toBe(clonedObj); // Circular reference is preserved
  });

  test('throws error for unsupported types', () => {
    const func = () => {};
    expect(() => deepClone(func)).toThrow('Unsupported type');
  });

  test('clones deeply nested structures', () => {
    const nested = {
      a: {
        b: {
          c: {
            d: new Map([
              ['key', new Set([1, 2, 3])],
            ]),
          },
        },
      },
    };
    const clonedNested = deepClone(nested);
    expect(clonedNested).toEqual(nested);
    expect(clonedNested).not.toBe(nested);
    expect(clonedNested.a.b.c.d).not.toBe(nested.a.b.c.d);
    expect(clonedNested.a.b.c.d.get('key')).not.toBe(nested.a.b.c.d.get('key'));
  });
});
