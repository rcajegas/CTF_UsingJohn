// Hidden credentials for CTF-style challenge
const realUser = "Admin_DarkCom";
const realPass = "Thisisnotthepassword!";

// Flag shown only after valid login
const flag = "{DarkCom_Built_by_Rey_Compromised}";

function checkLogin() {
    let userInput = document.getElementById("username").value;
    let passInput = document.getElementById("password").value;

    if (userInput === realUser && passInput === realPass) {
        let flagBox = document.getElementById("flag-box");
        flagBox.style.display = "block";
        flagBox.innerHTML =
            "ACCESS GRANTED<br><br>Flag: " + flag;
    } else {
        alert("ACCESS DENIED\nInvalid username or password");
    }
}
