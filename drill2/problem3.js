const inventory = require('./inventory');

function problem3(inventory) {
    const result = inventory.map((car) => car.car_model).sort()
    return result
}
console.log(problem3(inventory));

module.exports = problem3;