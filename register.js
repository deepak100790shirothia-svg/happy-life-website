

const form = document.getElementById("registrationForm");
const message = document.getElementById("formMessage");

let currentStep = 1;

const $ = (id) => document.getElementById(id);

function showMessage(text, type = "error") {
    if (!message) return;
    message.textContent = text;
    message.className = "form-message " + type;
}

function showStep(step) {
    currentStep = step;

    document.querySelectorAll(".form-step").forEach(section => {
        section.classList.toggle("active", section.id === `step${step}`);
    });

    [1, 2, 3].forEach(number => {
        const label = $(`label${number}`);
        if (label) label.classList.toggle("active", number <= step);
    });

    const progress = $("progressBar");
    if (progress) {
        progress.style.width = `${((step - 1) / 2) * 100}%`;
    }

    if (message) message.textContent = "";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function validStep(step) {
    const section = $(`step${step}`);
    if (!section) {
        showMessage("Registration step not found.");
        return false;
    }

    const requiredFields = section.querySelectorAll("[required]");

    for (const field of requiredFields) {
        if (!field.checkValidity()) {
            field.reportValidity();
            field.focus();
            return false;
        }
    }

    if (step === 1) {
        const dob = $("dob").value;
        if (!dob) {
            showMessage("Please enter your date of birth.");
            return false;
        }

        const birthDate = new Date(dob + "T00:00:00");
        const today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();

        if (
            today.getMonth() < birthDate.getMonth() ||
            (today.getMonth() === birthDate.getMonth() &&
             today.getDate() < birthDate.getDate())
        ) age--;

        if (age < 18 || birthDate > today) {
            showMessage("Registration is only available for adults aged 18 or above.");
            return false;
        }
    }

    if (step === 3) {
        const mobile = $("mobile").value.trim();

        if (!/^[6-9]\d{9}$/.test(mobile)) {
            showMessage("Please enter a valid 10-digit mobile number.");
            return false;
        }

        const photo = $("photo").files[0];

        if (photo) {
            if (!["image/jpeg", "image/png", "image/webp"].includes(photo.type)) {
                showMessage("Please select JPG, PNG or WebP photo.");
                return false;
            }

            if (photo.size > 3 * 1024 * 1024) {
                showMessage("Photo must be smaller than 3 MB.");
                return false;
            }
        }
    }

    return true;
}

// Next buttons
document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
        if (validStep(currentStep)) {
            showStep(Number(button.dataset.next));
        }
    });
});

// Back buttons
document.querySelectorAll("[data-back]").forEach(button => {
    button.addEventListener("click", () => {
        showStep(Number(button.dataset.back));
    });
});

// WhatsApp submit
if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        if (currentStep !== 3) {
            showStep(3);
            return;
        }

        if (!validStep(1) || !validStep(2) || !validStep(3)) return;

        if (!$("consent").checked) {
            showMessage("Please accept the declaration before submitting.");
            return;
        }

        const getValue = id => $(id)?.value.trim() || "Not Provided";

        const dob = getValue("dob");
        const birthDate = new Date(dob + "T00:00:00");
        const today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();

        if (
            today.getMonth() < birthDate.getMonth() ||
            (today.getMonth() === birthDate.getMonth() &&
             today.getDate() < birthDate.getDate())
        ) age--;

        const photo = $("photo").files[0];

        const whatsappMessage = `
*NEW REGISTRATION*
*HAPPY LIFE MATRIMONIAL*

*PERSONAL INFORMATION*
Name: ${getValue("fullName")}
Gender: ${getValue("gender")}
Date of Birth: ${dob}
Age: ${age}
Marital Status: ${getValue("maritalStatus")}
Height: ${getValue("height")}

*EDUCATION & CAREER*
Education: ${getValue("education")}
Occupation: ${getValue("occupation")}
Annual Income: ${getValue("income")}
City: ${getValue("city")}

*ABOUT PROFILE*
${getValue("aboutMe")}

*CONTACT INFORMATION*
Mobile: +91 ${getValue("mobile")}
Email: ${getValue("email")}

Profile Photo: ${photo ? "Selected - Attach separately" : "Not Uploaded"}

Registration through Happy Life Matrimonial Website.
`;

        const whatsappNumber = "919220832807";

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.location.href = whatsappURL;
    });
}

showStep(1);
