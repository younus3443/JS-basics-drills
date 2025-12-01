const inventory = require("./inventory");

function problem5(inventory) {
    count = 0;
    for (let i = 0; i < inventory.length; i++) {
        if (inventory[i].car_year < 2000) {
            count++
        }
    }
    return count;
}
console.log(problem5(inventory));

module.exports = problem5;