// Special Button Functionality

document.getElementById("specialButton").addEventListener("click", function() {

    document.getElementById("specialMessage").innerHTML =
        "Today's Special: Enjoy our delicious Italian Pizza!";

});


// Contact Form Validation

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {

        document.getElementById("formMessage").innerHTML =
            "Please fill in all fields.";

    } else {

        document.getElementById("formMessage").innerHTML =
            "Thank you, " + name + "! Your message has been received.";

        document.getElementById("contactForm").reset();

    }

});