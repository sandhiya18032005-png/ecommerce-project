
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

// console.log(appointments);

let currentPage = 1;
let rowsPerPage = 5;

function render() {

    let start = (currentPage - 1) * rowsPerPage;
    let end = start + rowsPerPage;

    document.getElementById("patient-details").innerHTML=appointments.map((item,index)=>{

    if (index < start || index >= end) return "";

    let { name, mobile, email, speciality, date, time} =item;

    // console.log(item);
    return`
    <tr>
        <td>${index+1}</td>
        <td>${name}</td>
        <td>${speciality}</td>
        <td>${date}</td>
        <td>${time}</td>
        <td>${mobile}</td>
        <td>${email}</td>
    </tr>
    `;
}).join("")
    
}


function nextPage() {
  if (currentPage * rowsPerPage < appointments.length) {
    currentPage++;
    render();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    render();
  }
}

render();



function GoToHome() {
  window.location.href = "./admin.html";
}
