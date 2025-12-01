const inventory = require('./inventory');

function problem4(inventory) {
    all_years = []
    for (let i = 0; i < inventory.length; i++) {
        all_years.push(inventory[i].car_year)

    }
    return all_years

}
console.log(problem4(inventory));

module.exports = problem4;