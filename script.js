// Project data - add or remove projects here.
// media: the first item is shown first. type "video" needs a poster image.
const projects = [
  {
    title: "Vectorbase",
    status: "Pre-launch",
    tagline: "Ask your documents. Get answers that cite the source.",
    description:
      "A document question-answering product that I am building on my own. People upload documents, ask questions about them, and get answers that cite the source passage. One Rails application serves the web app and the Hotwire Native shells for iOS and Android.",
    highlights: [
      "Every answer cites the exact passage it came from, and each citation is verified before it is shown.",
      "Retrieval combines vector search (pgvector) and keyword search, then reranks the results.",
      "Documents are chunked and embedded in the background, with live progress and retry on the page.",
      "Passwordless sign-in, workspaces with roles, and a throwaway demo workspace for visitors.",
      "Usage-based credit billing and a versioned public API with scoped API keys.",
    ],
    technologies: [
      "Ruby on Rails 8.1",
      "PostgreSQL",
      "pgvector",
      "Hotwire Native",
      "Anthropic Claude",
      "Voyage AI",
      "Rails Event Store",
      "Solid Queue",
      "Kamal",
    ],
    media: [
      {
        type: "video",
        src: "images/vectorbase/demo.mp4",
        poster: "images/vectorbase/01-landing.webp",
        caption: "Demo: upload a document, ask a question, get a cited answer (45 seconds)",
      },
      { src: "images/vectorbase/01-landing.webp", caption: "Landing page" },
      { src: "images/vectorbase/02-chat.webp", caption: "Chat with a cited answer and its source passage" },
      { src: "images/vectorbase/03-documents.webp", caption: "Documents: upload and processing status" },
      { src: "images/vectorbase/04-platform.webp", caption: "What the platform includes" },
      { src: "images/vectorbase/05-how-it-works.webp", caption: "How it works: upload, index, chat" },
      { src: "images/vectorbase/06-pricing.webp", caption: "Pricing" },
      { src: "images/vectorbase/07-usage.webp", caption: "Usage and remaining credit" },
      { src: "images/vectorbase/08-api-keys.webp", caption: "Scoped API keys" },
      { src: "images/vectorbase/09-sign-in.webp", caption: "Passwordless sign-in" },
      { src: "images/vectorbase/10-register.webp", caption: "Create an account" },
      { src: "images/vectorbase/11-mobile-landing.webp", caption: "Mobile: landing page" },
      { src: "images/vectorbase/12-mobile-chat.webp", caption: "Mobile: chat with cited answers" },
      { src: "images/vectorbase/13-mobile-documents.webp", caption: "Mobile: documents" },
      { src: "images/vectorbase/14-mobile-pricing.webp", caption: "Mobile: pricing" },
      { src: "images/vectorbase/15-mobile-register.webp", caption: "Mobile: create an account" },
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
];

const projectsList = document.getElementById("projectsList");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

// Which media item each project is showing.
const selected = projects.map(() => 0);
let lightboxProject = null;

function stageMarkup(project, item) {
  if (item.type === "video") {
    return `<video src="${item.src}" poster="${item.poster}" controls muted playsinline preload="metadata" class="project-media"></video>`;
  }
  return `<button type="button" class="project-zoom" aria-label="View larger: ${item.caption}">
      <img src="${item.src}" alt="${project.title}: ${item.caption}" class="project-media" />
    </button>`;
}

function renderProjects() {
  projectsList.innerHTML = projects
    .map(
      (project, p) => `
    <article class="project" data-project="${p}">
      <div class="flex flex-wrap items-center gap-3 mb-2">
        <h3 class="text-3xl lg:text-4xl font-bold text-white">${project.title}</h3>
        ${
          project.status
            ? `<span class="text-xs font-semibold uppercase tracking-wider text-primary border border-primary/50 rounded-full px-3 py-1">${project.status}</span>`
            : ""
        }
      </div>
      ${project.tagline ? `<p class="text-gray-300 text-lg mb-6">${project.tagline}</p>` : ""}

      <div class="project-stage-wrap relative">
        <div class="project-stage" data-stage></div>
        <button type="button" class="project-arrow left-3" data-step="-1" aria-label="Previous">
          <i class="fa-solid fa-chevron-left"></i>
        </button>
        <button type="button" class="project-arrow right-3" data-step="1" aria-label="Next">
          <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>
      <div class="flex items-center justify-between gap-4 mt-3 text-sm">
        <p class="text-gray-300" data-caption></p>
        <p class="text-gray-500 whitespace-nowrap" data-counter></p>
      </div>

      <div class="project-thumbs mt-4" role="tablist" aria-label="${project.title} media">
        ${project.media
          .map(
            (item, i) => `
          <button type="button" class="project-thumb" data-index="${i}" role="tab" aria-label="${item.caption}" title="${item.caption}">
            <img src="${item.poster || item.src}" alt="" loading="lazy" />
            ${item.type === "video" ? '<span class="project-thumb-play"><i class="fa-solid fa-play"></i></span>' : ""}
          </button>`
          )
          .join("")}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10">
        <div class="lg:col-span-2">
          <p class="text-gray-300 text-base lg:text-lg leading-relaxed">${project.description}</p>
          ${
            project.highlights && project.highlights.length
              ? `<ul class="space-y-3 text-gray-300 mt-6">
              ${project.highlights
                .map(
                  (text) => `
                <li class="flex items-start gap-3">
                  <i class="fa-solid fa-check text-primary mt-1"></i>
                  <span>${text}</span>
                </li>`
                )
                .join("")}
            </ul>`
              : ""
          }
        </div>
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">Built with</h4>
          <div class="flex flex-wrap gap-2">
            ${project.technologies
              .map(
                (tech) =>
                  `<span class="bg-primary/20 text-white px-3 py-1.5 rounded-full text-sm font-medium border border-primary/30">${tech}</span>`
              )
              .join("")}
          </div>
          ${
            project.liveUrl !== "#" || project.githubUrl !== "#"
              ? `<div class="flex flex-col gap-3 mt-6">
              ${
                project.liveUrl !== "#"
                  ? `<a href="${project.liveUrl}" target="_blank" class="bg-primary text-white px-6 py-3 rounded-full font-semibold text-center hover:bg-primary/90 transition-colors duration-300"><i class="fa-solid fa-external-link mr-2"></i>Live demo</a>`
                  : ""
              }
              ${
                project.githubUrl !== "#"
                  ? `<a href="${project.githubUrl}" target="_blank" class="border-2 border-primary text-white px-6 py-3 rounded-full font-semibold text-center hover:bg-primary transition-colors duration-300"><i class="fa-brands fa-github mr-2"></i>Source code</a>`
                  : ""
              }
            </div>`
              : ""
          }
        </div>
      </div>
    </article>`
    )
    .join("");

  projects.forEach((_, p) => showMedia(p, 0));
}

function showMedia(p, index) {
  const project = projects[p];
  const count = project.media.length;
  const i = (index + count) % count;
  selected[p] = i;
  const item = project.media[i];
  const root = projectsList.querySelector(`[data-project="${p}"]`);

  root.querySelector("[data-stage]").innerHTML = stageMarkup(project, item);
  root.querySelector("[data-caption]").textContent = item.caption;
  root.querySelector("[data-counter]").textContent = `${i + 1} / ${count}`;

  root.querySelectorAll(".project-thumb").forEach((thumb, t) => {
    const active = t === i;
    thumb.classList.toggle("active", active);
    thumb.setAttribute("aria-selected", active ? "true" : "false");
    if (active) {
      // Keep the active thumbnail in view without moving the page.
      const strip = thumb.parentElement;
      const target = thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2;
      strip.scrollTo({ left: target, behavior: "smooth" });
    }
  });
}

projectsList.addEventListener("click", (event) => {
  const root = event.target.closest("[data-project]");
  if (!root) return;
  const p = Number(root.dataset.project);

  const thumb = event.target.closest(".project-thumb");
  if (thumb) return showMedia(p, Number(thumb.dataset.index));

  const arrow = event.target.closest(".project-arrow");
  if (arrow) return showMedia(p, selected[p] + Number(arrow.dataset.step));

  if (event.target.closest(".project-zoom")) openLightbox(p);
});

// Lightbox: a larger view of the current screenshot.
function imageIndexes(p) {
  return projects[p].media.map((item, i) => (item.type === "video" ? -1 : i)).filter((i) => i >= 0);
}

function updateLightbox() {
  const item = projects[lightboxProject].media[selected[lightboxProject]];
  lightboxImage.src = item.src;
  lightboxImage.alt = `${projects[lightboxProject].title}: ${item.caption}`;
  lightboxCaption.textContent = item.caption;
}

function openLightbox(p) {
  lightboxProject = p;
  updateLightbox();
  lightbox.classList.remove("hidden");
  lightbox.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.add("hidden");
  lightbox.classList.remove("flex");
  document.body.style.overflow = "";
  lightboxProject = null;
}

function stepLightbox(step) {
  const images = imageIndexes(lightboxProject);
  const at = images.indexOf(selected[lightboxProject]);
  const next = images[(at + step + images.length) % images.length];
  showMedia(lightboxProject, next);
  updateLightbox();
}

lightbox.addEventListener("click", (event) => {
  const step = event.target.closest("[data-lightbox-step]");
  if (step) return stepLightbox(Number(step.dataset.lightboxStep));
  if (event.target.closest("#lightboxImage")) return;
  closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (lightboxProject === null) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") stepLightbox(1);
  if (event.key === "ArrowLeft") stepLightbox(-1);
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

renderProjects();
