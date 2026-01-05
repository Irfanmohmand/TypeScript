"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// its mean this would be number or string if we use 1 instead of string it is acceptable.
let subs = "1M";
let apiRequestStatus = "pending";
let airLineSeat = "asile";
airLineSeat: "asile";
const orders = ["12", "20", "28", "42"];
let currentOrdr;
for (let order of orders) {
    if (order === "28") {
        currentOrdr = order;
        break;
    }
    currentOrdr = "11";
}
console.log(currentOrdr);
//# sourceMappingURL=index.js.map