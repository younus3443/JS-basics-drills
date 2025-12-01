const inventory = require("./inventory");

function problem2(inventory) {
    const last = inventory.length - 1
    return `Last car is a ${inventory[last].car_make} ${inventory[last].car_model}`
}
console.log(problem2(inventory))

module.exports = problem2;