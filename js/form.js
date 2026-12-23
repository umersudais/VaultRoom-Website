
const ROOMS_API_URL =
  "https://ulaw-computing.github.io/home/module_resources/web-technologies/vaultroom/api.json";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("enquiry-form");
  if (!form) return;

  const roomSelect = document.getElementById("room-choice");
  const dateInput = document.getElementById("preferred-date");
  const feedback = document.getElementById("form-feedback");

  const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    eventType: document.getElementById("event-type"),
    date: dateInput,
    groupSize: document.getElementById("group-size"),
    message: document.getElementById("message")
  };

  const errorElements = {
    name: document.getElementById("name-error"),
    email: document.getElementById("email-error"),
    phone: document.getElementById("phone-error"),
    eventType: document.getElementById("event-type-error"),
    date: document.getElementById("preferred-date-error"),
    groupSize: document.getElementById("group-size-error")
  };

  async function loadRoomOptions() {
    if (!roomSelect) return;

    try {
      const response = await fetch(ROOMS_API_URL);

      if (!response.ok) {
        throw new Error("Could not retrieve rooms.");
      }

      const data = await response.json();
      const rooms = Array.isArray(data) ? data : data.rooms || data.data || [];

      roomSelect.innerHTML = '<option value="">Select a room</option>';

      rooms.forEach(room => {
        const option = document.createElement("option");
        option.value = room.id;
        option.textContent = room.available
          ? room.name
          : `${room.name} (Unavailable)`;

        if (!room.available) {
          option.disabled = true;
        }

        roomSelect.appendChild(option);
      });
    } catch (error) {
      console.error("Room dropdown error:", error);
      roomSelect.innerHTML = '<option value="">Rooms unavailable. Please try again later.</option>';
    }
  }

  function showError(fieldName, message) {
    const errorElement = errorElements[fieldName];
    const field = {
      name: fields.name,
      email: fields.email,
      phone: fields.phone,
      eventType: fields.eventType,
      date: fields.date,
      groupSize: fields.groupSize
    }[fieldName];

    if (errorElement) {
      errorElement.textContent = message;
    }

    if (field) {
      field.setAttribute("aria-invalid", "true");

      if (errorElement) {
        field.setAttribute("aria-describedby", errorElement.id);
      }
    }
  }

  function clearErrors() {
    Object.entries(errorElements).forEach(([key, errorElement]) => {
      if (errorElement) errorElement.textContent = "";

      const field = {
        name: fields.name,
        email: fields.email,
        phone: fields.phone,
        eventType: fields.eventType,
        date: fields.date,
        groupSize: fields.groupSize
      }[key];

      if (field) {
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
      }
    });

    if (feedback) {
      feedback.textContent = "";
      feedback.className = "";
    }
  }

  function validateForm() {
    clearErrors();

    let isValid = true;
    let firstInvalidField = null;

    function invalid(fieldName, message) {
      showError(fieldName, message);
      isValid = false;

      if (!firstInvalidField) {
        firstInvalidField = {
          name: fields.name,
          email: fields.email,
          phone: fields.phone,
          eventType: fields.eventType,
          date: fields.date,
          groupSize: fields.groupSize
        }[fieldName];
      }
    }

    const name = fields.name?.value.trim() || "";
    const email = fields.email?.value.trim() || "";
    const phone = fields.phone?.value.trim() || "";
    const eventType = fields.eventType?.value || "";
    const dateValue = fields.date?.value || "";
    const groupSizeValue = fields.groupSize?.value || "";

    if (name.length < 2 || name.length > 60) {
      invalid("name", "Name must be between 2 and 60 characters.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      invalid("email", "Please enter a valid email address.");
    }

    if (phone && (!/^[0-9+\-\s]+$/.test(phone) || phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15)) {
      invalid("phone", "Enter a valid phone number or leave this field empty.");
    }

    if (!eventType) {
      invalid("eventType", "Please select an event type.");
    }

    if (!dateValue) {
      invalid("date", "Please select your preferred date.");
    } else {
      const selectedDate = new Date(`${dateValue}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        invalid("date", "The date cannot be in the past.");
      } else if ([1, 2].includes(selectedDate.getDay())) {
        invalid("date", "The venue is closed on Mondays and Tuesdays.");
      }
    }

    const groupSize = Number(groupSizeValue);

    if (!Number.isInteger(groupSize) || groupSize < 2 || groupSize > 24) {
      invalid("groupSize", "Group size must be a whole number between 2 and 24.");
    }

    if (firstInvalidField) {
      firstInvalidField.focus();
    }

    return isValid;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!validateForm()) {
      if (feedback) {
        feedback.textContent = "Please correct the errors highlighted in the form.";
        feedback.className = "form-error-summary";
      }
      return;
    }

    const selectedRoom = roomSelect?.selectedOptions[0];

    if (selectedRoom?.disabled) {
      if (feedback) {
        feedback.textContent = "Please choose an available room.";
        feedback.className = "form-error-summary";
      }
      roomSelect.focus();
      return;
    }

    if (feedback) {
      feedback.textContent =
        "Thank you! Your enquiry details have been recorded in this form. This demo does not send enquiries to the venue.";
      feedback.className = "form-success";
      feedback.setAttribute("role", "status");
    }

    form.reset();
    clearErrors();
  });

  Object.values(fields).forEach(field => {
    field?.addEventListener("input", () => {
      field.removeAttribute("aria-invalid");
      const errorId = field.getAttribute("aria-describedby");
      if (errorId) {
        const errorElement = document.getElementById(errorId);
        if (errorElement) errorElement.textContent = "";
      }
    });
  });

  loadRoomOptions();
});
