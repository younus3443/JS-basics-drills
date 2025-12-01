const inventory = require('./inventory');

function problem6(inventory) {
    const result = inventory.reduce((BMWAndAudi, car) => {
        if (car.car_make === "BMW" || car.car_make === "Audi") {
            BMWAndAudi.push(car)
        }
        return BMWAndAudi
    }, [])
    return JSON.stringify(result)


}
console.log(problem6(inventory));

module.exports = problem6;