let plant_count = 26;
let plant_price = 0;
const plant_count_span = document.getElementById("plant-count");
const increment_button = document.getElementById("increment-button");
const decrement_button = document.getElementById("decrement-button");
const plant_limit_elem = document.getElementById("plant-limit");
const plant_discount_elem = document.getElementById("discount-message");
const reset_button = document.getElementById("reset-button")
const total_price_elem = document.getElementById("total-price-amount");

plant_count_span.textContent = plant_count;
plant_limit_elem.style.display = "none";

function plant_increment() {
    decrement_button.disabled = false;
    if (plant_count < 30) {
        plant_count++;
        if (plant_count >= 20) {
            plant_discount_elem.style.display = "block";
            plant_price = (plant_count * 12) - (plant_count * 12) * 0.1;
            total_price_elem.textContent = plant_price;
        } else {
            plant_price = (plant_count * 12);
            total_price_elem.textContent = plant_price;
        }
        plant_count_span.textContent = plant_count;
        plant_limit_elem.style.display = "none";
    }
    if (plant_count == 30) {
        plant_limit_elem.style.display = "block";
        increment_button.disabled = true;
    }
}

function plant_decrement() {
    increment_button.disabled = false;
    if (plant_count > 0) {
        plant_count--;
        plant_count_span.textContent = plant_count;
        plant_limit_elem.style.display = "none";
        if (plant_count < 20) {
            plant_discount_elem.style.display = "none";
            plant_price = (plant_count * 12);
            total_price_elem.textContent = plant_price;
        } else {
            plant_price = (plant_count * 12) - (plant_count * 12) * 0.1;
            total_price_elem.textContent = plant_price;

        }
    }
    if (plant_count == 0) {
        decrement_button.disabled = true;
    }
}

increment_button.addEventListener("click", function () {
    plant_increment();
});


decrement_button.addEventListener("click", function () {
    plant_decrement();
});

addEventListener("keydown", function (e){
    if (e.key == "+") {
        plant_increment();
    }
    if (e.key == "-") {
        plant_decrement();
    }
});

reset_button.addEventListener("click", function () {
    plant_count = 0;
    plant_count_span.textContent = plant_count;
    decrement_button.disabled = true;
    increment_button.disabled = false;
    total_price_elem.textContent = 0;
    plant_limit_elem.style.display = "none";
    plant_discount_elem.style.display = "none";
});