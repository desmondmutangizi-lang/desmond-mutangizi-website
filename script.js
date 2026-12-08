const form = document.getElementById("requestForm");
const messageBox = document.getElementById("formMessage");

form.addEventListener("submit", async function(event) { 
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const location = document.getElementById("location").value.trim();
    const machine = document.getElementById("machine").value;

    if (name === "") {
        showMessage("Please enter your name", "red");
        return;
    }
    if (phone === "") {
        showMessage("Please enter your phone number", "red");
        return;
    }
    
    if (email === "") {
        showMessage("Please enter your email", "red");
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showMessage("Please enter a valid email", "red");
        return;
    }
    if (location === "") {
        showMessage("Please enter your current location", "red");
        return;
    }
    if (machine === "") {
        showMessage("Please select a machine", "red");
        return;
    }

    // Source: Made assistance from chatgpt on receiving customers' information from the form
const request = {
    name: name,
    phone: phone,
    email: email,
    location: location,
    machine: machine,
    date: new Date().toLocaleString()
};

    try {
        const response = await fetch(
           "https://formsubmit.co/ajax/desmond.mutangizi@stud.umu.ac.ug",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                    "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    ...request,
                    _subject: "New BCT Machineries Customer Request"
                })
            }
        );
        const data = await response.json();
        if (String(data.success) === "true")
        {
            showMessage(
            "Thank you " + name + "! Your request has been sent.",
            "orange"
            );
            form.reset();
        } else {
            showMessage(data.message, "red");
        }
    } catch (error) {
        console.error(error);
        showMessage("Network error. Please try again.", "red");
    }
});

function showMessage(text, color) {
    messageBox.textContent = text;
    messageBox.style.color = color;
}
//Made assistance from Gemini AI to direct to machines.html on click of the explore machines button.
const exploreBtn = document.getElementById("exploreBtn");
if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {
    window.location.href = "machines.html";
    })
    
}