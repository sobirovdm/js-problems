// 1-mashq: Arraydagi barcha sonlarni konsolga chiqaring.
const numbers = [5, 10, 15, 20, 25];
numbers.forEach(number => console.log(number));


// 2-mashq: Arraydagi ismlar va ularning indekslarini chiqaring.
const names = ["Ali", "Vali", "Sardor", "Aziz"];
names.forEach((name, index) => console.log(index, name));


// 3-mashq: Arraydagi barcha sonlarni 3 ga ko‘paytirib, asl arrayni o‘zgartiring. Kutilgan natija: [6, 12, 18, 24]
const integers = [2, 4, 6, 8];

integers.forEach((integer, index, array) => {
    array[index] = integer * 3;
})

console.log(integers);


// 4-mashq: Quyidagi foydalanuvchilarning faqat ismlarini chiqaring.
const users = [
    { name: "Ali", age: 18 },
    { name: "Vali", age: 22 },
    { name: "Sardor", age: 25 }
];

users.forEach(user => console.log(user.name));


// 5-mashq: Arraydagi barcha sonlarning yig‘indisini forEach() yordamida hisoblang. Kutilgan natija: 150
const nums = [10, 20, 30, 40, 50];

let sum = 0;

nums.forEach(num => {
    sum += num;
});

console.log(sum);