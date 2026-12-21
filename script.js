const orderButtons = document.querySelectorAll(".order-button");

orderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const dishName = button.dataset.dish;
    alert(`Thanks for choosing ${dishName}! Please call us to complete your order.`);
  });
});
