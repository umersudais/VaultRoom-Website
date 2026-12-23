# The Vaultroom: Room Finder

## Project Overview

The Vaultroom is a responsive website developed for an independent escape room venue in Newbridge. The website helps visitors explore available escape rooms, compare their difficulty levels and themes, check room capacity and prices, and submit booking enquiries.

The main aim is to provide customers with a convenient way to discover escape room experiences and encourage direct group and corporate enquiries.

## Features

### 1. Homepage
- Introduction to The Vaultroom.
- Information about the escape room experience.
- Sections promoting group and corporate bookings.
- Navigation to the other website pages.

### 2. Room Finder
- Dynamically retrieves room information from the provided API.
- Displays room names, descriptions, difficulty levels, themes, capacities and prices.
- Filters rooms by difficulty and theme.
- Filters rooms according to group size.
- Option to display available rooms only.
- Sorting by price and difficulty.
- Room details modal.
- Clear availability information for unavailable rooms.
- Loading, error and empty result messages.

### 3. Booking and Group Enquiries
- Booking enquiry form.
- Name and email validation.
- Optional phone number validation.
- Event type selection.
- Preferred date validation.
- Group size validation.
- Room selection using API data.
- FAQ accordion for common customer questions.
- Form confirmation message.

### 4. Responsive Design
- Responsive layout for different screen sizes.
- Mobile navigation menu.
- Consistent design across all pages.
- Keyboard accessibility and visible focus indicators.

## Technologies Used

- **HTML5:** Semantic website structure.
- **CSS3:** Styling, responsive layouts and visual design.
- **JavaScript:** Dynamic content, filtering, sorting, modal interactions, form validation and FAQ accordion.
- **Fetch API:** Retrieves room information from the external API.
- **Google Fonts:** Typography.

## Project Structure

```text
Vaultroom/
│
├── index.html
├── rooms.html
├── booking.html
│
├── css/
│   └── styles.css
│
├── js/
│   ├── rooms.js
│   ├── modal.js
│   ├── navigation.js
│   ├── form.js
│   └── faq.js
│
├── assets/
│
└── README.md
```

## External API

The website uses the provided Vaultroom API to retrieve escape room information.

API URL:

https://ulaw-computing.github.io/home/module_resources/web-technologies/vaultroom/api.json

The API provides information including:

- Room ID
- Room name
- Difficulty
- Theme category
- Capacity
- Price per person
- Description
- Availability

The room information is retrieved dynamically using JavaScript Fetch API and displayed on the Room Finder page.

## How to Run the Project

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Open `index.html`.
5. Right-click and select **Open with Live Server**.
6. The website will open in your browser.

An internet connection is required to retrieve room information from the external API.

## Website Pages

| Page | File | Purpose |
|---|---|---|
| Home | index.html | Introduction to the venue |
| Our Rooms | rooms.html | Browse and filter escape rooms |
| Bookings & Groups | booking.html | Submit booking enquiries |

## Accessibility

The website includes semantic HTML elements, form labels, keyboard-accessible controls, visible focus indicators, accessible modal behaviour and ARIA attributes for interactive components.

## Known Limitations

- The website uses an external API, so room information depends on API availability.
- The enquiry form currently provides frontend validation and a confirmation message only. It does not transmit enquiries to a server.
- No database or backend booking system is implemented.
- Online payments and confirmed reservations are not supported.

## Future Improvements

- Integrate a backend to store and manage booking enquiries.
- Add an online reservation system.
- Introduce secure online payment functionality.
- Add an administration dashboard for managing rooms and bookings.
- Improve the website with additional room photographs and customer reviews.

## Author

**Student Name:** UMER SUDAIS

**Student ID:** 424388

**Module:** Web Technologies

**Assessment:** Assessment 2 – The Vaultroom: Room Finder

**GitHub Repository:** https://github.com/umersudais/VaultRoom-Website

**Live Website:** (https://umersudais.github.io/VaultRoom-Website/)
