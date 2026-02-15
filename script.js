const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section[id]");
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-links");
const revealItems = document.querySelectorAll(".reveal");
const contactForm = document.querySelector(".contact-form");

// Smooth scroll navigation with menu close
navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        if (!targetId || !targetId.startsWith("#")) {
            return;
        }

        const target = document.querySelector(targetId);
        if (!target) {
            console.warn(`Target section not found: ${targetId}`);
            return;
        }

        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });

        // Close mobile menu after navigation
        if (menu?.classList.contains("open")) {
            menu.classList.remove("open");
            menuToggle?.setAttribute("aria-expanded", "false");
        }
    });
});

if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

const updateActiveLink = () => {
    let current = "";

    sections.forEach((section) => {
        const top = section.offsetTop - 160;
        if (window.scrollY >= top) {
            current = section.id;
        }
    });

    navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${current}`;
        link.classList.toggle("active", isActive);
    });
};

const revealOnScroll = () => {
    revealItems.forEach((item) => {
        const itemTop = item.getBoundingClientRect().top;
        if (itemTop < window.innerHeight - 80) {
            item.classList.add("show");
        }
    });
};

window.addEventListener("scroll", () => {
    updateActiveLink();
    revealOnScroll();
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 760 && menu && menuToggle) {
        menu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const button = contactForm.querySelector("button");
        if (!button) {
            return;
        }
        const originalText = button.textContent;
        button.disabled = true;
        button.textContent = "Message Sent";

        setTimeout(() => {
            contactForm.reset();
            button.disabled = false;
            button.textContent = originalText;
        }, 1600);
    });
}

// ── Deferred 3D Car Background ──
(() => {
    const carBg = document.getElementById('car-bg');
    const carIframe = document.getElementById('sketchfab-bg');
    if (!carIframe || !carBg) return;

    // Defer loading: load the iframe after page content is ready
    const src = carIframe.getAttribute('data-src');
    if (src) {
        carBg.style.opacity = '0';
        carBg.style.transition = 'opacity 1.2s ease';

        // Wait for page to finish rendering, then load the 3D model
        requestIdleCallback(() => {
            carIframe.src = src;
            carIframe.addEventListener('load', () => {
                carBg.style.opacity = '1';
            });
        }, { timeout: 1500 });
    }

    // Lightweight parallax tilt
    let currentX = 0, currentY = 0;
    let targetX = 0, targetY = 0;

    document.addEventListener('mousemove', (e) => {
        targetX = ((e.clientY / window.innerHeight) - 0.5) * 6;
        targetY = ((e.clientX / window.innerWidth) - 0.5) * -8;
    });

    document.addEventListener('mouseleave', () => {
        targetX = 0;
        targetY = 0;
    });

    function tick() {
        currentX += (targetX - currentX) * 0.06;
        currentY += (targetY - currentY) * 0.06;
        carIframe.style.transform =
            `rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;
        requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
})();

updateActiveLink();
revealOnScroll();
