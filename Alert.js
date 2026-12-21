let total = 0;
let active = 0;
let alerts = 0;
let progress = 0;

let map= null;
let ambulancePosition = [29.4709, 77.7033];
let ambulanceMarker = null;

function initializeMap() {

  map = L.map("map").setView(ambulancePosition, 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap",
  }).addTo(map);

  ambulanceMarker = L.marker(ambulancePosition)
    .addTo(map)
    .bindPopup("🚑 Demo Ambulance");
}
function showSection(sectionName) {
  let pages = document.querySelectorAll(".page");

  pages.forEach(function (page) {
    page.classList.add("hidden");
  });

  document.getElementById(sectionName).classList.remove("hidden");
  if(sectionName === "dashboard"){
    setTimeout(function() {
      if(!map) {
        initializeMap();
      }
      else{
        map.invalidateSize();
      }
    }, 200);
  }
}


let form = document.getElementById("requestForm");
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let start = document.getElementById("start").value;
    let destination = document.getElementById("destination").value;
    let priority = document.getElementById("priority").value;

    let table = document.getElementById("requestTable");

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${start}</td>
        <td>${destination}</td>
        <td>${priority}</td>
    `;

    table.appendChild(row);

    total++;
    active++;

    document.getElementById("totalRequests").innerText = total;
    document.getElementById("activeRequests").innerText = active;

    addAlert("New emergency request created for " + destination);

    document.getElementById("requestForm").reset();

    alert("Emergency request created successfully!");

    showSection("dashboard");
  });

function addAlert(message) {
  let alertList = document.getElementById("alertList");

  if (alerts === 0) {
    alertList.innerHTML = "";
  }

  let item = document.createElement("li");

  item.innerText = message;

  alertList.appendChild(item);

  alerts++;

  document.getElementById("totalAlerts").innerText = alerts;
}

function moveAmbulance() {
  if (progress < 100) {
    progress = progress + 10;

    document.getElementById("progressBar").style.width = progress + "%";

    document.getElementById("progressText").innerText =
      progress + "% Completed";

      ambulancePosition[0] += 0.001;
      ambulancePosition[1] += 0.001;

      ambulanceMarker.setLatLng(ambulancePosition);
      map.panTo(ambulancePosition);

    if (progress === 100) {
      alert("Ambulance journey completed!");
    }
  }
}

initializeMap();
