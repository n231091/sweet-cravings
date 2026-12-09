
let cartCount = 0;

function addCart() {

    cartCount++;

    document.getElementById("cartCount").innerText = cartCount;

}

document.getElementById("cartBtn").onclick = function() {

    alert("Total Products in Cart: " + cartCount);

};


// DARK MODE

document.getElementById("themeBtn").onclick = function() {

    document.body.classList.toggle("dark");

};


// CURRENT YEAR

document.getElementById("year").innerText =
    new Date().getFullYear();


// CONTACT FORM

document.getElementById("contactForm").onsubmit = function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name.length < 3) {

        alert("Please enter your name");

    } else if (message.length < 5) {

        alert("Please enter a longer message");

    } else {

        alert("Thank you " + name + "! Your message is received.");

        document.getElementById("contactForm").reset();

    }

};