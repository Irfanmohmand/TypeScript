let response: any = "42";

let numericLength: number = (response as string).length;

type book = {
  name: string;
};

let bookString = '{"name": "who moved my cheese"}';
let bookObject = JSON.parse(bookString) as book; // it means 100% the object will be the book;

// when we remove as book then bookObject will not give suggect like bookObject.
console.log(bookObject);

// For instance
const inputElement = document.getElementById("username") as HTMLInputElement;

let value: any;

value = "name";
value = [1, 2, 3, 4];
value = 2.4;
value.toUpperCase();

let newValue: unknown;

newValue = "name";
newValue = [1, 2, 3, 4];
newValue = 2.4;
// newValue.toUpperCase(); show error bcs in unknown you can just assign the value not use that

if (typeof newValue === "string") {
  newValue.toUpperCase();
}

try {
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
  console.log("Error", error);
}

type Role = "admin" | "user" | "superadmin";

function redirectBaseOnRole(role: Role): void {
  if (role === "admin") {
    console.log("Redirecting to admin role");
    return;
  }
  if (role === "user") {
    console.log("Redirecting to user role");
    return;
  }
  role; // the role show now never bcs we defined all
  //  condition so no need of role then, we use of that when one or
  // more condition remail like there are two role admin and user.
  //  we define condition for each role so there is no need of
  //  defineing role again in the last it will show the never type.
  // we use that when the condition are three and we define two condition like superadmin is the another condition.
}
