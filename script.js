
// =================================
// GREEN CORRIDOR ALERT SYSTEM
// =================================

let currentUser = "";
let currentRole = "";
let emergencyActive = false;
let ambulanceMarker = null;
let destinationMarker = null;
let routeLine = null;
let map = null;
let destination = null;
let movementTimer = null;
let alertCount = 0;
let emergencies = [];
let notifications = [];

let ambulancePosition = [28.6139, 77.2090];

// =================================
// LOGIN SYSTEM - DEMO
// =================================

document.getElementById("loginForm").addEventListener(
    "submit", function(e) {

    e.preventDefault();

    currentUser =
        document.getElementById("loginName").value.trim();

    currentRole =
        document.getElementById("loginRole").value;

    if (!currentUser) return;

    document.getElementById("loginPage")
        .classList.add("hidden");

    document.getElementById("app")
        .classList.remove("hidden");

    document.getElementById("userDisplay").innerText =
        currentUser + " (" + currentRole + ")";

    configureRole();

    showPage("dashboard");

    showToast("Welcome " + currentUser);

});

// =================================
// ROLE BASED MENU
// =================================

function configureRole() {

    const menuButtons =
        document.querySelectorAll(".sidebar button");

    const permissions = {
        admin: [
            "dashboard", "ambulance", "tracking",
            "traffic", "public", "alerts", "history"
        ],

        ambulance: [
            "dashboard", "ambulance", "tracking",
            "alerts", "history"
        ],

        traffic: [
            "dashboard", "tracking", "traffic",
            "alerts", "history"
        ],

        public: [
            "dashboard", "tracking", "public", "alerts"
        ]
    };

    const pages = [
        "dashboard", "ambulance", "tracking",
        "traffic", "public", "alerts", "history"
    ];

    menuButtons.forEach((button, index) => {

        const allowed = permissions[currentRole]
            .includes(pages[index]);

        button.style.display = allowed ? "block" : "none";

    });

}

// =================================
// LOGOUT
// =================================

function logout() {

    if (emergencyActive) {
        showToast("Stop the demo emergency before logout.");
        return;
    }

    stopSimulation();

    document.getElementById("app")
        .classList.add("hidden");

    document.getElementById("loginPage")
        .classList.remove("hidden");

    document.getElementById("loginForm").reset();

    currentUser = "";
    currentRole = "";

}

// =================================
// PAGE NAVIGATION
// =================================

function showPage(pageId) {

    if (!currentUser) return;

    const allowedPages = {
        admin: ["dashboard","ambulance","tracking",
        "traffic","public","alerts","history"],

        ambulance: ["dashboard","ambulance","tracking",
        "alerts","history"],

        traffic: ["dashboard","tracking","traffic",
        "alerts","history"],

        public: ["dashboard","tracking","public","alerts"]
    };

    if (!allowedPages[currentRole].includes(pageId)) {
        showToast("You do not have access to this module.");
        return;
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageId)
        .classList.remove("hidden");

    if (pageId === "tracking") {
        setTimeout(() => {
            initializeMap();
            map.invalidateSize();
        }, 150);
    }

}

// =================================
// MAP INITIALIZATION
// =================================

function initializeMap() {

    if (map) return;

    map = L.map("map").setView(ambulancePosition, 12);

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap"
        }
    ).addTo(map);

    ambulanceMarker = L.marker(ambulancePosition)
        .addTo(map)
        .bindPopup("🚑 Demo Ambulance");

    map.on("click", function(e) {

        if (emergencyActive) {
            showToast("Destination cannot be changed during an active emergency.");
            return;
        }

        destination = [
            e.latlng.lat,
            e.latlng.lng
        ];

        if (destinationMarker) {
            map.removeLayer(destinationMarker);
        }

        destinationMarker = L.marker(destination)
            .addTo(map)
            .bindPopup("🏥 Selected Destination")
            .openPopup();

        showToast("Destination selected!");

    });

}

// =================================
// START EMERGENCY
// =================================

