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
HERE IS THE THIRD EVENT WHERE WILL POP UP 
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

/*
HERE IS THE FOURTH EVENT WHERE I'VE CREATED A 
SLIDE SHOW WITH THE IMAGES FROM THE GAME 
WITH THE OPTION TO CHAGE THE IMAGES MANUALLY
*/
// CODE FOR THE PLACES PART //
document.querySelectorAll('.slider-nav a').forEach(anchor => {
    anchor.addEventListener('click', function(event) {
        event.preventDefault(); 
        
        var targetId = this.getAttribute('href').substring(1); 
        var targetImage = document.getElementById(targetId); 
        if (targetImage) {
            
            document.querySelectorAll('.slider img').forEach(image => {
                image.style.display = 'none';
            });
            targetImage.style.display = 'block';
        }
    });
});

// CODE FOR THE CHARACTERS PART //
document.querySelectorAll('.slider-nav02 a').forEach(anchor => {
    anchor.addEventListener('click', function(event) {
        event.preventDefault(); 
        
        var targetId = this.getAttribute('href').substring(1); 
        var targetImage = document.getElementById(targetId); 
        if (targetImage) {
            
            document.querySelectorAll('.slider02 img').forEach(image => {
                image.style.display = 'none';
            });
            targetImage.style.display = 'block';
        }
    });
});

// CODE FOR THE WEAPONS PART //
document.querySelectorAll('.slider-nav05 a').forEach(anchor => {
    anchor.addEventListener('click', function(event) {
        event.preventDefault(); 
        
        var targetId = this.getAttribute('href').substring(1); 
        var targetImage = document.getElementById(targetId); 
        if (targetImage) {
            
            document.querySelectorAll('.slider05 img').forEach(image => {
                image.style.display = 'none';
            });
            targetImage.style.display = 'block';
        }
    });
});
//THEY ARE ALL THE SAME CODE.
//THE ONLY THING THAT CHANGES IS THE CLASS THAT THE CODE IS OPERATING ON.