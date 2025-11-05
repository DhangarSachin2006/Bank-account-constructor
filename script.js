// Constructor function for BankAccount
function BankAccount(initialBalance) {
  this.balance = initialBalance;
}

// Method to deposit money
BankAccount.prototype.deposit = function(amount) {
  this.balance += amount;
  console.log(`💰 Deposited: ₹${amount}. New Balance: ₹${this.balance}`);
};

// Method to withdraw money
BankAccount.prototype.withdraw = function(amount) {
  if (amount > this.balance) {
    console.log("❌ Insufficient balance!");
  } else {
    this.balance -= amount;
    console.log(`🏧 Withdrawn: ₹${amount}. New Balance: ₹${this.balance}`);
  }
};

// Create a bank account instance
const myAccount = new BankAccount(1000);

// Perform operations
myAccount.deposit(500);   // Adds ₹500
myAccount.withdraw(300);  // Subtracts ₹300
myAccount.withdraw(1500); // Insufficient balance
