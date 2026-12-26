const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const mouse = {
    x: null,
    y: null
};

window.addEventListener("mousemove", function(event) {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

document.addEventListener("mouseleave", function() {
    mouse.x = null;
    mouse.y = null;
});

for (let i = 0; i < 60; i++) {

    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const size = Math.random() * 2 + 1;

    const speedX = (Math.random() - 0.5) * 0.6;
const speedY = (Math.random() - 0.5) * 0.6;

particles.push({ x, y, size, speedX, speedY });

    
}
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const particle of particles) {

        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > canvas.width) {
            particle.speedX *= -1;
        }

        if (particle.y < 0 || particle.y > canvas.height) {
            particle.speedY *= -1;
        }

        ctx.beginPath();
        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#75F5CE";
        ctx.shadowColor = "#75F5CE";
        ctx.shadowBlur = 6;
        ctx.fill();
    }
ctx.shadowBlur = 0;

for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {

        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {

            ctx.beginPath();

            ctx.strokeStyle =
                `rgba(117, 245, 206, ${0.3 * (1 - distance / 150)})`;

            ctx.lineWidth = 1;

            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);

            ctx.stroke();
        }
    }
}
if (mouse.x !== null && mouse.y !== null) {

    for (const particle of particles) {

        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 180) {

            ctx.beginPath();

            ctx.strokeStyle =
                `rgba(167, 139, 250, ${0.7 * (1 - distance / 180)})`;

            ctx.lineWidth = 1.5;

            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(mouse.x, mouse.y);

            ctx.stroke();
        }
    }
}
    requestAnimationFrame(animate);
}

animate();
window.addEventListener("resize", function() {

    const oldWidth = canvas.width;
    const oldHeight = canvas.height;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (const particle of particles) {
        particle.x *= canvas.width / oldWidth;
        particle.y *= canvas.height / oldHeight;
    }

});

const terminalText = document.getElementById("terminal-text");

const text = `$ whoami
Okine Christopher

$ location
Ghana

$ education
Information Technology | UPSA
Expected Graduation: 2027

$ interests
> Cybersecurity
> AI Automation
> Digital Forensics

$ mindset
Learn. Build. Improve.

$ motto
GOD & GRIND.
Grounded in faith. Driven by discipline.

$ `;

let index = 0;

function typeWriter() {
    if (index < text.length) {
        terminalText.textContent += text[index];
        index++;

        setTimeout(typeWriter, 40);
    }
}

const observer = new IntersectionObserver(
    function(entries) {
        if (entries[0].isIntersecting) {
            typeWriter();
            observer.disconnect();
        }
    },
    {
        threshold: 0.2
    }
);

observer.observe(document.querySelector(".terminal"));

// Strength cards entrance animation

const strengthCards =
    document.querySelectorAll(".strength-card");

const strengthObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const card = entry.target;

                const delay =
                    Array.from(strengthCards).indexOf(card) * 150;

                card.animate(
                    [
                        {
                            opacity: 0,
                            translate: "0 40px"
                        },
                        {
                            opacity: 1,
                            translate: "0 0"
                        }
                    ],
                    {
                        duration: 700,
                        delay: delay,
                        easing: "ease-out",
                        fill: "backwards"
                    }
                );

                strengthObserver.unobserve(card);
            }

        });

    },
    {
        threshold: 0.1
    }
);

if (!window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches) {

    strengthCards.forEach((card) => {
        strengthObserver.observe(card);
    });

}

// PROJECT FILTER SYSTEM

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");

const noProjects =
    document.getElementById("no-projects");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        const selectedCategory =
            button.dataset.filter;

        let visibleProjects = 0;

        projectCards.forEach((card) => {

            const categories =
                card.dataset.category.split(" ");

            if (
                selectedCategory === "all" ||
                categories.includes(selectedCategory)
            ) {

                card.hidden = false;

                visibleProjects++;

                card.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(20px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],
                    {
                        duration: 400,
                        easing: "ease-out"
                    }
                );

            } else {

                card.hidden = true;

            }

        });

        noProjects.hidden = visibleProjects !== 0;

    });

});

/* =========================
   FUNCTIONAL CONTACT FORM
========================= */

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    const sendButton = contactForm.querySelector(".send-button");

    const formStatus = document.getElementById("form-status");

    // Connect website to Formspree

    contactForm.action = "https://formspree.io/f/moewywnz";

    contactForm.method = "POST";

    // Activate send button

    sendButton.disabled = false;

    // Remove coming soon message

    formStatus.textContent = "";

    // Handle form submission

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (sendButton.disabled) {
            return;
        }

        const formData = new FormData(contactForm);

        // Show loading message

        sendButton.disabled = true;

        sendButton.textContent = "Sending Message...";

        formStatus.textContent = "Please wait while your message is being sent.";

        formStatus.style.color = "#A78BFA";

        try {

            const response = await fetch(contactForm.action, {

                method: "POST",

                body: formData,

                headers: {
                    "Accept": "application/json"
                }

            });

            if (response.ok) {

                // Successful submission

                formStatus.textContent =
                    "✓ Message submitted successfully! Thank you for reaching out.";

                formStatus.style.color = "#75F5CE";

                contactForm.reset();

            } else {

                // Submission failed

                formStatus.textContent =
                    "Unable to submit your message. Please try again or contact me directly.";

                formStatus.style.color = "#FF6B6B";

            }

        } catch (error) {

            // Connection error

            formStatus.textContent =
                "Could not confirm submission. Check your internet connection or contact me directly.";

            formStatus.style.color = "#FF6B6B";

        } finally {

            // Restore button

            sendButton.disabled = false;

            sendButton.textContent = "Send Message →";

        }

    });

}