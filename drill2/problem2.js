const inventory = require('./inventory');

function problem2(inventory) {
    const result = inventory.filter((x) => x.id === inventory.length).map((x) => `Last car is a ${x.car_make} ${x.car_model}`)[0]
    return result
}

console.log(problem2(inventory));

module.exports = problem2;