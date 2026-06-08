// ================= JavaScript =================

function showMessage(){

    document.getElementById("message").innerHTML =

    "Thank you for visiting my Portfolio Website!";

}

// ================= DARK MODE =================

function darkMode(){

    document.body.classList.toggle("dark");

    let text = document.getElementById("modeText");

    if(document.body.classList.contains("dark")){
        text.innerHTML = "🌙 Dark Mode is ON";
    } else {
        text.innerHTML = "☀️ Light Mode is ON";
    }

}