function startEmergency() {

    if (currentRole !== "ambulance" &&
        currentRole !== "admin") {

        showToast("Only Ambulance Driver or Admin can start an emergency.");
        return;
    }

    if (emergencyActive) {
        showToast("Emergency is already active.");
        return;
    }

    const ambulanceId =
        document.getElementById("ambulanceId")
        .value.trim();

    const driver =
        document.getElementById("driverName")
        .value.trim();

    const hospital =
        document.getElementById("hospital")
        .value.trim();

    if (!ambulanceId || !hospital) {
        showToast("Please enter Ambulance ID and Hospital.");
        return;
    }

    if (!destination) {
        showToast("Please select a destination on Live Map.");
        return;
    }

    emergencyActive = true;

    document.getElementById("emergencyStatus").innerText =
        "Status: Emergency Active - DEMO";

    ambulancePosition = [28.6139, 77.2090];

    const emergency = {
        id: ambulanceId,
        driver: driver || currentUser,
        hospital: hospital,
        status: "Active",
        time: new Date().toLocaleString()
    };

    emergencies.unshift(emergency);

    addAlert(
        "🚨 " + ambulanceId +
        " approaching! Please keep the road clear. (DEMO)"
    );

    document.getElementById("activeCount").innerText = "1";

    updateHistory();

    showToast("Demo Emergency Started!");

    if (map) {
        drawRoute();
    }

}

// =================================
// DRAW DEMO ROUTE
// =================================

function drawRoute() {

    if (!map || !destination) return;

    if (routeLine) {
        map.removeLayer(routeLine);
    }

    routeLine = L.polyline(
        [ambulancePosition, destination],
        {
            color: "#16a34a",
            weight: 6,
            dashArray: "10, 10"
        }
    ).addTo(map);

    map.fitBounds(routeLine.getBounds(), {
        padding: [30, 30]
    });

}

// =================================
// AMBULANCE MOVEMENT SIMULATION
// =================================

function startSimulation() {

    if (!emergencyActive) {
        showToast("Start a demo emergency first.");
        return;
    }

    if (!map || !destination) {
        showToast("Open tracking map and select destination.");
        return;
    }

    if (movementTimer) return;

    let progress = 0;

    const start = [28.6139, 77.2090];

    movementTimer = setInterval(() => {

        progress += 0.015;

        if (progress >= 1) {
            progress = 1;
        }

        const lat =
            start[0] + (destination[0] - start[0]) * progress;

        const lng =
            start[1] + (destination[1] - start[1]) * progress;

        ambulancePosition = [lat, lng];

        ambulanceMarker.setLatLng(ambulancePosition);

        if (progress >= 1) {

            stopSimulation();

            showToast("Demo Ambulance reached destination.");

            stopEmergency();

        }

    }, 500);

    showToast("Ambulance demo movement started.");

}

function stopSimulation() {

    if (movementTimer) {
        clearInterval(movementTimer);
        movementTimer = null;
    }

}

// =================================
// STOP EMERGENCY
// =================================

function stopEmergency() {

    if (!emergencyActive) {
        showToast("No active emergency.");
        return;
    }

    stopSimulation();

    emergencyActive = false;

    document.getElementById("activeCount").innerText = "0";

    document.getElementById("emergencyStatus").innerText =
        "Status: Emergency Completed";

    if (routeLine && map) {
        map.removeLayer(routeLine);
        routeLine = null;
    }

    const current = emergencies[0];

    if (current) {
        current.status = "Completed";
    }

    addAlert("✅ Emergency completed. Demo session closed.");

    updateHistory();

    showToast("Emergency completed!");

}

// =================================
// NOTIFICATION SYSTEM - LOCAL DEMO
// =================================

function addAlert(message) {

    alertCount++;

    document.getElementById("alertCount").innerText =
        alertCount;

    const notification = {
        message: message,
        time: new Date().toLocaleTimeString()
    };

    notifications.unshift(notification);

    renderAlerts();

}

function renderAlerts() {

    const traffic =
        document.getElementById("trafficAlerts");

    const publicPanel =
        document.getElementById("publicAlerts");

    const notificationPanel =
        document.getElementById("notificationList");

    const createAlert = (item) => {

        const box = document.createElement("div");

        box.className = "alert-box warning";

        const message = document.createElement("p");
        message.textContent = item.message;

        const time = document.createElement("small");
        time.textContent = item.time;

        box.append(message, time);

        return box;

    };

    [traffic, publicPanel, notificationPanel].forEach(panel => {

        panel.replaceChildren();

        if (notifications.length === 0) {

            const empty = document.createElement("p");
            empty.className = "empty";
            empty.textContent = "No notifications available.";

            panel.appendChild(empty);

            return;
        }

        notifications.forEach(item => {
            panel.appendChild(createAlert(item));
        });

    });

}

// =================================
// EMERGENCY HISTORY
// =================================

function updateHistory() {

    const table =
        document.getElementById("historyTable");

    table.replaceChildren();

    emergencies.forEach(item => {

        const row = document.createElement("tr");

        [
            item.id,
            item.hospital,
            item.status,
            item.time
        ].forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        table.appendChild(row);

    });

}

// =================================
// TOAST MESSAGE
// =================================

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.style.display = "block";

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.style.display = "none";
    }, 3000);

}
