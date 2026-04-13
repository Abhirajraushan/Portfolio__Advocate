const header = document.getElementById("stickyHeader");
const modal = document.getElementById("contactModal");
const backToTop = document.getElementById("backToTop");
const form = document.getElementById("contactForm");

window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 24);
    }

    if (backToTop) {
        backToTop.classList.toggle("visible", window.scrollY > 420);
    }
});

const observer = new IntersectionObserver((entries, revealObserver) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }

        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
    });
}, { threshold: 0.14 });

document.querySelectorAll(".fade-up").forEach((element) => observer.observe(element));

document.querySelectorAll(".faq-item").forEach((item) => {
    const trigger = item.querySelector(".faq-question");

    if (!trigger) {
        return;
    }

    trigger.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        document.querySelectorAll(".faq-item").forEach((faq) => faq.classList.remove("active"));

        if (!isActive) {
            item.classList.add("active");
        }
    });
});

function openModal() {
    if (!modal) {
        return;
    }

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
    if (!modal) {
        return;
    }

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-open-modal]").forEach((button) => {
    button.addEventListener("click", openModal);
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", closeModal);
});

if (modal) {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
});

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

if (form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name")?.value.trim() || "";
        const phone = document.getElementById("phone")?.value.trim().replace(/\D/g, "") || "";

        if (!name || phone.length < 10) {
            window.alert("Please enter your name and a valid phone number.");
            return;
        }

        const message = `Namaste Deepak ji, mera naam ${name} hai. Mera phone number ${phone} hai. Mujhe legal consultation ke bare mein baat karni hai.`;
        window.open(`https://wa.me/918409120952?text=${encodeURIComponent(message)}`, "_blank");

        form.reset();
        closeModal();
    });
}
