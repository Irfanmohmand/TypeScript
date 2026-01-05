type chaiOrder = {
  type: string;
  sugar: number;
  strong: boolean;
};

// we are using the same datatypes in each function, to avoid the same repeatition we should write a type object and use in each function
function makeChai(order: chaiOrder) {
  console.log(order);
}

function serveChai(order: chaiOrder) {
  console.log(order);
}

// interfcae and implements
type teaRecipe = {
  water: number;
  milk: number;
};

// class masalaChai implements teaRecipe {
//   water = 100;
//   milk = 50;
// }

interface CupSize {
  size: "small" | "large";
}

// function Chai implements CupSize // this will not acceptable for this you can use interface and remove =

class Chai implements CupSize {
  size: "small" | "large" = "large";
}

type response = { ok: true } | { ok: false };

class myRes implements response {
  ok: boolean = true;
}

type TeaType = "ginger" | "masala" | "lemon";

function orderChai(t: TeaType) {
  console.log(t);
}

type BaseChai = { teaLeaves: number };
type Extra = { masala: number };

type masalaChai = BaseChai & Extra;

const cup: masalaChai = {
  teaLeaves: 1,
  masala: 2,
};

type user = {
  username: string;
  bio?: string;
};

const u1: user = { username: "Irfan mohmand" };
const u2: user = { username: "Irfan Mohmand", bio: "Bio data" };

type config = {
  readonly appName: string;
  version: number;
};

const cfg: config = {
  appName: "masterji",
  version: 1,
};

// cfg.appName = 'ChaiCode' // we will not change the appName bcs of readOnly.
