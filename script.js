const QUEUE_KEY = "richcareQueues";
const APPOINTMENT_KEY = "richcareAppointments";

const queueForm = document.getElementById("queueForm");
const ticketResult = document.getElementById("ticketResult");

let queueCounter = Number(localStorage.getItem("richcareQueueCounter")) || 0;
let queueList = JSON.parse(localStorage.getItem("richcareQueueList")) || [];

queueForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const schoolId = document.getElementById("schoolId").value.trim();
    const patientType = document.getElementById("patientType").value;
    const service = document.getElementById("service").value;

    if (!fullName || !schoolId || !patientType || !service) {
        alert("Please complete all required fields.");
        return;
    }

    queueCounter++;

    const queueNumber = "RC-" + String(queueCounter).padStart(3, "0");

    const patient = {
        number: queueNumber,
        name: fullName,
        schoolId: schoolId,
        type: patientType,
        service: service,
        status: "Waiting"
    };

    queueList.push(patient);

    localStorage.setItem("richcareQueueCounter", queueCounter);
    localStorage.setItem("richcareQueueList", JSON.stringify(queueList));

    document.getElementById("ticketNumber").textContent = queueNumber;
    document.getElementById("ticketName").textContent = fullName;
    document.getElementById("ticketService").textContent = service;
    document.getElementById("ticketType").textContent = patientType;
    document.getElementById("ticketStatus").textContent = "Waiting";

    ticketResult.classList.remove("hidden");
    ticketResult.style.display = "block";

    ticketResult.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    queueForm.reset();
});

function checkStatus() {
    const searchNumber = document.getElementById("searchTicket").value.trim().toUpperCase();
    const statusResult = document.getElementById("statusResult");

    if (!searchNumber) {
        statusResult.textContent = "Please enter your queue number.";
        return;
    }

    const patient = queueList.find(item => item.number === searchNumber);

    if (patient) {
        statusResult.innerHTML = `
            <div class="ticket">
                <h3>Queue Information</h3>
                <h1>${patient.number}</h1>
                <p>Patient: <strong>${patient.name}</strong></p>
                <p>Service: <strong>${patient.service}</strong></p>
                <p>Status: <strong>${patient.status}</strong></p>
            </div>
        `;
    } else {
        statusResult.textContent = "Queue number not found.";
    }
}

function printTicket() {
    window.print();
}

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("show");
}

const appointmentForm = document.getElementById("appointmentForm");

appointmentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("appointmentName").value;
    const date = document.getElementById("appointmentDate").value;
    const time = document.getElementById("appointmentTime").value;
    const reason = document.getElementById("appointmentReason").value;

    document.getElementById("appointmentMessage").textContent =
        "Name: " + name +
        " | Date: " + date +
        " | Time: " + time +
        " | Purpose: " + reason;

    const result = document.getElementById("appointmentResult");

    result.classList.remove("hidden");
    result.style.display = "block";

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    appointmentForm.reset();
});
