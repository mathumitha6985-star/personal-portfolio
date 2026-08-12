
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message has been submitted.");

    
    this.reset();
});



const projectButtons = document.querySelectorAll(".project-card button");

projectButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        alert("Project details will be available soon!");

    });

});