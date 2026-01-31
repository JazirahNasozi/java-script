//Dom Manipulations
const myHeading = document.getElementById("main-heading")
console.log(myHeading);

const paragraph = document.querySelector(".first-paragraph")
//  Using getElementsBy ClassName
const par2 = document.getElementsByClassName("second-paragraph")
console.log(paragraph);
console.log(par2);
//Chnging the heading color
myHeading.style.color = "Blue";
myHeading.innerHTML = "Hello, The name is Jazirah!";
paragraph.textContent = " This is also changed in JS"



