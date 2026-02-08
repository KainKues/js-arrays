"use strict";

function getDoubleArray(){
    let array = [23, 1331, 1312, 642, 324, 22];

    console.log(array)

    array = array.map((element)=>{return element*2});

    console.log(array)
}


function getFruitsLongerFive(){
    let fruits = ["яблоко", "банан", "киви", "ананас"];
    console.log(fruits);
    let fruits5 = fruits.filter((element)=>{return element.length > 5});
    console.log(fruits5)
}    

function getArithmeticMean(){
    let array  = [10, 20, 30, 40];
    console.log(array);
    let sum = array.reduce((acc, val)=>{
        return acc + val;
    })
    console.log("среднее арифметическое = " + sum / array.length);
}    


function getArray3x3(){
    let table = document.querySelector(".table");
    let array3x3 = [];
    for (let i = 0; i < 3; i++) {
        array3x3[i] = [];
        let row = document.createElement('tr');
    for (let j = 0; j < 3; j++) {
        array3x3[i][j] = prompt('Введите число');
        let item = document.createElement("td");
        item.textContent = array3x3[i][j];
        item.classList.add("item")
        row.appendChild(item);
    }
    table.appendChild(row)
    }
}    


function getUsersOlder18(){
    let users = [
            {name: "Анна", age: 22},
            {name: "Иван", age: 17},
            {name: "Олег", age: 30}
        ];

    let usersOlder18 = users.filter((user)=>{
        return user.age > 18;
    })
    usersOlder18.forEach(user => {
        console.log(user.name);
    });
}    


function getUniqueArray(){
    let array = [];
    let c = prompt("Ввведите необходимое количество элементов");
    for (let i = 0; i < c; i++){
        let element = prompt("Добавить элемент")
        array.push(element);
    }
    console.log(array);
    let unique = array.filter((element, index)=> { return array.indexOf(element) === index})
    console.log(unique);
}    
