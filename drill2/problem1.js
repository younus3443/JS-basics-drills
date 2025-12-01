const inventory = require('./inventory');

function problem1(inventory) {
    const result = inventory.filter((x) => x.id === 33).map((x) => `Car 33 is a ${x.car_year} ${x.car_make} ${x.car_model}`)[0]
    return result
}

console.log(problem1(inventory));

module.exports = problem1;