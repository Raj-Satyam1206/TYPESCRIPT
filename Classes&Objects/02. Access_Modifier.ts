class BankAccount {
  private balance = 5000;
  public age: number = 25;

  deposit(amount: number) {
    this.balance += amount;
  }
  // When we are using a parameter or calling a function inside a method , and that parameter or that function is not a part of that method , then we use "this" to access that paramter / function.

  showBalance() {
    console.log(this.balance);
  }
}

const account = new BankAccount();

account.deposit(3000);

account.showBalance();

/* 
account.balance = 3000;
ERROR

*/
