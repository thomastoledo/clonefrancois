"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const clonefrancois_1 = require("clonefrancois");
const original = { a: 1, b: { c: 2 } };
const clone = (0, clonefrancois_1.deepClone)(original);
console.log('Original:', original);
console.log('Clone:', clone);
console.log('Are the objects equal?', original === clone);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJzb3VyY2VSb290IjoiL2hvbWUvbnVnZXRjaGFyL0RvY3VtZW50cy91dGlscy9jbG9uZWZyYW5jb2lzL2V4YW1wbGVzL25vZGUtZXhhbXBsZS8iLCJzb3VyY2VzIjpbImluZGV4LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBQUEsaURBQTBDO0FBRTFDLE1BQU0sUUFBUSxHQUFHLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztBQUN2QyxNQUFNLEtBQUssR0FBRyxJQUFBLHlCQUFTLEVBQUMsUUFBUSxDQUFDLENBQUM7QUFFbEMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxXQUFXLEVBQUUsUUFBUSxDQUFDLENBQUM7QUFDbkMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxRQUFRLEVBQUUsS0FBSyxDQUFDLENBQUM7QUFDN0IsT0FBTyxDQUFDLEdBQUcsQ0FBQyx3QkFBd0IsRUFBRSxRQUFRLEtBQUssS0FBSyxDQUFDLENBQUMifQ==