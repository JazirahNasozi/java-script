const nameField = document.getElementById("name");
console.log(nameField);
// tracking changes in input field
nameField.addEventListener('input', (event)=> {
console.log(event.target.value);
})

const emailField = document.getElementById("email");
console.log(emailField);
// tracking changes in input field
emailField.addEventListener('input', (event)=> {
console.log(event.target.value);
})

const messageField = document.getElementById("message");
console.log(messageField);
// tracking changes in input field
messageField.addEventListener('input', (event)=> {
console.log(event.target.value);
})

// handling form submission
const form = document.getElementById('form')
form.addEventListener('submit', (event) => {
    event.preventDefault();
    // create an object to hold form data
    const name = nameField.value;
    const email = emailField.value;
    const message = messageField.value;
    const formData = {
       name: name,
       email,
       message
    };
    console.log( 'Form submitted', formData); 
})