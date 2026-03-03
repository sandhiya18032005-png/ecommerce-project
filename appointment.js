
const dateInput = document.getElementById("date");

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, '0');
const date = String(today.getDate()).padStart(2, '0');

const currentDate = `${year}-${month}-${date}`;
dateInput.min = currentDate;


document.getElementById("appointment").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let email = document.getElementById("email").value.trim();
    let speciality = document.getElementById("speciality").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;


    if (!name || !mobile || !email || !speciality || !date || !time) {
        alert("Please fill all fields!");
        return;
    }

    let appointmentData = {
        name,
        mobile,
        email,
        speciality,
        date,
        time 
    };

    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    let alreadyBooked = appointments.some(app =>
        app.mobile === mobile || 
        app.email === email
    );

    if (alreadyBooked) {
        alert("You already booked an appointment!");
        return;
    }

    appointments.push(appointmentData);
    localStorage.setItem("appointments", JSON.stringify(appointments));


    if (speciality === "Cardiology") {
        let cardiologyAppointments = JSON.parse(localStorage.getItem("cardiologyAppointments")) || [];

        cardiologyAppointments.push(appointmentData);
        localStorage.setItem("cardiologyAppointments",JSON.stringify(cardiologyAppointments));
    }
    else if (speciality === "Neurology") {
        let neurologyAppointments = JSON.parse(localStorage.getItem("NeurologyAppointments")) || [];

        neurologyAppointments.push(appointmentData);
        localStorage.setItem("NeurologyAppointments",JSON.stringify(neurologyAppointments));
    }
    else if (speciality === "Dermatology") {
        let dermatologyAppointments = JSON.parse(localStorage.getItem("DermatologyAppointments")) || [];

        dermatologyAppointments.push(appointmentData);
        localStorage.setItem("DermatologyAppointments",JSON.stringify(dermatologyAppointments));
    }
    else if (speciality === "Orthopaedics") {
        let orthopaedicsAppointments =JSON.parse(localStorage.getItem("OrthopaedicsAppointments")) || [];

        orthopaedicsAppointments.push(appointmentData);
        localStorage.setItem("OrthopaedicsAppointments",JSON.stringify(orthopaedicsAppointments));
    }

    alert("Appointment booked successfully!");
    e.target.reset();
});


function GoToNext() {
  window.location.href = "./details.html";
}

