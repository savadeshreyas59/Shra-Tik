document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you for contacting ShraTik Essentials!");
    this.reset();
});

document.getElementById("feedbackForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you for your valuable feedback!");
    this.reset();
});
