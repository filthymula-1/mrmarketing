// =============================================
// MR MARKETING
// COMPLETE JAVASCRIPT
// =============================================


// ---------------------------------------------
// MOBILE NAVIGATION
// ---------------------------------------------

const menuButton = document.getElementById("menuButton");
const mainNavigation = document.getElementById("mainNavigation");

menuButton.addEventListener("click", () => {
    const menuIsOpen = mainNavigation.classList.toggle("open");

    menuButton.setAttribute(
        "aria-expanded",
        menuIsOpen
    );
});


// Close mobile menu after clicking a link

const navigationLinks =
    document.querySelectorAll(".main-navigation a");

navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

        mainNavigation.classList.remove("open");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// Close mobile menu when clicking outside it

document.addEventListener("click", (event) => {

    const clickedInsideNavigation =
        mainNavigation.contains(event.target);

    const clickedMenuButton =
        menuButton.contains(event.target);

    if (
        !clickedInsideNavigation &&
        !clickedMenuButton
    ) {

        mainNavigation.classList.remove("open");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


// ---------------------------------------------
// SCROLL REVEAL ANIMATIONS
// ---------------------------------------------

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );

revealElements.forEach((element) => {

    revealObserver.observe(element);

});


// ---------------------------------------------
// CURRENT YEAR
// ---------------------------------------------

const currentYear =
    document.getElementById("currentYear");

currentYear.textContent =
    new Date().getFullYear();


// ---------------------------------------------
// CONTACT FORM
// ---------------------------------------------

const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();


        const customerName =
            document
                .getElementById("customerName")
                .value
                .trim();


        const businessName =
            document
                .getElementById("businessName")
                .value
                .trim();


        const customerPhone =
            document
                .getElementById("customerPhone")
                .value
                .trim();


        const websiteService =
            document
                .getElementById("websiteService")
                .value;


        const projectMessage =
            document
                .getElementById("projectMessage")
                .value
                .trim();


        const emailSubject =
            `Website Request from ${businessName}`;


        const emailBody = [

            "NEW WEBSITE REQUEST",

            "",

            `Name: ${customerName}`,

            `Business: ${businessName}`,

            `Phone: ${customerPhone}`,

            `Requested Service: ${websiteService}`,

            "",

            "Project Details:",

            projectMessage ||
            "No additional project details were provided."

        ].join("\n");


        const recipientEmail =
            "mr.romero1987@icloud.com";


        const mailtoLink =

            `mailto:${recipientEmail}` +

            `?subject=${encodeURIComponent(emailSubject)}` +

            `&body=${encodeURIComponent(emailBody)}`;


        window.location.href =
            mailtoLink;

    }

);


// ---------------------------------------------
// SUBTLE HERO MOUSE MOVEMENT
// DESKTOP ONLY
// ---------------------------------------------

const heroVisual =
    document.querySelector(".hero-visual");

const heroBrowser =
    document.querySelector(".hero-browser");


if (
    heroVisual &&
    heroBrowser &&
    window.innerWidth > 1000
) {

    heroVisual.addEventListener(
        "mousemove",
        (event) => {

            const visualBox =
                heroVisual.getBoundingClientRect();


            const mouseX =
                event.clientX -
                visualBox.left;


            const mouseY =
                event.clientY -
                visualBox.top;


            const centerX =
                visualBox.width / 2;


            const centerY =
                visualBox.height / 2;


            const rotateY =
                ((mouseX - centerX) / centerX) * 3;


            const rotateX =
                ((centerY - mouseY) / centerY) * 2;


            heroBrowser.style.transform =

                `perspective(1000px)

                 rotateY(${rotateY - 5}deg)

                 rotateX(${rotateX + 2}deg)`;

        }

    );


    heroVisual.addEventListener(
        "mouseleave",
        () => {

            heroBrowser.style.transform =

                `perspective(1000px)

                 rotateY(-5deg)

                 rotateX(2deg)`;

        }

    );

}


// ---------------------------------------------
// HEADER SHADOW WHILE SCROLLING
// ---------------------------------------------

const siteHeader =
    document.querySelector(".site-header");


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 20) {

            siteHeader.style.boxShadow =

                "0 12px 35px rgba(0, 0, 0, 0.35)";

        } else {

            siteHeader.style.boxShadow =
                "none";

        }

    }

);