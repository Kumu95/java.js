// code-driver function
// function funName(name, age, love) {
//     console.log("Hello, I'm " + name + "I'm " + age + "Years old" + "I" + love + "you");
// }
// funName("Kumkuma Hosna", 21, "love")


//Even-driven function


// function funName() {
//     console.log("clicked me!");
// }

// document.querySelector("#demo").addEventListener("click", funName);



// again prac event:


// function FunName() {
//     console.log("Engineer");
// }
// document.querySelector("#prac").addEventListener('click', FunName)


//automatic invocation:


(function(sayHallo) {
    console.log("I'm a function", sayHallo);
})("hello")




//find square numbers:
let numbers = [4, 5, 6, 7, 8];
let sqNumbers = numbers.map(function(number) {
    return number * number

});

console.log(sqNumbers);


//again prac......

let a = [100, 200, 300, 400];
let sqb = a.map(function(number) {
    return number * number
});
console.log(sqb);



//Arrow function:
let add = (x, y) => x + y;
console.log(add(10, 20));

//again prac"

let mul = (x, y) => (x * y);
console.log(mul(4, 5));


// neste-function:


function greet(funname) {
    function hello() {
        alert("Jaaan " + funname);
    }
    return hello();

}
greet(" Kumkuma")




//Again prac:



function Funname(FristName) {
    function sayHallo() {
        alert("Hello " + FristName)
    }
    return sayHallo();
}
Funname("kumkuma")





//\\//\\//\\

function numbers() {
    for (i = 1; i <= 10; i++) {
        console.log(i);
    }


}
numbers()