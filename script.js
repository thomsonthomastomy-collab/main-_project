const cartCount = document.getElementById("cartCount");

const addButtons = document.querySelectorAll(".cart-btn");

let array=[];

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let currentCount = Number(cartCount.textContent);

        cartCount.textContent = currentCount + 1;

        let productName = button.dataset.name;

        array.push(productName);

        alert(productName +"item is added");

    });

});