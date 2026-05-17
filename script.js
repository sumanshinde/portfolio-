document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const menuBtn = document.querySelector(".mobile-menu-btn");
    const navLinks = document.querySelector(".nav-links");
    const menuIcon = menuBtn?.querySelector("i");

    const updateNavbar = () => {
        navbar?.classList.toggle("scrolled", window.scrollY > 24);
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });

    menuBtn?.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        menuIcon?.classList.toggle("fa-bars", !isOpen);
        menuIcon?.classList.toggle("fa-times", isOpen);
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks?.classList.remove("active");
            menuBtn?.setAttribute("aria-expanded", "false");
            menuIcon?.classList.add("fa-bars");
            menuIcon?.classList.remove("fa-times");
        });
    });

    const observerElements = document.querySelectorAll(".observe-fade-up, .observe-slide-left, .observe-slide-right");
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: "0px 0px -90px 0px",
        threshold: 0.12
    });

    observerElements.forEach((element) => sectionObserver.observe(element));

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const targetId = anchor.getAttribute("href");
            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            event.preventDefault();
            const navbarHeight = navbar?.offsetHeight || 0;
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight + 2;

            window.scrollTo({ top: targetPosition, behavior: "smooth" });
        });
    });

    const contactForm = document.querySelector("#contactForm");
    contactForm?.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const name = formData.get("name");
        const email = formData.get("email");
        const message = formData.get("message");
        const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

        window.location.href = `mailto:shindesumansanjay@gmail.com?subject=${subject}&body=${body}`;
    });
});
