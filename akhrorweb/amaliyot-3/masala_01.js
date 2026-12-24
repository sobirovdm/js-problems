// Arraydagi string tipli elementning indeksini toping.
const list = [[false, true], [1, 2], 99, 'yaxshi'];

// 1-usul for loop yordamida:
function findIndex(array) {
    for (let i = 0; i < array.length; i++) {
        if (typeof array[i] === 'string') {
            return i;
        }
    }
}

let result = findIndex(list);

console.log(result);


// 2-usul forEach() metodi yordamida:
list.forEach((item, index) => {
    if (typeof item === 'string') {
        console.log(index);
    }
})


// 3-usul findIndex() metodi yordamida:
let index = list.findIndex(value => typeof value === 'string');
console.log(index);