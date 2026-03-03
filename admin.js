window.addEventListener("pageshow", function () {
    setTimeout(() => {
        let user = document.getElementById("username");
        let pass = document.getElementById("password");

        if (user) user.value = "";
        if (pass) pass.value = "";
    }, 50);
});

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("loginBtn").addEventListener("click", function (e) {
        e.preventDefault();

        let user = document.getElementById("username").value;
        let pass = document.getElementById("password").value;

        if (user === "Sandy" && pass === "2005") {
            window.location.href = "./dashboard.html";
        } else {
            alert("Username or Password is wrong!");
        }
    });

});
