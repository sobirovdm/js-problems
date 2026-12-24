// Arraydagi falsy qiymatga ega elementlarni alohida arrayga ajratib oling.

const data = [null, 'false', 0, 99, false, undefined, '', NaN, '0'];


// 1-usul for loop yordamida:
// const falsyData = [];

// for (let i = 0; i < data.length; i++) {
//     if (!data[i])
//         falsyData.push(data[i]);
// }

// console.log(falsyData);


// 2-usul for...of yordamida:
// const falsyData = [];

// for (let value of data) {
//     if (!value)
//         falsyData.push(value);
// }

// console.log(falsyData);


// 3-usul forEach() metodi yordamida:
const falsyData = [];

data.forEach(value => {
    if (!value)
        falsyData.push(value);
})

console.log(falsyData);