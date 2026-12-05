console.log('NEW VERSION LOADED');

//Remove stacked panel content from openModal() to reuse it to list the work as a horizontal view component.
export function renderOverlayPanel(data) {
  return `
    <div class="overlay__panel">
      <div class="overlay__grid">
        <div class="overlay__col overlay__col--left">
          <div class="media-slot" aria-label="Overlay media">
            <img
              src="${data.meta.imageUrl}"
              alt="${data.title} cover image"
              loading="lazy"
            />
          </div>
        </div>

        <article class="overlay__col">
          <header>
            <h2 class="section-heading">
              <span class="heading-main">${data.heading.main}</span>
              <span class="heading-accent">${data.heading.accent}</span>
            </h2>
          </header>

          <dl>
            <!--<dt>ROLE</dt>
              <dd>${data.meta.problem}</dd>-->

            <dt>ROLE</dt>
            <dd>${data.meta.role}</dd>

            <dt>DESCRIPTION</dt>
            <dd class="scroll-notes">${data.meta.notes}</dd>
          </dl>

          ${
            data.hasCaseStudy
              ? `
                <div>
                  <a 
                    data-open-case-study="true"
                    data-project-id="${data.id}"
                    class="primary-btn small"
                  >
                    View Case Study
                  </a>
                </div>
              `
              : ``
          }
        </article>
      </div>
    </div>
  `;
}


function resolveProjectPath(path, basePath = "") {
  if (!path || /^(?:[a-z]+:|\/|#)/i.test(path)) return path;
  return `${basePath}${path}`;
}

export function renderProjectCard(data, options = {}) {
  const {
    basePath = "",
    variant = "default",
    buttonLabel = "View Case Study"
  } = options;
  const isArchiveList = variant === "archive-list";
  const isSrvdWorkList = variant === "srvd-work-list";
  const imageUrl = resolveProjectPath(
    data.meta.archiveImageUrl || data.meta.imageUrl,
    basePath
  );
  const caseStudyUrl = resolveProjectPath(data.htmlInclude, basePath);
  const projectUrl = resolveProjectPath(data.projectUrl, basePath);

  if (isSrvdWorkList) {
    const primaryAction = data.hasCaseStudy && caseStudyUrl
      ? `
        <a href="${caseStudyUrl}" class="primary-btn small">
          View Case Study
        </a>
      `
      : "";
    const textLinkAction = projectUrl
      ? `
        <a class="text-link" href="${projectUrl}">
          View Project <span class="icon rotate-90" data-icon="arrow" aria-hidden="true"> </span>
        </a>
      `
      : "";
    const actions = primaryAction || textLinkAction
      ? `<div class="project-card-actions">${primaryAction}${textLinkAction}</div>`
      : "";

    return `
    <article class="project-card" data-project-id="${data.id}" data-project-category="${data.category || ""}">
      <img
        src="${imageUrl}"
        alt="${data.heading.title}"
        class="project-card-image"
        loading="lazy"
        decoding="async"
      />

      <div class="project-card-body">
        <h2 class="section-heading">
          <span class="heading-main">${data.heading.main}</span>
          <span class="heading-accent">${data.heading.accent}</span>
        </h2>

        <dl class="project-meta">
          <dd>${data.meta.notes}</dd>
        </dl>

        ${actions}
      </div>
    </article>
    `;
  }

  if (isArchiveList) {
    return `
    <article class="project-card">
      <a
        href="${imageUrl}"
        class="project-card-thumb work-lightbox-trigger"
        data-lightbox
        aria-label="Expand ${data.heading.title} project image"
      >
        <img
          src="${imageUrl}"
          alt="${data.heading.title} project thumbnail"
          class="project-card-image"
        />
      </a>

      <div class="project-card-body">
        <h2 class="section-heading">
          <span class="heading-main">${data.heading.main}</span>
          <span class="heading-accent">${data.heading.accent}</span>
        </h2>

        <dl class="project-meta">
          <dt>Client</dt>
          <dd>${data.meta.client}</dd>
        </dl>

        <p>${data.meta.notes}</p>

        <div class="project-card-actions">
          <a href="${projectUrl}" class="primary-btn small">
            ${buttonLabel}
          </a>
        </div>
      </div>
    </article>
    `;
  }

  return `
  <article class="project-card">
    <a 
      href="#" 
      class="project-card-thumb"
      data-lightbox-src="${data.meta.imageUrl}"
    >
      <img 
        src="${imageUrl}"
        alt="${data.title}" 
        class="project-card-image"
      />
    </a>

    <div class="project-card-body">

      <h2 class="section-heading">
        <span class="heading-main">${data.heading.main}</span>
        <span class="heading-accent">${data.heading.accent}</span>
      </h2>

      <dl class="project-meta">
        <dt>Impact</dt>
        <dd>${data.meta.impact}</dd>
      </dl>

    </div>

    ${
      data.hasCaseStudy
        ? `
        <div class="project-card-actions">
          <a href="${caseStudyUrl}" class="primary-btn small">
            View Case Study
          </a>
        </div>
        `
        : ""
    }

  </article>
  `;
}


export function renderWorkFeature(data, index, modules = {}) {
  if (data.id === "designing-with-ai" && modules.designingAiHero) {
    return modules.designingAiHero;
  }

  const isRight =
    data.layout === "right" ||
    (data.layout !== "left" && index % 2 !== 0);

  const isMotionStudio = data.id === "motion-studio";

  let featureClass = "";

  if (isMotionStudio) {
    featureClass = "feature--motion-studio";
  }

  const featuredMedia =
    isMotionStudio
      ? '<div data-hero-slot="motion-studio-hero"></div>'
      : `<img src="${data.meta.featuredUrl}" alt="${data.heading.title}" />`;

  if (data.id === "florida-blue-payments-experience") {
    featureClass = "feature--payments";
  }

  if (data.id === "florida-blue-data-sharing") {
    featureClass = "feature--privacy";
  }

  const mediaTreatmentClass = data.id === "florida-blue-payments-experience"
    ? " image-treatment--soft-shadow"
    : "";

  return `
    <article class="work-feature ${isRight ? 'right-mode' : ''} ${featureClass}">

      <div class="work-feature__copy">
        <h2 class="section-heading">
          <span class="heading-main">${data.heading.main}</span>
          <span class="heading-accent">${data.heading.accent}</span>
        </h2>

        <p class="work-feature__impact">
          ${data.meta.impact}
        </p>

        
        ${data.hasCaseStudy || data.projectUrl
          ? `
            <div class="work-feature__actions">
              ${data.hasCaseStudy && data.htmlInclude
                ? `
                  <a href="${data.htmlInclude}" class="primary-btn small">
                    View Case Study
                  </a>
                `
                : ""
              }

              ${data.projectUrl
                ? `
                  <a href="${data.projectUrl}" class="text-link">
                    View Project <span class="icon rotate-90" data-icon="arrow" aria-hidden="true"> </span>
                  </a>
                `
                : ""
              }
            </div>
          `
          : ""
        }


      </div>

      <div class="work-feature__media${mediaTreatmentClass}">
        ${featuredMedia}
      </div>

    </article>
  `;
}
