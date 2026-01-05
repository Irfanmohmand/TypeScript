function getChai(kind: string | number) {
  if (typeof kind === "string") {
    return `Making ${kind} chai....`;
  }
  return `Chai order: ${kind}`;
}

// serving chai
function serveChai(msg?: string) {
  if (msg) {
    return `Serving ${msg}`;
  }
  return `Serving default masala chai.`;
}

function orderChai(size: "small" | "medium" | "large") {
  if (size === "small") {
    return `Small cuting chai`;
  }
  if (size === "medium" || size === "large") {
    return `Make extra chai.`;
  }
  return `Chai order: ${size}`;
}

class kulhadChai {
  serve() {
    return `Kulhad chai`;
  }
}

class cuttingChai {
  serve() {
    return `Cutting chai`;
  }
}

function serve(chai: kulhadChai | cuttingChai) {
  if (chai instanceof kulhadChai) {
    return chai.serve();
  }
}

//  we can also make types as a custom like below

type chaiOrder = {
  type: string;
  sugar: number;
};

// we are creating an object and we create give any type which are present in chaiOrder like strin,number etc

/*
Why do we use obj: any in isChaiOrder?
function isChaiOrder(obj: any): obj is chaiOrder
Because:
We don’t know what will come into the function
It could be a string, number, object, null, anything
So we use any and then manually check its shape.
*/

// this function just check the chaiOrder type is correct or not
function isChaiOrder(obj: any): obj is chaiOrder {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.sugar === "number"
  );
}

function serveOrder(item: chaiOrder | string) {
  if (isChaiOrder(item)) {
    return `Serving ${item.type} chai with ${item.sugar} sugar`;
  }
  return `Serving custom chai ${item}`;
}

type masalaChai = { type: "masalaChai"; specialLevel: number };
type gingerChai = { type: "gingerChai"; amount: number };
type elachiChai = { type: "elachiChai"; aroma: number };

type chai = masalaChai | gingerChai | elachiChai;

function makeChai(order: chai) {
  switch (order.type) {
    case "elachiChai":
      return `Elachi Chai`;
      break;
    case "gingerChai":
      return `Ginger Chai`;
      break;
    case "masalaChai":
      return `Masala Chai`;
      break;
  }
}

function brew(order: masalaChai | gingerChai) {
  if ("specialLevel" in order) {
    //
  }
}

function isStringArr(arr: unknown): arr is string[] {
  //
}
