
const API_URL =
  "https://ulaw-computing.github.io/home/module_resources/web-technologies/vaultroom/api.json";

document.addEventListener("DOMContentLoaded", () => {
  const roomsGrid = document.getElementById("rooms-grid");
  if (!roomsGrid) return;

  const difficultyFilter = document.getElementById("difficulty-filter");
  const themeFilter = document.getElementById("theme-filter");
  const sortRooms = document.getElementById("sort-rooms");
  const groupSizeFilter = document.getElementById("group-size");
  const availableFilter = document.getElementById("available-filter");
  const roomCount = document.getElementById("room-count");
  const roomStatus = document.getElementById("room-status");

  let allRooms = [];

  async function loadRooms() {
    roomsGrid.innerHTML = "<p>Loading rooms...</p>";
    if (roomStatus) roomStatus.textContent = "Loading rooms from the server.";

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      const rooms = Array.isArray(data)
        ? data
        : data.rooms || data.data || [];

      if (!Array.isArray(rooms) || rooms.length === 0) {
        throw new Error("No room data was found.");
      }

      const validRooms = rooms.filter(room =>
        room.id !== undefined &&
        room.name &&
        room.difficulty &&
        room.theme_category &&
        room.capacity !== undefined &&
        room.price_per_person !== undefined
      );

      if (validRooms.length === 0) {
        throw new Error("The room data format was not recognised.");
      }

      allRooms = validRooms;
      populateFilters();
      renderRooms();
    } catch (error) {
      console.error("Unable to load rooms:", error);

      roomsGrid.innerHTML = `
        <div class="error-message">
          <h3>Rooms could not be loaded</h3>
          <p>Please check your internet connection and try again.</p>
          <button type="button" id="retry-rooms" class="btn">Try Again</button>
        </div>
      `;

      if (roomStatus) roomStatus.textContent = "There was a problem loading rooms.";

      document.getElementById("retry-rooms")?.addEventListener("click", loadRooms);
    }
  }

  function populateFilters() {
    if (!difficultyFilter || !themeFilter) return;

    const difficulties = [...new Set(allRooms.map(room => room.difficulty))].sort();
    const themes = [...new Set(allRooms.map(room => room.theme_category))].sort();

    difficultyFilter.innerHTML = '<option value="">All difficulties</option>';
    themeFilter.innerHTML = '<option value="">All themes</option>';

    difficulties.forEach(difficulty => {
      const option = document.createElement("option");
      option.value = difficulty;
      option.textContent = difficulty;
      difficultyFilter.appendChild(option);
    });

    themes.forEach(theme => {
      const option = document.createElement("option");
      option.value = theme;
      option.textContent = theme;
      themeFilter.appendChild(option);
    });
  }

  function renderRooms() {
    const selectedDifficulty = difficultyFilter?.value || "";
    const selectedTheme = themeFilter?.value || "";
    const selectedGroupSize = Number(groupSizeFilter?.value || 0);
    const availableOnly = availableFilter?.checked || false;
    const sortValue = sortRooms?.value || "";

    let filteredRooms = allRooms.filter(room => {
      const matchesDifficulty =
        !selectedDifficulty || room.difficulty === selectedDifficulty;

      const matchesTheme =
        !selectedTheme || room.theme_category === selectedTheme;

      const matchesGroupSize =
        !selectedGroupSize || Number(room.capacity) >= selectedGroupSize;

      const matchesAvailability =
        !availableOnly || room.available === true;

      return (
        matchesDifficulty &&
        matchesTheme &&
        matchesGroupSize &&
        matchesAvailability
      );
    });

    if (sortValue === "price-low") {
      filteredRooms.sort(
        (a, b) => Number(a.price_per_person) - Number(b.price_per_person)
      );
    } else if (sortValue === "difficulty") {
      const order = { Easy: 1, Medium: 2, Hard: 3, Expert: 4 };
      filteredRooms.sort(
        (a, b) => (order[a.difficulty] || 99) - (order[b.difficulty] || 99)
      );
    }

    roomsGrid.innerHTML = "";

    if (roomCount) {
      roomCount.textContent = `${filteredRooms.length} room${filteredRooms.length === 1 ? "" : "s"} found`;
    }

    if (roomStatus) {
      roomStatus.textContent = `${filteredRooms.length} rooms found.`;
    }

    if (filteredRooms.length === 0) {
      roomsGrid.innerHTML = `
        <div class="empty-message">
          <h3>No rooms match your filters</h3>
          <p>Try changing your search options.</p>
          <button type="button" id="reset-filters" class="btn">Reset Filters</button>
        </div>
      `;

      document.getElementById("reset-filters")?.addEventListener("click", resetFilters);
      return;
    }

    filteredRooms.forEach(room => {
      const card = document.createElement("article");
      card.className = "experience-card room-card";

      const availabilityText = room.available ? "Available" : "Unavailable";
      const availabilityClass = room.available ? "available" : "unavailable";

      const heading = document.createElement("h3");
      heading.textContent = room.name;

      const difficulty = document.createElement("p");
      difficulty.textContent = `Difficulty: ${room.difficulty}`;

      const theme = document.createElement("p");
      theme.textContent = `Theme: ${room.theme_category}`;

      const capacity = document.createElement("p");
      capacity.textContent = `Maximum players: ${room.capacity}`;

      const price = document.createElement("p");
      price.textContent = `£${room.price_per_person} per person`;

      const description = document.createElement("p");
      description.textContent = room.description || "Discover this exciting escape room.";

      const availability = document.createElement("p");
      availability.className = `availability ${availabilityClass}`;
      availability.textContent = availabilityText;

      const detailsButton = document.createElement("button");
      detailsButton.type = "button";
      detailsButton.className = "btn room-details-btn";
      detailsButton.textContent = "View Details";
      detailsButton.addEventListener("click", () => {
        if (typeof window.openRoomModal === "function") {
          window.openRoomModal(room);
        }
      });

      card.append(
        heading,
        difficulty,
        theme,
        capacity,
        price,
        description,
        availability,
        detailsButton
      );

      roomsGrid.appendChild(card);
    });
  }

  function resetFilters() {
    if (difficultyFilter) difficultyFilter.value = "";
    if (themeFilter) themeFilter.value = "";
    if (sortRooms) sortRooms.value = "";
    if (groupSizeFilter) groupSizeFilter.value = "";
    if (availableFilter) availableFilter.checked = false;

    renderRooms();
  }

  [
    difficultyFilter,
    themeFilter,
    sortRooms,
    groupSizeFilter,
    availableFilter
  ].forEach(control => {
    control?.addEventListener("change", renderRooms);
  });

  loadRooms();
});
