// 1-masala. Arraydagi string tipidagi elementning indeksini toping.
// const array = [[false, true], [1,2], 99, 'yaxshi'];


// 1-usul for loop yordamida:
// for (let i = 0; i < array.length; i++) {
//     if (typeof array[i] === 'string')
//         console.log('String indeksi: ', i);
// }


// 2-usul forEach metodi yordamida:
// array.forEach((value, index) => {
//     if (typeof value === 'string')
//         console.log('String indeksi: ', index);
// });


// 3-usul findIndex metodi yordamida:
// let el = array.findIndex(el => typeof el === 'string');
// console.log(el);



// 2-masala. Array ichidagi array tipidagi elementlarni alohida arrayga ajratib oling.
// Kutilayotgan natija: [1,2,3,4,5,6]
// const data = [[1,2,3], 'qizil', [4,5,6], true, false];

// let newData = [];

// data.forEach(el => {
//     if (Array.isArray(el))
//         newData.push(...el)
// });

// console.log(newData);



// 3-masala. Arraydagi falsy qiymatga ega elementlarni alohida arrayga ajratib oling.
const data = [null, 'false', 0, 99, false, undefined, '', NaN, '0'];

let falsyData = [];

data.forEach(el => {
    if (!el)
        falsyData.push(el)
});

console.log(falsyData);