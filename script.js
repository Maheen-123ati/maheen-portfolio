console.log("Welcome to Maheen's Portfolio!");
let contactForm= document.getElementById("contactForm");
let message=document.getElementById("message");
contactForm.addEventListener("submit",function(event){
    event.preventDefault();
    message.textContent="Thank you! Your message was received.";
    message.style.color="green";
    contactForm.reset();
});