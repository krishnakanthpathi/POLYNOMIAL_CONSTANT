const jsonInput1 = [
  ["keys", { n: 4, k: 3 }],
  ["1", { base: "10", value: "4" }],
  ["2", { base: "2", value: "111" }],
  ["3", { base: "10", value: "12" }],
  ["6", { base: "4", value: "213" }]
];

const jsonInput = [
  ["keys", { n: 10, k: 7 }],
  ["1", { base: "6", value: "13444211440455345511" }],
  ["2", { base: "15", value: "aed7015a346d635" }],
  ["3", { base: "15", value: "6aeeb69631c227c" }],
  ["4", { base: "16", value: "e1b5e05623d881f" }],
  ["5", { base: "8", value: "316034514573652620673" }],
  ["6", { base: "3", value: "2122212201122002221120200210011020220200" }],
  ["7", { base: "3", value: "20120221122211000100210021102001201112121" }],
  ["8", { base: "6", value: "20220554335330240002224253" }],
  ["9", { base: "12", value: "45153788322a1255483" }],
  ["10", { base: "7", value: "1101613130313526312514143" }]
];


const n = jsonInput[0][1].n;
const k = jsonInput[0][1].k;

// Compute constant term
let product = 1n; // Using BigInt for large numbers

for (let i = 1; i <= n; i++) {
  const rootObj = jsonInput[i][1];
  const base = rootObj.base;
  const value = rootObj.value;
  
  // Convert string to BigInt in base 10
  const root = BigInt(parseInt(value, base));

  product *= root;
}

// Apply (-1)^n
if (n % 2 !== 0) {
  product = -product;
}

console.log(product);
