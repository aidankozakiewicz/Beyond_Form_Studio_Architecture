// Newsletter function

function checkNewsletter() {

    let name = document.querySelector("#name").value;
    let email = document.querySelector("#email").value;
    let inquiry = document.querySelector("#inquiry").value;

    if (name !== "" && email !== "" && inquiry !== "") {

        document.querySelector("#submit-result").textContent =
            "Thank you, " + name + "! Your form is complete.";

    } else {

        document.querySelector("#submit-result").textContent =
            "Please complete all the fields.";

    }

}

// Event listener

document.querySelector("#submit-button").addEventListener("click", checkNewsletter);