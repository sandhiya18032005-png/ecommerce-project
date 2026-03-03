
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

if (appointments.length > 0) {

  let last = appointments[appointments.length - 1];

  // console.log(last);

    document.getElementById("name").innerText = last.name;
    document.getElementById("mobile").innerText = last.mobile;
    document.getElementById("email").innerText = last.email;
    document.getElementById("speciality").innerText = last.speciality;
    document.getElementById("date").innerText = last.date;
    document.getElementById("time").innerText = last.time;

}

function goHome() {
  window.location.href = "./appointment.html";
}
