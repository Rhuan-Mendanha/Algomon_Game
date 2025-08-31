/* 
HERE IS THE FIST EVENT IN MY WEBSITE  
WHICH IS TO MAKE A NAVBAR THAT IS FIXED 
ON THE TOP OF THE WEBSITE AND HAS A TRANSITION
WHEN THE USER SCROLLS DOWN.
*/
window.addEventListener("scroll", function(){
    var header = document.querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 510);
})

/*
HERE IS THE SECOND EVENT WHERE
IS THE MESSAGE SAYING FOR THE USER SCROLL DOWN FOR MORE 
ON THE HOME PAGE
*/ 
document.addEventListener("DOMContentLoaded", function() {
    var scrollDownMessage = document.getElementById("scrollDownMessage");

    window.addEventListener("scroll", function() {
        var opacity = 1 - (window.scrollY / 200); 
        scrollDownMessage.style.opacity = opacity < 0 ? 0 : opacity;
    });
});

/* 
Here IS THE THIRD EVENT WHERE WILL POP UP 
AN ALERT WHEN THE USER 
PUT THE RIGHT EMAIL IN THE NEWSLETTER FORM
*/
document.getElementById("newsletter-form").addEventListener("submit", function(event) {
    event.preventDefault(); 
    var email = document.getElementById("emailInput").value;
    if (isValidEmail(email)) {
        alert("Thank you for subscribing: " + email + "!!");
    } 
    else {
        alert("Please enter a valid email address.");
    }
});

function isValidEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}