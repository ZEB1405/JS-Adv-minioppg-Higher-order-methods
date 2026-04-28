const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" },
];

// Filters through the array of objects and tests if each element is less than 200 then creates a new array with those products.
const cheapItems = products.filter(function (product) {
  return product.price < 200;
});
console.log(cheapItems);

// Maps through the array of objects and creates a new array with just the names of the products.
const names = products.map(function (product) {
  return product.name;
});
console.log(names);

// Filters through the array of objects and tests if each element's category is "electronics" then creates a new array with those products.
const electronics = products.filter(function (product) {
  return product.category === "electronics";
});
console.log(electronics);

// Tests if at least one product has a price greater than or equal to 1000 and returns true if it does, otherwise false.
const expensiveItems = products.some(function (product) {
  return product.price >= 1000;
});
console.log(expensiveItems);

// Reduces the array of objects to a single value by summing up the price of all products, starting with an initial value of 0.
const totalPrice = Math.round(
  products.reduce(function (total, product) {
    return total + product.price;
  }, 0),
);
console.log(totalPrice);
