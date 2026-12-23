class OrderService {
  constructor() {
    this.items = [];
  }
}

OrderService.prototype.addItem = function(item) {
  this.items.push(item);
};
// sua comment va format code

OrderService.prototype.calculateTotal = function() {
  return this.items.reduce((total, item) => total + item.price, 0);
};
console.log('DEBUG: test order service');
