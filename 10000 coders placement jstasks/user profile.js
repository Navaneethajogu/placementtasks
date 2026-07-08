// Array
let users = [];

// Object
let profile = {
    name: "Navaneetha",
    city: "Hyderabad"
};

function addUser() {

    // DOM
    let name = document.getElementById("name").value.trim();

    // String Methods
    if (name.toLowerCase().includes("admin")) {
        alert("Admin name is not allowed!");
        return;
    }

    // Array push
    users.push(name);

    // Array forEach
    users.forEach(user => console.log(user));

    // Array map
    let upper = users.map(user => user.toUpperCase());

    // Array filter
    let longNames = users.filter(user => user.length > 3);

    // DOM
    document.querySelector("#result").innerText =
        "Users: " + upper.join(", ");

    document.getElementById("title").setAttribute("style","color:blue");

    // BOM
    setTimeout(() => {
        alert("User Added Successfully!");
    },1000);

    // Object Methods
    console.log(Object.keys(profile));
    console.log(Object.values(profile));
    console.log(Object.entries(profile));
    console.log(profile.hasOwnProperty("city"));
}