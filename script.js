// Simple contact form handler (demo only)
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Get form values
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  // Show confirmation
  alert("Thank you " + name + "! Your message has been received.\n(For display only)");

  // Reset form
  this.reset();
});