const inventory = require('./inventory');

function problem3(inventory) {
    srt_car_model = []
    for (let i = 0; i < inventory.length; i++) {
        srt_car_model.push(inventory[i].car_model)

    }
    return srt_car_model.sort()
}
console.log(problem3(inventory));

module.exports=problem3;