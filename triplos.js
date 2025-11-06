
// 1: r = a + b - c * d

let t1 = c * d;
let t2 = a + b;
let t3 = t2 - t1;
let r = t3;


// 2: x = (m * n) / (p + q) - r

let t4 = m * n;
let t5 = p + q;
let t6 = t4 / t5;
let t7 = t6 - r;
let x = t7;


// 3: total = (a + b + c) * (d - e)

let t8 = a + b;
let t9 = t8 + c;
let t10 = d - e;
let t11 = t9 * t10;
let total = t11;


// 4: val = a * (b + c / d) - e

let t12 = c / d;
let t13 = b + t12;
let t14 = a * t13;
let t15 = t14 - e;
let val = t15;


// 5: z = (x + y) * (a - b) / (c + d)

let t16 = x + y;
let t17 = a - b;
let t18 = c + d;
let t19 = t16 * t17;
let t20 = t19 / t18;
let z = t20;

