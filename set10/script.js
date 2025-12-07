document.getElementById("pizzaForm").onsubmit = function(e) {
    e.preventDefault(); // Prevent actual form submission
    alert("Order Placed Successfully!");
    this.reset(); // Optional: clear form after submission
};
