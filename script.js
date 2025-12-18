function showAlert() {
    alert("Admissions are now open!");
}

function submitForm() {
    const name = document.getElementById("name").value;
    document.getElementById("formMessage").innerText =
        "Thank you, " + name + "! Your message has been sent.";
    return false; // prevents page refresh
}
