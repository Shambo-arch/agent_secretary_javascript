// ===== PORTFOLIO JAVASCRIPT =====

// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // ===== MOBILE NAVIGATION =====
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const header = document.querySelector(".site-header");

  // Toggle mobile menu
  function toggleMobileMenu() {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }

  function closeMobileMenu() {
    navToggle.classList.remove("active");
    navMenu.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (navToggle) {
    navToggle.addEventListener("click", toggleMobileMenu);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("click", function (e) {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // ===== HEADER SCROLL EFFECTS =====
  let lastScrollY = window.scrollY;

  function handleScroll() {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      header.style.transform = "translateY(-100%)";
    } else {
      header.style.transform = "translateY(0)";
    }

    lastScrollY = currentScrollY;
  }

  window.addEventListener("scroll", throttle(handleScroll, 16));

  // ===== SMOOTH SCROLLING =====
  function smoothScroll(target, duration = 1000) {
    const targetElement = document.querySelector(target);
    if (!targetElement) return;

    const targetPosition = targetElement.offsetTop - 80;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = ease(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return (c / 2) * t * t + b;
      t--;
      return (-c / 2) * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = this.getAttribute("href");
      if (target !== "#") {
        smoothScroll(target);
        updateActiveNavLink(target);
      }
    });
  });

  function updateActiveNavLink(activeSection) {
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === activeSection) {
        link.classList.add("active");
      }
    });
  }

  function highlightActiveSection() {
    const sections = document.querySelectorAll("section[id]");
    const scrollPos = window.scrollY + 150;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        updateActiveNavLink(`#${sectionId}`);
      }
    });
  }

  window.addEventListener("scroll", throttle(highlightActiveSection, 100));

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);

      if (!validateContactForm(data)) {
        showFormStatus(
          "Please fill in all required fields correctly.",
          "error"
        );
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;

      try {
        await simulateFormSubmission(data);
        showFormStatus(
          "Thank you! Your message has been sent successfully. I'll get back to you within 24 hours.",
          "success"
        );
        contactForm.reset();
      } catch (error) {
        showFormStatus(
          "Sorry, there was an error sending your message. Please try again or contact me directly.",
          "error"
        );
      } finally {
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
      }
    });
  }

  // ===== APPOINTMENT FORM =====
  const appointmentForm = document.getElementById("appt-form");
  const apptStatus = document.getElementById("appt-status");

  if (appointmentForm) {
    appointmentForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const formData = new FormData(appointmentForm);
      const data = Object.fromEntries(formData);

      if (!validateAppointmentForm(data)) {
        showApptStatus(
          "Please fill in all required fields correctly.",
          "error"
        );
        return;
      }

      const submitBtn = appointmentForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = "Scheduling...";
      submitBtn.disabled = true;

      try {
        await simulateAppointmentBooking(data);
        showApptStatus(
          "Great! Your consultation has been scheduled. I'll send you a confirmation email shortly.",
          "success"
        );
        appointmentForm.reset();
      } catch (error) {
        showApptStatus(
          "Sorry, there was an error scheduling your appointment. Please try again.",
          "error"
        );
      } finally {
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
      }
    });
  }

  // ===== CHATBOT FUNCTIONALITY =====
  const chatInput = document.getElementById("chat-input");
  const chatSendBtn = document.getElementById("chat-send");
  const chatOutput = document.getElementById("chat-output");

  // Expanded knowledge base (25 entries)
  const chatResponses = [
    {
      keys: ["who are you", "about you"],
      response:
        "I’m Louis Marie Shambo — a full-stack developer focusing on front-end design, Django backends, and practical tech for community impact.",
    },
    {
      keys: ["skills", "tech stack"],
      response:
        "Frontend (React, HTML, CSS, JavaScript), Backend (Python, Django), Databases (MySQL, SQLite), CRM tools (Dynamics 365, Zoho).",
    },
    {
      keys: ["projects", "portfolio"],
      response:
        "Projects: Document Lost & Found App, Urban Evolution Group real estate platform, and a Live Music Streaming Platform.",
    },
    {
      keys: ["document lost"],
      response:
        "Document Lost & Found helps reconnect lost IDs/passports with owners, using Django.",
    },
    {
      keys: ["urban evolution"],
      response:
        "Urban Evolution Group is a Django-based platform for real estate investment pooling.",
    },
    {
      keys: ["music streaming"],
      response:
        "I built a live music streaming platform with Next.js and AWS/IVS.",
    },
    {
      keys: ["hire"],
      response:
        "Use the contact form or schedule an appointment to start working together.",
    },
    {
      keys: ["availability"],
      response:
        "Please schedule an appointment — I'll confirm or propose alternatives.",
    },
    {
      keys: ["rates", "pricing"],
      response:
        "Rates depend on project scope. Small tasks are per-project; larger ones can be hourly or milestone-based.",
    },
    {
      keys: ["resume", "cv"],
      response: "I can share my resume — just ask via the contact form.",
    },
    {
      keys: ["github"],
      response: "I publish code samples on GitHub — ask me for links.",
    },
    { keys: ["languages"], response: "I’m fluent in English and French." },
    {
      keys: ["education"],
      response:
        "Currently pursuing a Bachelor's in IT and completed frontend training at Azubi Africa.",
    },
    {
      keys: ["crm"],
      response:
        "Experience with Microsoft Dynamics 365 and Zoho CRM integrations.",
    },
    {
      keys: ["databases"],
      response: "I use MySQL and SQLite with optimized schemas and queries.",
    },
    {
      keys: ["deployment"],
      response:
        "I deploy Django apps with Gunicorn + Nginx and Docker if needed.",
    },
    {
      keys: ["testing"],
      response: "I write tests using pytest and Django’s test framework.",
    },
    {
      keys: ["api"],
      response:
        "I build REST APIs with Django REST Framework and GraphQL endpoints when required.",
    },
    {
      keys: ["streaming"],
      response:
        "For streaming, I’ve used Wowza and AWS IVS for low-latency playback.",
    },
    {
      keys: ["contact"],
      response: "You can reach me via the contact form or book a consultation.",
    },
    {
      keys: ["internship"],
      response:
        "I’m open to internships and junior roles — share details via the contact form.",
    },
    {
      keys: ["open source"],
      response:
        "I contribute to open-source projects occasionally — happy to collaborate.",
    },
    {
      keys: ["reference"],
      response: "References and case studies are available upon request.",
    },
    {
      keys: ["security"],
      response:
        "I follow best practices: input validation, secure secrets, and HTTPS.",
    },
    {
      keys: ["itinerary"],
      response:
        "Daily itineraries are sent each morning from scheduled appointments.",
    },
  ];

  function handleChatSubmit() {
    const message = chatInput.value.trim();
    if (!message) return;

    addChatMessage(message, "user");
    chatInput.value = "";

    setTimeout(() => {
      const response = generateChatResponse(message);
      addChatMessage(response, "bot");
    }, 600);
  }

  function addChatMessage(message, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `chat-message ${sender}-message`;
    messageDiv.innerHTML = `<p>${message}</p>`;
    chatOutput.appendChild(messageDiv);
    chatOutput.scrollTop = chatOutput.scrollHeight;
  }

  function generateChatResponse(userMessage) {
    const text = userMessage.toLowerCase();

    // Match against knowledge base
    for (const entry of chatResponses) {
      for (const key of entry.keys) {
        if (text.includes(key)) {
          return entry.response;
        }
      }
    }

    // Greetings
    if (/(hi|hello|hey)/.test(text)) {
      return "Hello! You can ask me about my skills, projects, experience, or how we can work together.";
    }

    // Default
    return "That's a great question! For details, please schedule a consultation or reach me via the contact form.";
  }

  if (chatSendBtn) chatSendBtn.addEventListener("click", handleChatSubmit);
  if (chatInput) {
    chatInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleChatSubmit();
      }
    });
  }

  // ===== ANIMATIONS ON SCROLL =====
  function createObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("animate-in");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    document
      .querySelectorAll(".project-card, .about-content, .contact-content")
      .forEach((el) => observer.observe(el));
  }
  if ("IntersectionObserver" in window) createObserver();

  // ===== UTILITIES =====
  function throttle(func, delay) {
    let timeoutId,
      lastExec = 0;
    return function (...args) {
      const now = Date.now();
      if (now - lastExec > delay) {
        func.apply(this, args);
        lastExec = now;
      } else {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          func.apply(this, args);
          lastExec = Date.now();
        }, delay - (now - lastExec));
      }
    };
  }

  function validateContactForm(data) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return (
      data.name &&
      data.name.length >= 2 &&
      data.email &&
      emailRegex.test(data.email) &&
      data.subject &&
      data.message &&
      data.message.length >= 10
    );
  }

  function validateAppointmentForm(data) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const now = new Date();
    const scheduledTime = new Date(data.scheduled_time);
    return (
      data.name &&
      data.name.length >= 2 &&
      data.email &&
      emailRegex.test(data.email) &&
      data.scheduled_time &&
      scheduledTime > now
    );
  }

  function showFormStatus(message, type) {
    if (formStatus) {
      formStatus.textContent = message;
      formStatus.className = `form-status ${type}`;
      formStatus.style.display = "block";
      if (type === "success") {
        setTimeout(() => (formStatus.style.display = "none"), 5000);
      }
    }
  }

  function showApptStatus(message, type) {
    if (apptStatus) {
      apptStatus.textContent = message;
      apptStatus.className = `form-status ${type}`;
      apptStatus.style.display = "block";
      if (type === "success") {
        setTimeout(() => (apptStatus.style.display = "none"), 5000);
      }
    }
  }

  function simulateFormSubmission(data) {
    return new Promise((resolve, reject) => {
      setTimeout(() => (Math.random() > 0.1 ? resolve() : reject()), 2000);
    });
  }

  function simulateAppointmentBooking(data) {
    return new Promise((resolve, reject) => {
      setTimeout(() => (Math.random() > 0.05 ? resolve() : reject()), 1500);
    });
  }

  // ===== PROJECT CARD EFFECTS =====
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px) scale(1.02)";
    });
    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // ===== FOOTER YEAR =====
  const yearElement = document.getElementById("year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  // ===== PERFORMANCE =====
  if ("loading" in HTMLImageElement.prototype) {
    document.querySelectorAll("img").forEach((img) => (img.loading = "lazy"));
  }

  function preloadCriticalResources() {
    [
      "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;500;600;700&display=swap",
    ].forEach((href) => {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "style";
      link.href = href;
      document.head.appendChild(link);
    });
  }
  preloadCriticalResources();

  // ===== KEYBOARD NAV =====
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileMenu();
  });

  function manageFocus() {
    const focusable = navMenu.querySelectorAll("a, button");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    navMenu.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }
  manageFocus();

  console.log("Portfolio JavaScript initialized successfully!");
  document.body.classList.add("js-loaded");
});

// ===== UTILITIES OUTSIDE DOM READY =====
function debounce(func, wait, immediate) {
  let timeout;
  return function (...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func.apply(this, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(this, args);
  };
}

function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <=
      (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

if (!("scrollBehavior" in document.documentElement.style)) {
  const script = document.createElement("script");
  script.src =
    "https://cdnjs.cloudflare.com/ajax/libs/smoothscroll/1.4.10/SmoothScroll.min.js";
  document.head.appendChild(script);
}
