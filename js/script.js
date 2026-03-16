const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const calculateButton = document.getElementById("calculate");
const error = document.getElementById("error");
const bmiCard = document.getElementById("bmi-card");
const bmiAlert = document.getElementById("bmi-alert");
const bmiValue = document.getElementById("bmi-value");
const spinner = document.getElementById("spinner");
const bgClasses = ["bg-info", "bg-success", "bg-warning", "bg-danger"];
calculateButton.addEventListener("click", () => {

    spinner.classList.remove("d-none");

    let height = parseFloat(heightInput.value);
    let weight = parseFloat(weightInput.value);

    if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        error.classList.remove("d-none");
        spinner.classList.add("d-none");
        return;
    }

    error.classList.add("d-none");

    height = height / 100;

    let bmi = weight / (height * height);
    bmiValue.textContent = bmi.toFixed(2) + " kg/m²";

    // remove previous classes
    bmiCard.classList.remove(...bgClasses);
    bmiAlert.className = "alert";

    let cardClass = "";
    let alertClass = "";
    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
        cardClass = "bg-info";
        alertClass = "alert-info";
    }
    else if (bmi < 24.9) {
        category = "Normal Weight";
        cardClass = "bg-success";
        alertClass = "alert-success";
    }
    else if (bmi < 29.9) {
        category = "Overweight";
        cardClass = "bg-warning";
        alertClass = "alert-warning";
    }
    else {
        category = "Obese";
        cardClass = "bg-danger";
        alertClass = "alert-danger";
    }

    bmiAlert.textContent = category;

    bmiAlert.classList.add(alertClass);
    bmiCard.classList.add(cardClass);

    setTimeout(() => {
        spinner.classList.add("d-none");
        bmiValue.classList.remove("d-none");
        bmiAlert.classList.remove("d-none");
    }, 800);

});
