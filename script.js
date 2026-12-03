const QUEUE_KEY = "richcareQueues";
const APPOINTMENT_KEY = "richcareAppointments";
const COUNTER_KEY = "richcareQueueCounter";

function getData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }
}

let patients = getData(QUEUE_KEY);

if (patients.length === 0) {
    const oldPatients = getData("richcareQueueList");

    if (oldPatients.length > 0) {
        patients = oldPatients.map(p => ({
            queueNumber: p.queueNumber || p.number,
            number: p.number || p.queueNumber,
            name: p.name,
            schoolId: p.schoolId,
            contact: p.contact || "",
            type: p.type || "",
            service: p.service,
            reason: p.reason || "",
            status: p.status || "Waiting"
        }));

        localStorage.setItem(QUEUE_KEY, JSON.stringify(patients));
    }
}

function savePatients(data) {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(data));
}

function getNextCounter() {
    let saved = Number(localStorage.getItem(COUNTER_KEY)) || 0;

    patients.forEach(p => {
        const number = Number(
            String(p.queueNumber || p.number || "").replace("RC-", "")
        );

        if (number > saved) saved = number;
    });

    return saved;
}

let queueCounter = getNextCounter();

const queueForm = document.getElementById("queueForm");

if (queueForm) {
    queueForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const schoolId = document.getElementById("schoolId").value.trim();
        const patientType = document.getElementById("patientType").value;
        const service = document.getElementById("service").value;
        const reason = document.getElementById("reason").value.trim();

        const contactInput = document.getElementById("contact");
        const contact = contactInput ? contactInput.value.trim() : "";

        if (!fullName || !schoolId || !patientType || !service) {
            alert("Please complete all required fields.");
            return;
        }

        queueCounter++;

        const queueNumber = "RC-" + String(queueCounter).padStart(3, "0");

        const patient = {
            queueNumber,
            number: queueNumber,
            name: fullName,
            schoolId,
            contact,
            type: patientType,
            service,
            reason,
            status: "Waiting"
        };

        patients.push(patient);
        savePatients(patients);
        localStorage.setItem(COUNTER_KEY, queueCounter);

        document.getElementById("ticketNumber").textContent = queueNumber;
        document.getElementById("ticketName").textContent = fullName;
        document.getElementById("ticketService").textContent = service;
        document.getElementById("ticketType").textContent = patientType;
        document.getElementById("ticketStatus").textContent = "Waiting";

        const ticketResult = document.getElementById("ticketResult");
        ticketResult.classList.remove("hidden");
        ticketResult.style.display = "block";

        ticketResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        queueForm.reset();
    });
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function checkStatus() {
    const searchNumber = document.getElementById("searchTicket").value.trim().toUpperCase();
    const statusResult = document.getElementById("statusResult");

    if (!searchNumber) {
        statusResult.textContent = "Please enter your queue number.";
        return;
    }

    const currentPatients = getData(QUEUE_KEY);

    const patient = currentPatients.find(p =>
        (p.queueNumber || p.number) === searchNumber
    );

    if (patient) {
        statusResult.innerHTML = `
            <div class="ticket">
                <h3>Queue Information</h3>
                <h1>${escapeHTML(patient.queueNumber || patient.number)}</h1>
                <p>Patient: <strong>${escapeHTML(patient.name)}</strong></p>
                <p>Service: <strong>${escapeHTML(patient.service)}</strong></p>
                <p>Status: <strong>${escapeHTML(patient.status)}</strong></p>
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
    const navMenu = document.getElementById("navMenu");
    if (navMenu) navMenu.classList.toggle("show");
}

const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("appointmentName").value.trim();
        const schoolId = document.getElementById("appointmentId").value.trim();
        const date = document.getElementById("appointmentDate").value;
        const time = document.getElementById("appointmentTime").value;
        const reason = document.getElementById("appointmentReason").value.trim();

        const contactInput = document.getElementById("appointmentContact");
        const contact = contactInput ? contactInput.value.trim() : "";

        const appointment = {
            name,
            schoolId,
            contact,
            date,
            time,
            reason,
            status: "Pending"
        };

        const appointments = getData(APPOINTMENT_KEY);
        appointments.push(appointment);

        localStorage.setItem(APPOINTMENT_KEY, JSON.stringify(appointments));

        document.getElementById("appointmentMessage").textContent =
            "Your appointment request has been submitted successfully.";

        const result = document.getElementById("appointmentResult");
        result.classList.remove("hidden");
        result.style.display = "block";

        result.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        appointmentForm.reset();
    });
                                     }
