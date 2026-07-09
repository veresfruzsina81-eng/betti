"use strict";

/* ========================================
   MOBIL MENÜ
======================================== */

const menuButton = document.querySelector(".menu-button");
const navigationMenu = document.querySelector(".nav-menu");
const navigationLinks = document.querySelectorAll(".nav-menu a");

function closeMenu() {
    menuButton.classList.remove("active");
    navigationMenu.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
    const menuIsOpen = navigationMenu.classList.toggle("open");

    menuButton.classList.toggle("active", menuIsOpen);
    menuButton.setAttribute("aria-expanded", String(menuIsOpen));

    document.body.classList.toggle("menu-open", menuIsOpen);
});

navigationLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

/* ========================================
   GÉPELŐS ANIMÁCIÓ
======================================== */

const typingElement = document.querySelector("[data-typing]");

const typingTexts = [
    "Roblox játékfejlesztő",
    "Lua / Luau programozó",
    "Játékrendszer-fejlesztő",
    "Interaktív világok készítője"
];

let textIndex = 0;
let characterIndex = 0;
let deleting = false;

const typingSpeed = 75;
const deletingSpeed = 40;
const pauseAfterTyping = 1500;
const pauseAfterDeleting = 400;

function typeText() {
    const currentText = typingTexts[textIndex];

    if (!deleting) {
        characterIndex++;

        typingElement.textContent = currentText.slice(
            0,
            characterIndex
        );

        if (characterIndex === currentText.length) {
            deleting = true;

            window.setTimeout(
                typeText,
                pauseAfterTyping
            );

            return;
        }

        window.setTimeout(typeText, typingSpeed);
        return;
    }

    characterIndex--;

    typingElement.textContent = currentText.slice(
        0,
        characterIndex
    );

    if (characterIndex === 0) {
        deleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;

        window.setTimeout(
            typeText,
            pauseAfterDeleting
        );

        return;
    }

    window.setTimeout(typeText, deletingSpeed);
}

if (typingElement) {
    typeText();
}

/* ========================================
   SCROLL ANIMÁCIÓ
======================================== */

const revealElements = document.querySelectorAll(
    "[data-reveal]"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
        });
    },
    {
        threshold: 0.13,
        rootMargin: "0px 0px -40px 0px"
    }
);

revealElements.forEach((element, index) => {
    element.style.transitionDelay =
        `${Math.min(index % 4, 3) * 90}ms`;

    revealObserver.observe(element);
});

/* ========================================
   EGÉR FÉNY
======================================== */

const cursorGlow = document.querySelector(".cursor-glow");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let glowX = mouseX;
let glowY = mouseY;

window.addEventListener("pointermove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
});

function animateCursorGlow() {
    glowX += (mouseX - glowX) * 0.1;
    glowY += (mouseY - glowY) * 0.1;

    cursorGlow.style.left = `${glowX}px`;
    cursorGlow.style.top = `${glowY}px`;

    requestAnimationFrame(animateCursorGlow);
}

if (cursorGlow) {
    animateCursorGlow();
}

/* ========================================
   PROFILKÉP PARALLAX
======================================== */

const parallaxElement = document.querySelector(
    "[data-parallax]"
);

if (parallaxElement) {
    parallaxElement.addEventListener(
        "pointermove",
        (event) => {
            const bounds =
                parallaxElement.getBoundingClientRect();

            const centerX = bounds.left + bounds.width / 2;
            const centerY = bounds.top + bounds.height / 2;

            const rotateY =
                (event.clientX - centerX) / 30;

            const rotateX =
                (centerY - event.clientY) / 30;

            parallaxElement.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)`;
        }
    );

    parallaxElement.addEventListener(
        "pointerleave",
        () => {
            parallaxElement.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg)";
        }
    );
}

/* ========================================
   MÁGNESES GOMBOK
======================================== */

const magneticElements = document.querySelectorAll(
    ".magnetic"
);

magneticElements.forEach((element) => {
    element.addEventListener("pointermove", (event) => {
        const bounds = element.getBoundingClientRect();

        const x =
            event.clientX -
            bounds.left -
            bounds.width / 2;

        const y =
            event.clientY -
            bounds.top -
            bounds.height / 2;

        element.style.transform =
            `translate(${x * 0.12}px, ${y * 0.12}px)`;
    });

    element.addEventListener("pointerleave", () => {
        element.style.transform = "translate(0, 0)";
    });
});

/* ========================================
   AKTUÁLIS ÉV
======================================== */

const currentYear = document.querySelector(
    "#currentYear"
);

if (currentYear) {
    currentYear.textContent =
        new Date().getFullYear();
}

/* ========================================
   ABLAK ÁTMÉRETEZÉS
======================================== */

window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
        closeMenu();
    }
});
