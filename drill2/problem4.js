const inventory = require('./inventory');

function problem4(inventory) {
    const result = inventory.map((car) => car.car_year)
    return result
}

console.log(problem4(inventory));

module.exports = problem4;