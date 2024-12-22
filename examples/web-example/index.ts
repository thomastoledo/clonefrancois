import { deepClone } from 'clonefrancois';

const original = { a: 1, b: { c: 2 } };
const clone = deepClone(original);

document.body.innerHTML = `
  <h1>Clonefrancois Web Example</h1>
  <p>Original: ${JSON.stringify(original)}</p>
  <p>Clone: ${JSON.stringify(clone)}</p>
  <p>Are the objects equal? ${original === clone}</p>
`;
