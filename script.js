
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Mobile navigation
if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("show");

        menuToggle.innerHTML = navMenu.classList.contains("show")
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    document.querySelectorAll("#navMenu a").forEach(link => {
        link.addEventListener("click", function () {
            navMenu.classList.remove("show");
            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });
}

// Current year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// WhatsApp Match Enquiry
const searchForm = document.getElementById("searchForm");

if (searchForm) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const gender = document.querySelector(
            'input[name="lookingFor"]:checked'
        )?.value;

        const ageFrom = document.getElementById("ageFrom").value;
        const ageTo = document.getElementById("ageTo").value;
        const city = document.getElementById("city").value;

        if (!city) {
            alert("Please select your preferred city.");
            return;
        }

        if (Number(ageFrom) > Number(ageTo)) {
            alert("Please select a valid age range.");
            return;
        }

        const whatsappMessage =
`*HAPPY LIFE MATRIMONIAL*
*NEW MATCH SEARCH ENQUIRY*

Looking For: ${gender}
Age From: ${ageFrom}
Age To: ${ageTo}
Preferred City: ${city}

Please contact me regarding suitable profiles.

Thank You.`;

        const whatsappURL =
            "https://api.whatsapp.com/send?phone=919220832807&text=" +
            encodeURIComponent(whatsappMessage);

        // Open WhatsApp
        window.open(whatsappURL, "_blank");

        const searchMessage = document.getElementById("searchMessage");

        if (searchMessage) {
            searchMessage.textContent =
                "Your enquiry is ready. Please send it on WhatsApp.";
        }

    });
}
