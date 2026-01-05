// its mean this would be number or string if we use 1 instead of string it is acceptable.
let subs: string | number = "1M";

let apiRequestStatus: "pending" | "success" | "error" = "pending";

let airLineSeat: "asile" | "middle" | "window" = "asile";

airLineSeat: "asile";

const orders = ["12", "20", "28", "42"];
let currentOrdr: string | undefined;

for (let order of orders) {
  if (order === "28") {
    currentOrdr = order;
    break;
  }
  currentOrdr = "11";
}

console.log(currentOrdr);
