const inventory = require('./inventory');

function problem5(inventory) {
    const result = inventory.reduce((total_cars, car) => {
        if (car.car_year < 2000) {
            total_cars++
        }
        return total_cars;

    }, 0)
    return result;

}

console.log(problem5(inventory));

module.exports = problem5;