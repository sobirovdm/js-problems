// Array ichidagi array tipidagi elementlarni alohida arrayga ajratib oling.
// Kutilayotgan natija: [1,2,3,4,5,6]

const data = [[1,2,3], 'qizil', [4,5,6], true, false];


// 1-usul for loop yordamida:
/*
const newData = [];
for (let i = 0; i < data.length; i++) {
    if (Array.isArray(data[i])) {
        newData.push(...data[i]);
    }
}

console.log(newData);
*/


// 2-usul forEach() metodi yordamida:
const newArr = [];
data.forEach((value) => {
    if (Array.isArray(value)) {
        newArr.push(...value);
    }
})

console.log(newArr);
