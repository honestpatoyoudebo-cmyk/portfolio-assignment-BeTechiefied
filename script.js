/* =========================================================
   HONEST PATO YOUDEBO
   PORTFOLIO JAVASCRIPT
========================================================= */


/* =========================================================
   MOBILE MENU
========================================================= */

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });


    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });

}


/* =========================================================
   DARK MODE
========================================================= */

const darkModeBtn =
    document.getElementById("darkModeBtn");


if (darkModeBtn) {

    /* Check previously selected theme */

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-mode");

        darkModeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    }


    darkModeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");


        if (
            document.body.classList.contains("dark-mode")
        ) {

            darkModeBtn.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

            localStorage.setItem("theme", "dark");

        }

        else {

            darkModeBtn.innerHTML =
                '<i class="fa-solid fa-moon"></i>';

            localStorage.setItem("theme", "light");

        }

    });

}


/* =========================================================
   CONTACT FORM VALIDATION
========================================================= */

const contactForm =
    document.getElementById("contactForm");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const name =
            document.getElementById("name");

        const email =
            document.getElementById("email");

        const subject =
            document.getElementById("subject");

        const message =
            document.getElementById("message");

        const formMessage =
            document.getElementById("formMessage");


        let isValid = true;


        /* Remove previous errors */

        document.querySelectorAll(".form-group")
            .forEach(group => {

                group.classList.remove("error");

            });


        formMessage.textContent = "";

        formMessage.className = "";


        /* NAME */

        if (name.value.trim().length < 2) {

            name.closest(".form-group")
                .classList.add("error");

            isValid = false;

        }


        /* EMAIL */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email.value.trim())) {

            email.closest(".form-group")
                .classList.add("error");

            isValid = false;

        }


        /* SUBJECT */

        if (subject.value.trim().length < 3) {

            subject.closest(".form-group")
                .classList.add("error");

            isValid = false;

        }


        /* MESSAGE */

        if (message.value.trim().length < 10) {

            message.closest(".form-group")
                .classList.add("error");

            isValid = false;

        }


        /* RESULT */

        if (!isValid) {

            formMessage.textContent =
                "Please correct the highlighted fields and try again.";

            formMessage.classList.add(
                "error-submit-message"
            );

            return;

        }


        /*
            The assignment only requires validation.
            This demonstration does not send real email.
        */

        formMessage.textContent =
            "Message validated successfully! Thank you for contacting me.";

        formMessage.classList.add(
            "success-message"
        );


        contactForm.reset();


        /* Remove validation messages after a few seconds */

        setTimeout(() => {

            formMessage.textContent = "";

            formMessage.className = "";

        }, 5000);

    });

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".service-card, .skill-card, .project-card, .goal-card, .about-container, .contact-container"
    );


revealElements.forEach(element => {

    element.classList.add("reveal");

});


function revealOnScroll() {

    const windowHeight =
        window.innerHeight;


    revealElements.forEach(element => {

        const elementTop =
            element.getBoundingClientRect().top;


        if (elementTop < windowHeight - 100) {

            element.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    revealOnScroll
);


revealOnScroll();


/* =========================================================
   NAVBAR SHADOW
========================================================= */

const header =
    document.querySelector("header");


if (header) {

    function navbarShadow() {

        if (window.scrollY > 40) {

            header.style.boxShadow =
                "0 10px 30px rgba(0,0,0,.15)";

        }

        else {

            header.style.boxShadow =
                "0 5px 15px rgba(0,0,0,.08)";

        }

    }


    window.addEventListener(
        "scroll",
        navbarShadow
    );

}


/* =========================================================
   CONSOLE MESSAGE
========================================================= */

console.log(
    "Honest Pato Youdebo Portfolio Loaded Successfully!"
);