// Simple demo data for rooms page
const demoRooms = [
  { name: "A-201", building: "A", capacity: 2, available: true, floor: "2nd floor - East wing" },
  { name: "A-204", building: "A", capacity: 2, available: false, floor: "2nd floor - Ladies" },
  { name: "B-310", building: "B", capacity: 3, available: true, floor: "3rd floor - West wing" },
  { name: "B-105", building: "B", capacity: 4, available: true, floor: "1st floor - West wing" },
  { name: "C-120", building: "C", capacity: 2, available: false, floor: "1st floor - Ladies" }
  // C-215 تم حذفها
];

function renderRooms(rooms) {
  const grid = document.getElementById("roomsGrid");
  if (!grid) return;

  if (!rooms.length) {
    grid.innerHTML = `<p style="font-size:13px; color:#6b7280;">No rooms match your filters. Try changing the filters.</p>`;
    return;
  }

  grid.innerHTML = rooms
    .map((room) => {
      const statusClass = room.available ? "available" : "full";
      const statusText = room.available ? "Available" : "Full";

      return `
        <article class="room-card">
          <div class="room-header">
            <div>
              <div class="room-name">${room.name}</div>
              <div class="room-meta">
                Building ${room.building} • ${room.capacity} students<br/>
                ${room.floor}
              </div>
            </div>
            <span class="room-tag ${statusClass}">${statusText}</span>
          </div>
          <button
            class="btn btn-primary"
            type="button"
            onclick="reserveRoom('${room.name}', ${room.available})"
          >
            Reserve room
          </button>
        </article>
      `;
    })
    .join("");
}

function filterRooms() {
  const buildingSelect = document.getElementById("building");
  const capacitySelect = document.getElementById("capacity");
  const searchInput = document.getElementById("search");

  if (!buildingSelect || !capacitySelect) return;

  const building = buildingSelect.value;
  const capacity = capacitySelect.value;
  const search = (searchInput?.value || "").trim().toLowerCase();

  const filtered = demoRooms.filter((room) => {
    const matchBuilding = building === "all" || room.building === building;
    const matchCapacity = capacity === "all" || room.capacity.toString() === capacity;
    const matchSearch = !search || room.name.toLowerCase().includes(search);

    return matchBuilding && matchCapacity && matchSearch;
  });

  renderRooms(filtered);
}

function resetFilters() {
  const buildingSelect = document.getElementById("building");
  const capacitySelect = document.getElementById("capacity");
  const searchInput = document.getElementById("search");

  if (buildingSelect) buildingSelect.value = "all";
  if (capacitySelect) capacitySelect.value = "all";
  if (searchInput) searchInput.value = "";

  renderRooms(demoRooms);
}

function reserveRoom(roomName, available) {
  if (!available) {
    alert(`Room ${roomName} is already full. Please choose another room.`);
    return;
  }
  alert(
    `Demo only: Room ${roomName} has been "reserved". In a real system, this would send the request to the server or database.`
  );
}

// Dashboard – maintenance form
function submitMaintenance(event) {
  event.preventDefault();
  const input = document.getElementById("maintenanceText");
  if (!input || !input.value.trim()) return;

  const value = input.value.trim();
  alert(
    `Demo only: Your maintenance request was "submitted":\n\n"${value}"\n\nIn the real project, this will be saved in the database or Google Sheets.`
  );
  input.value = "";
}

// Initialize rooms on page load
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("roomsGrid")) {
    renderRooms(demoRooms);
  }
});
