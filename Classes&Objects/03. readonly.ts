class BankAccount1 {
  public readonly accountNum: number;
  bal: number;

  constructor(accountNum: number, bal: number) {
    this.accountNum = accountNum;
    this.bal = bal;
  }
}

const acc = new BankAccount1(123456, 5000);

acc.bal = 7000; // ✅ Allowed

// acc.accountNum = 999999; ❌ Error

/*

readonly vs const:
CONST

    -Works for variables.
    const PI = 3.14;
    -Cannot reassign.

READONLY

    -Works for object or class properties.
    readonly rollNo: number;
    -Cannot modify the property after initialization.

*/
