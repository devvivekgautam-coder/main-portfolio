// ==========================================
// Portfolium - Vivek Gautam Portfolio Script
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // ----------------------------------------
    // 1. Swiper Testimonials Slider
    // ----------------------------------------
    if (document.querySelector(".mySwiper")) {
        const swiper = new Swiper(".mySwiper", {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            breakpoints: {
                768: { slidesPerView: 1 },
                992: { slidesPerView: 2 }
            }
        });
    }

    // ----------------------------------------
    // 2. Scroll-to-Top Button
    // ----------------------------------------
    const topBtn = document.getElementById("topBtn");
    if (topBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                topBtn.classList.remove("opacity-0");
                topBtn.classList.add("animate-top");
            } else {
                topBtn.classList.add("opacity-0");
                topBtn.classList.remove("animate-top");
            }
        });

        topBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // ----------------------------------------
    // 3. Navbar Sticky Effect & ScrollSpy
    // ----------------------------------------
    const navbar = document.querySelector(".navbar");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    window.addEventListener("scroll", () => {
        // Navbar blur shadow toggle on scroll
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        }

        // ScrollSpy to highlight active menu item
        let currentSectionId = "";
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active", "active-link");
            const href = link.getAttribute("href");
            if (href === `#${currentSectionId}` || (currentSectionId === "home" && (href === "#" || href === "#home"))) {
                link.classList.add("active", "active-link");
            }
        });
    });

    // ----------------------------------------
    // 4. Auto-close Mobile Navbar on Link Click
    // ----------------------------------------
    const navCollapse = document.getElementById("navbarNav");
    const navClickables = document.querySelectorAll(".navbar-nav .nav-link, .navbar .contact-btn");
    navClickables.forEach(item => {
        item.addEventListener("click", () => {
            if (navCollapse && navCollapse.classList.contains("show")) {
                if (window.bootstrap && bootstrap.Collapse) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });

    // ----------------------------------------
    // 5. Featured Projects Filter
    // ----------------------------------------
    const filterBtns = document.querySelectorAll(".project-filter-btn");
    const projectItems = document.querySelectorAll(".project-item");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectItems.forEach(item => {
                const category = item.getAttribute("data-category");
                if (filterValue === "all" || category === filterValue) {
                    item.classList.remove("hide-project");
                    item.style.opacity = "0";
                    item.style.transform = "scale(0.95)";
                    setTimeout(() => {
                        item.style.transition = "all 0.35s ease";
                        item.style.opacity = "1";
                        item.style.transform = "scale(1)";
                    }, 50);
                } else {
                    item.classList.add("hide-project");
                }
            });
        });
    });

    // ----------------------------------------
    // 6. Contact Form Email System (FormSubmit AJAX)
    // ----------------------------------------
    const contactForm = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && submitBtn) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            // Target recipient email (Vivek Gautam)
            const recipientEmail = "dev.vivekgautam@gmail.com";
            const endpoint = `https://formsubmit.co/ajax/${recipientEmail}`;

            // Get form values
            const nameInput = contactForm.querySelector('input[name="name"]');
            const emailInput = contactForm.querySelector('input[name="email"]');
            const subjectInput = contactForm.querySelector('input[name="subject"]');
            const messageInput = contactForm.querySelector('textarea[name="message"]');

            const name = nameInput ? nameInput.value.trim() : "";
            const email = emailInput ? emailInput.value.trim() : "";
            const subject = subjectInput ? subjectInput.value.trim() : "";
            const message = messageInput ? messageInput.value.trim() : "";

            if (!name || !email || !subject || !message) {
                showFormStatus("Please fill in all required fields.", "error");
                return;
            }

            // Email format check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormStatus("Please enter a valid email address.", "error");
                return;
            }

            // Loading state on button
            const originalBtnHTML = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending Message...';
            showFormStatus("", "clear");

            try {
                const formData = new FormData(contactForm);

                const response = await fetch(endpoint, {
                    method: "POST",
                    headers: {
                        "Accept": "application/json"
                    },
                    body: formData
                });

                const data = await response.json();

                if (response.ok || data.success === "true" || data.success === true) {
                    showFormStatus(
                        `<i class="fas fa-check-circle me-2 fs-5"></i><strong>Success!</strong> Thank you <strong>${name}</strong>, your message has been sent successfully. Vivek will get back to you soon at <strong>${email}</strong>!`,
                        "success"
                    );
                    contactForm.reset();
                } else {
                    throw new Error(data.message || "Failed to submit form.");
                }
            } catch (err) {
                console.error("Contact Form Submission Error:", err);
                const mailtoFallback = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
                showFormStatus(
                    `<i class="fas fa-exclamation-triangle me-2 fs-5"></i>Server response error. <a href="${mailtoFallback}" class="gold-text fw-bold text-decoration-underline ms-1">Click here to send directly via Email</a>`,
                    "error"
                );
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
            }
        });
    }

    function showFormStatus(msg, type) {
        if (!formStatus) return;
        if (type === "clear") {
            formStatus.style.display = "none";
            formStatus.innerHTML = "";
            return;
        }

        formStatus.style.display = "block";
        if (type === "success") {
            formStatus.innerHTML = `<div class="form-alert form-alert-success">${msg}</div>`;
        } else {
            formStatus.innerHTML = `<div class="form-alert form-alert-error">${msg}</div>`;
        }
    }

    // ----------------------------------------
    // 7. Dynamic Year in Footer
    // ----------------------------------------
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});