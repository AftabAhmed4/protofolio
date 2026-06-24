document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // MOBILE MENU
  // =========================
  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");
  // ACTIVE NAV LINK
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.clientHeight;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

  let open = false;

  if (btn && menu) {
    btn.addEventListener("click", () => {
      open = !open;
      menu.classList.toggle("hidden");

      btn.innerHTML = open
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    document.querySelectorAll("#mobileMenu a").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.add("hidden");
        btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        open = false;
      });
    });
  }

  // =========================
  // TYPEWRITER
  // =========================
  const texts = [
    "Building Full-Stack Applications",
    "Creating Modern UI Systems",
    "Developing Scalable Web Apps",
    "Next.js • Node.js • Tailwind Expert",
    "MySQL Database Design & Optimization",
    "REST API Development",
    "JWT Secure Backend Systems",
  ];

  let i = 0, j = 0, isDeleting = false;

  function typeWriter() {
    const el = document.getElementById("typewriter");
    if (!el) return;

    const current = texts[i];

    if (!isDeleting) {
      el.innerHTML = current.substring(0, j + 1);
      j++;

      if (j === current.length) {
        isDeleting = true;
        setTimeout(typeWriter, 1200);
        return;
      }
    } else {
      el.innerHTML = current.substring(0, j - 1);
      j--;

      if (j === 0) {
        isDeleting = false;
        i = (i + 1) % texts.length;
      }
    }

    setTimeout(typeWriter, isDeleting ? 50 : 90);
  }

  typeWriter();

  // =========================
  // FORM
  // =========================
  const form = document.getElementById("form");
  const msg = document.getElementById("msg");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (msg) msg.classList.remove("hidden");
      form.reset();
    });
  }

  // =========================
  // BACK TO TOP
  // =========================
  const backToTopBtn = document.getElementById("backToTop");

  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.remove("opacity-0", "translate-y-4");
        backToTopBtn.classList.add("opacity-100", "translate-y-0");
      } else {
        backToTopBtn.classList.add("opacity-0", "translate-y-4");
        backToTopBtn.classList.remove("opacity-100", "translate-y-0");
      }
    });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // =========================
  // ABOUT ANIMATION
  // =========================
  const aboutBox = document.getElementById("aboutBox");

  if (aboutBox) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          aboutBox.classList.remove("opacity-0", "translate-y-10");
          aboutBox.classList.add("opacity-100", "translate-y-0");
        }
      });
    });

    observer.observe(aboutBox);
  }

  // =========================
  // PROJECT MODAL DATA
  // =========================
const projects = [
  {
    title: "E-Commerce App",
    video: "https://www.youtube.com/embed/FAI3nN82RcQ",
    description: "Full-stack shopping platform with cart, auth, payments.",
    tech: ["Next.js", "Node.js", "MySQL"]
  },
  {
    title: "Admin Dashboard",
    video: "https://www.youtube.com/embed/6grMI-020bA",
    description: "Analytics dashboard with charts and users data.",
    tech: ["React", "Express", "MongoDB"]
  },
  {
    title: "SaaS Platform",
    video: "https://www.youtube.com/embed/m9P76oI8jao",
    description: "Multi-user SaaS system with authentication.",
    tech: ["Next.js", "Node.js", "JWT"]
  },
  {
    title: "SaaS Platform 2",
    video: "https://www.youtube.com/embed/TWwBkuuUWWI",
    description: "Multi-user SaaS system with authentication.",
    tech: ["Next.js", "Node.js", "JWT"]
  }
];

  // =========================
  // PROJECT MODAL
  // =========================
  const modal = document.getElementById("projectModal");
  const modalVideo = document.getElementById("modalVideo");
  const modalVideoSrc = document.getElementById("modalVideoSrc");
  const modalIframe = document.getElementById("modalIframe");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const closeModal = document.getElementById("closeModal");

  function openModal(project) {
    if (!modal) return;

    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDescription) modalDescription.textContent = project.description;

    const techBox = modal.querySelector(".flex.flex-wrap.gap-3");
    if (techBox) {
      techBox.innerHTML = project.tech
        .map(t => `<span class="px-4 py-2 bg-blue-600/20 text-blue-400 rounded-full text-sm">${t}</span>`)
        .join("");
    }

    if (modalIframe) {
      modalIframe.src = project.video || "";
      modalIframe.classList.remove("hidden");
    }

    if (modalVideo && modalVideoSrc) {
      modalVideoSrc.src = project.video || "";
      modalVideo.classList.remove("hidden");
      modalVideo.load();
      modalVideo.play();
    }

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  document.querySelectorAll("#projects .group").forEach((card, index) => {
    card.addEventListener("click", () => {
      openModal(projects[index]);
    });
  });

  function closeProjectModal() {
    if (!modal) return;

    modal.classList.add("hidden");
    if (modalVideo) {
      modalVideo.pause();
    }
    if (modalIframe) {
      modalIframe.src = "";
    }
    document.body.style.overflow = "auto";
  }

  if (closeModal) {
    closeModal.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
    }
  });

});



