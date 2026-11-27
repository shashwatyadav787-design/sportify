
// SELECT HTML ELEMENTS

const registerButtons = document.querySelectorAll(".register-btn");

const registrationModal =
    document.getElementById("registration-modal");

const successModal =
    document.getElementById("success-modal");

const registrationForm =
    document.getElementById("registration-form");

const eventNameInput =
    document.getElementById("event-name");

const closeModal =
    document.getElementById("close-modal");

const successClose =
    document.getElementById("success-close");

const successEvent =
    document.getElementById("success-event");


// OPEN REGISTRATION FORM

registerButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get selected event name
        const selectedEvent = button.dataset.event;

        // Put event name in registration form
        eventNameInput.value = selectedEvent;

        // Open registration popup
        registrationModal.classList.add("active");

        document.body.classList.add("modal-open");

        // Focus on name input
        document.getElementById("user-name").focus();

    });

});


// CLOSE REGISTRATION FORM

function closeRegistration() {

    registrationModal.classList.remove("active");

    document.body.classList.remove("modal-open");

}

closeModal.addEventListener("click", closeRegistration);


// Close when clicking outside the form

registrationModal.addEventListener("click", function(event) {

    if (event.target === registrationModal) {

        closeRegistration();

    }

});


// SUBMIT REGISTRATION FORM

registrationForm.addEventListener("submit", function(event) {

    // Stop page from refreshing
    event.preventDefault();

    // Get user details
    const name = document.getElementById("user-name").value.trim();

    const email = document.getElementById("user-email").value.trim();

    const phone = document.getElementById("user-phone").value.trim();

    const selectedEvent = eventNameInput.value;

    // Validate name
    if (name.length < 2) {

        alert("Please enter your full name!");

        return;

    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        alert("Please enter a valid email address!");

        return;

    }

    // Validate phone number
    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10 digit phone number!");

        return;

    }

    // Display selected event in success popup
    successEvent.textContent = "Event: " + selectedEvent;

    // Close registration form
    registrationModal.classList.remove("active");

    // Open success popup
    successModal.classList.add("active");

    // Reset registration form
    registrationForm.reset();

    document.body.classList.add("modal-open");

});


// CLOSE SUCCESS POPUP

function closeSuccess() {

    successModal.classList.remove("active");

    document.body.classList.remove("modal-open");

}

successClose.addEventListener("click", closeSuccess);


// Close success popup by clicking outside

successModal.addEventListener("click", function(event) {

    if (event.target === successModal) {

        closeSuccess();

    }

});


// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");

const mainNav = document.getElementById("main-nav");


menuToggle.addEventListener("click", function() {

    // Toggle menu
    mainNav.classList.toggle("active");

    // Check menu status
    const isOpen = mainNav.classList.contains("active");

    // Change accessibility status
    menuToggle.setAttribute("aria-expanded", isOpen);

    // Change hamburger icon
    if (isOpen) {

        menuToggle.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';

    } else {

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

});


// SEARCH SPORTS

const searchInput = document.getElementById("search-input");

const searchBtn = document.getElementById("search-btn");

const sportCards = document.querySelectorAll(".sport-card");

const noResults = document.getElementById("no-results");


function searchSports() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let found = 0;

    sportCards.forEach(function(card) {

        // Get sport name from heading
        const sportName =
            card.querySelector("h3").textContent.toLowerCase();

        // Check whether sport matches search
        if (sportName.includes(searchValue)) {

            card.style.display = "flex";

            found++;

        } else {

            card.style.display = "none";

        }

    });

    // Show message if no sports found
    noResults.style.display = found === 0 ? "block" : "none";

    // Scroll to sports section
    document.getElementById("sports").scrollIntoView({
        behavior: "smooth"
    });

}


// Search button click

searchBtn.addEventListener("click", searchSports);


// Search using Enter key

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        searchSports();

    }

});


// ESCAPE KEY TO CLOSE POPUPS

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        if (registrationModal.classList.contains("active")) {

            closeRegistration();

        }

        if (successModal.classList.contains("active")) {

            closeSuccess();

        }

    }

});
