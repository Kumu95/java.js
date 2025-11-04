// code driven invocation:

function MyLove(name, age, hometown, dateofbirth) {
    console.log("My Name is " + name + " I am " + age +
        " years old ." + " I live in " + hometown + "My date of birth " + dateofbirth
    );
}
MyLove("kumkuma hosna .", 21, "Cox'x Bazar .", 2005, )


// Event driven invocation:

function Ilove() {
    console.log("Love You");
}
document.querySelector("#demo").addEventListener("mouseover", Ilove)


//automatic(self- invoked) function:

(function(massage) {
    console.log("I'm Self-invoking function", massage);
})("hello My Jaan")