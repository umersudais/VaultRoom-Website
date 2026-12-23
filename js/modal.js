
let activeRoomModal = null;
let previousFocusElement = null;

window.openRoomModal = function (room) {
  if (!room) return;

  closeRoomModal();

  previousFocusElement = document.activeElement;

  const modal = document.createElement("div");
  modal.className = "room-modal-overlay";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "room-modal-title");

  const content = document.createElement("div");
  content.className = "room-modal-content";

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "modal-close";
  closeButton.textContent = "×";
  closeButton.setAttribute("aria-label", "Close room details");

  const title = document.createElement("h2");
  title.id = "room-modal-title";
  title.textContent = room.name;

  const details = [
    `Difficulty: ${room.difficulty}`,
    `Theme: ${room.theme_category}`,
    `Maximum players: ${room.capacity}`,
    `Price: £${room.price_per_person} per person`,
    `Availability: ${room.available ? "Available" : "Unavailable"}`,
    room.description || ""
  ];

  content.append(closeButton, title);

  details.forEach(detail => {
    const paragraph = document.createElement("p");
    paragraph.textContent = detail;
    content.appendChild(paragraph);
  });

  if (!room.available) {
    const notice = document.createElement("p");
    notice.className = "modal-notice";
    notice.textContent = "This room is currently unavailable due to refurbishment.";
    content.appendChild(notice);
  }

  modal.appendChild(content);
  document.body.appendChild(modal);

  activeRoomModal = modal;
  document.body.classList.add("modal-open");

  closeButton.addEventListener("click", closeRoomModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeRoomModal();
    }
  });

  modal.addEventListener("keydown", handleModalKeyboard);

  closeButton.focus();
};

function handleModalKeyboard(event) {
  if (!activeRoomModal) return;

  if (event.key === "Escape") {
    closeRoomModal();
    return;
  }

  if (event.key === "Tab") {
    const focusableElements = activeRoomModal.querySelectorAll(
      'button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
}

function closeRoomModal() {
  if (!activeRoomModal) return;

  activeRoomModal.remove();
  activeRoomModal = null;
  document.body.classList.remove("modal-open");

  if (previousFocusElement) {
    previousFocusElement.focus();
    previousFocusElement = null;
  }
}
