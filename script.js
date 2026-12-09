
/* =========================================
   HAPPY LIFE MATRIMONIAL - JAVASCRIPT
========================================= */

// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("show");

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
    });

    document.querySelectorAll("#navMenu a").forEach(link => {

        link.addEventListener("click", function () {

            navMenu.classList.remove("show");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open menu");
        });

    });
}


// CURRENT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// WHATSAPP MATCH SEARCH

const searchForm = document.getElementById("searchForm");

if (searchForm) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // SELECTED GENDER

        const gender = document.querySelector(
            'input[name="lookingFor"]:checked'
        )?.value;

        // AGE

        const ageFrom = document.getElementById("ageFrom").value;

        const ageTo = document.getElementById("ageTo").value;

        // CITY

        const city = document.getElementById("city").value;

        const searchMessage =
            document.getElementById("searchMessage");


        // VALIDATION

        if (!gender) {

            alert("Please select Bride or Groom.");

            return;
        }

        if (!city) {

            alert("Please select your preferred city.");

            document.getElementById("city").focus();

            return;
        }

        if (Number(ageFrom) > Number(ageTo)) {

            alert("Please select a valid age range.");

            return;
        }


        // WHATSAPP MESSAGE

        const whatsappMessage = `
*HAPPY LIFE MATRIMONIAL*
*NEW MATCH SEARCH ENQUIRY*

Looking For: ${gender}

Age From: ${ageFrom}

Age To: ${ageTo}

Preferred City: ${city}

Please contact me regarding suitable profiles.

Thank You.
`;


        // WHATSAPP URL

        const whatsappURL =
            "https://wa.me/919220832807?text=" +
            encodeURIComponent(whatsappMessage);


        // OPEN WHATSAPP

        const whatsappWindow = window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );


        // STATUS MESSAGE

        if (searchMessage) {

            if (whatsappWindow) {

                searchMessage.textContent =
                    "Your search enquiry is ready. Please send the message on WhatsApp.";

            } else {

                searchMessage.textContent =
                    "Please allow pop-ups or open WhatsApp using this link: " +
                    whatsappURL;

            }
        }

    });

}
