const user = {
    name: "Jazirah Nasozi",
    age: 27,
    bio: "Front-end developer and cat lover. Enjoys coding and watching horror movies.",
    image: "jaz-img.jpg"
};

//Use Javascript to update HTML with object values
document.getElementById("user-name").textContent = user.name;
document.getElementById("user-age").textContent = "Age: " + user.age;
document.getElementById("user-bio").textContent = user.bio;
document.getElementById("user-image").src = user.image;
