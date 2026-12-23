const assert = require("assert");

class OrderService {
  constructor() {
    this.items = [];
  }

  addItem(item) {
    this.items.push(item);
  }

  calculateTotal() {
    return this.items.reduce((total, item) => total + item.price, 0);
  }
}

const order = new OrderService();

order.addItem({ name: "Laptop", price: 1000 });
order.addItem({ name: "Mouse", price: 50 });

assert.strictEqual(order.calculateTotal(), 1050);

console.log("All tests passed!");
