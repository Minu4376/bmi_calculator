function calculateBMI() {

    let weight = parseFloat(document.getElementById("btn_weight").value)
    let height = parseFloat(document.getElementById("btn_height").value)
    let Result = document.getElementById("lbl_result")
    let lbl_health = document.getElementById("lbl_health")
    let color = "", progress = 0;
    const bmiBar = document.getElementById("bmiBar");
    const progressBar = document.getElementById("progress-bar");

    if (isNaN(weight)  || weight <= 0) {
        alert("Please Enter a Valid Weight (greater than 0)");
        return
    } else if (isNaN(height)  || height <= 0) {
        alert("Please Enter a Valid Height (greater than 0)");
        return
    }
    else {
        progressBar.classList.remove("d-none");
        height = height / 100
        let bmi = weight / (height * height);
        Result.innerText = `Result : ` + bmi.toFixed(2);

        if (bmi < 18.5) {
            lbl_health.innerText = "Underweight"
            color = "bg-info";
            progress = 30;
        }
        else if (bmi >= 18.5 && bmi < 24.9) {
            lbl_health.innerText = "Normal weight"
            color = "bg-success";
            progress = 50;
        }
        else if (bmi >= 25 && bmi < 29.9) {
            lbl_health.innerText = "Overweight "
            color = "bg-warning";
            progress = 70;
        }
        else {
            lbl_health.innerText = "Obesity"
            color = "bg-danger";
            progress = 90;
        }
        bmiBar.className = `progress-bar ${color}`;
        bmiBar.style.width = `${progress}%`;
    }


}




function reset() {
    document.getElementById("btn_weight").value = ""
    document.getElementById("btn_height").value = ""
    document.getElementById("lbl_result").innerText = ""
    document.getElementById("lbl_health").innerText = ""
    document.getElementById("progress-bar").classList.add("d-none");

}