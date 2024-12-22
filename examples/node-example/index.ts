import { deepClone } from 'clonefrancois';

const original = { a: 1, b: { c: 2 } };
const clone = deepClone(original);

console.log('Original:', original);
console.log('Clone:', clone);
console.log('Are the objects equal?', original === clone);
