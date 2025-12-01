const inventory = require("./inventory");

function problem6(inventory) {
    BMWAndAudi = [];
    for (let i = 0; i < inventory.length; i++) {
        if (inventory[i].car_make === "Audi" || inventory[i].car_make === "BMW") {
            BMWAndAudi.push(inventory[i])
        }
    }
    return BMWAndAudi

}
console.log(problem6(inventory));

module.exports = problem6;