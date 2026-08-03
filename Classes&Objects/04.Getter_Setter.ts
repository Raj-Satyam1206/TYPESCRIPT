class BankAccount2 {
  private _balance = 5000;

  get balance() {
    return this._balance;
  }

  set balance(amount: number) {
    if (amount < 0) {
      console.log("Balance cannot be negative");
      return;
    }

    this._balance = amount;
  }
}

const accnt = new BankAccount2();

accnt.balance = 7000;
//This will call the setter method and set value to 7000

console.log(accnt.balance);
//This will call the getter method and return value

/*
Why use _age instead of age?

If you wrote

set balance(value: number) {
    this.balance = value;  AND NOT this._balance = value;
}

it would call the setter again and again, causing infinite recursion.
So we store the real value in a different property, commonly prefixed with _

*/
