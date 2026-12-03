const orderForm = document.getElementById("order_form");

orderForm.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("سفارش شما دریافت شد!");
});


// باز و بسته کردن توضیحات تمام غذاها
const moreButtons = document.querySelectorAll(".more-btn");

moreButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let details = this.nextElementSibling;

        if (details.hidden) {
            details.hidden = false;
            this.textContent = "بستن توضیحات";
            this.setAttribute("aria-expanded", "true");
        } else {
            details.hidden = true;
            this.textContent = "مشاهده بیشتر";
            this.setAttribute("aria-expanded", "false");
        }

    });

});