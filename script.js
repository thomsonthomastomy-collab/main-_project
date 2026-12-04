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


const form = document.getElementById("orderForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name");
    const phone = document.getElementById("phone");
    const cake = document.getElementById("cake");
    const qty = document.getElementById("qty");
    const pickup = document.getElementById("pickup");

    const nameError = document.getElementById("name-error");
    const phoneError = document.getElementById("phone-error");
    const cakeError = document.getElementById("cake-error");
    const qtyError = document.getElementById("qty-error");
    const pickupError = document.getElementById("pickup-error");


        if (name.value === "") {

    nameError.textContent = "Please enter your name";

} else if (name.value.length < 3) {

    nameError.textContent = "Name must be at least 3 characters";

} else {

    nameError.textContent = "";

}
   

if (phone.value ===""){
    phoneError.textContent="please enter your phone number"
}

else if(name.value.trim()){

}

else{
    phoneError.textContent="please enter a valid"
}

if(cake.value===""){
    cakeError.textContent="please select a option"
}


if(qty.value.trim()===""){
  qtyError.textContent="enter quantity"
}

else if(qty.value >=1 ||qty.value <=20)

   
    

});


