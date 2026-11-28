const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const projects = {
  export: {
    category: "Comercio exterior · Logística",
    title: "Plan de exportación — Recuperadora La 10",
    description: "Proyecto académico enfocado en la planeación de una operación de exportación de materiales reciclables desde Colombia hacia China.",
    activities: ["Investigación del mercado internacional", "Análisis de oportunidades comerciales", "Selección de rutas y transporte", "Estimación de costos y uso de Incoterms", "Documentación aduanera", "Análisis de viabilidad comercial"],
    skills: ["Comercio internacional", "Logística", "Investigación de mercados", "Análisis comercial"]
  },
  ports: {
    category: "Competitividad · Comercio exterior",
    title: "Investigación de competitividad portuaria",
    description: "Análisis comparativo de la competitividad de los puertos de Buenaventura y Guayaquil en contextos de logística y comercio exterior.",
    activities: ["Comparación de infraestructura", "Evaluación de seguridad operativa", "Análisis de eficiencia", "Revisión de operaciones portuarias", "Síntesis de factores competitivos"],
    skills: ["Logística internacional", "Análisis comparativo", "Comercio exterior", "Investigación"]
  },
  marketing: {
    category: "Marketing · Comunicación",
    title: "Marketing digital y posicionamiento",
    description: "Proyecto académico orientado al diseño de estrategias de contenido, comunicación digital y análisis de resultados.",
    activities: ["Definición de públicos", "Planeación de contenido", "Diseño de mensajes", "Desarrollo de estrategias digitales", "Lectura de indicadores"],
    skills: ["Marketing digital", "Gestión de redes", "Comunicación", "Análisis de resultados"]
  },
  research: {
    category: "Investigación · Consumidor",
    title: "Investigación de mercados",
    description: "Proyecto enfocado en identificar segmentos de consumidores, comprender el comportamiento de compra y detectar oportunidades comerciales.",
    activities: ["Segmentación de públicos", "Análisis de competencia", "Estudio del comportamiento del consumidor", "Identificación de necesidades", "Propuesta de oportunidades"],
    skills: ["Investigación de mercados", "Análisis de datos", "Segmentación", "Pensamiento estratégico"]
  }
};

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalDescription = document.getElementById("modal-description");
const modalActivities = document.getElementById("modal-activities");
const modalSkills = document.getElementById("modal-skills");

document.querySelectorAll("[data-project]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    const key = trigger.dataset.project;
    if (!projects[key]) return;
    event.stopPropagation();
    const project = projects[key];
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalActivities.innerHTML = project.activities.map((item) => `<li>${item}</li>`).join("");
    modalSkills.innerHTML = project.skills.map((item) => `<li>${item}</li>`).join("");
    modal.showModal();
    document.body.classList.add("modal-open");
  });
});

document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("close", () => document.body.classList.remove("modal-open"));
modal.addEventListener("click", (event) => {
  const rect = modal.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
});

const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const requiredFields = [...form.querySelectorAll("[required]")];
  let isValid = true;

  requiredFields.forEach((field) => {
    const valid = field.checkValidity();
    field.classList.toggle("invalid", !valid);
    if (!valid) isValid = false;
  });

  if (!isValid) {
    formStatus.textContent = "Completa todos los campos antes de continuar.";
    return;
  }

  formStatus.textContent = "El formulario está listo para conectar con un servicio de envío de mensajes.";
});

document.getElementById("year").textContent = new Date().getFullYear();
