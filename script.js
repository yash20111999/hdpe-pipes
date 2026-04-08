const placeholderPalettes = [
  ["#3a4b93", "#e2ab57", "#fff4d8"],
  ["#22356c", "#da874d", "#fff1e6"],
  ["#354f52", "#ddb892", "#f7efe5"],
  ["#5c3d2e", "#f2cc8f", "#fff7eb"],
  ["#004e64", "#f4a261", "#f9f6f1"],
];

const fallbackContent = JSON.parse(String.raw`{
  "navbar": {
    "logo": "Mangalam HDPE Pipes",
    "tagline": "Industrial-grade HDPE pipe systems",
    "links": [
      {
        "label": "About Us",
        "href": "#",
        "hasCaret": false
      },
      {
        "label": "Products",
        "href": "#",
        "hasCaret": true
      },
      {
        "label": "Resources",
        "href": "#",
        "hasCaret": false
      }
    ],
    "cta": "Contact Us"
  },
  "hero": {
    "breadcrumb": [
      "Products",
      "Two For One Twister"
    ],
    "badges": [
      "BIS Certified",
      "ISO Certified",
      "CE Certified"
    ],
    "title": "Premium HDPE Pipes & Coils for Modern Infrastructure",
    "description": "High-integrity HDPE pipe systems designed for textile, utility, water, and process networks where reliability, clean joins, and long service life are non-negotiable.",
    "features": [
      "Leak-proof fusion joints",
      "Chemical resistance",
      "50+ year service life",
      "Flexible installation",
      "Low maintenance operation"
    ],
    "price": {
      "label": "Price Range",
      "value": "₹4,80,000 - ₹7,90,000",
      "meta": [
        "Shipping: 6-12 days",
        "Returns: If returned within 7 days",
        "Certifications: ISO Certified, BIS Certified"
      ]
    },
    "buttons": [
      {
        "label": "Get Custom Quote",
        "type": "primary"
      },
      {
        "label": "View Technical Specs",
        "type": "secondary"
      }
    ],
    "images": [
      {
        "label": "Main product view",
        "src": "assets/images/main.jpg"
      },
      {
        "label": "Engineer review",
        "src": "assets/images/engineer.jpg"
      },
      {
        "label": "Laboratory inspection",
        "src": "assets/images/lab.jpg"
      }
    ],
    "trusted_copy": "Trusted by hundreds of companies globally"
  },
  "logos": [
    "Euroflex",
    "Hydromax",
    "Texflow",
    "UrbanGrid",
    "AquaSpan"
  ],
  "specifications": {
    "title": "Technical Specifications at a Glance",
    "description": "Comprehensive performance data demonstrating our commitment to quality and engineering excellence.",
    "cta": "Download Full Technical Datasheet",
    "items": [
      {
        "label": "Pipe Diameter Range",
        "value": "20mm to 1600mm (3/4\" to 63\")"
      },
      {
        "label": "Pressure Ratings",
        "value": "PN 2.5, PN 4, PN 6, PN 8, PN 10, PN 12.5, PN 16"
      },
      {
        "label": "Standard Dimension Ratio",
        "value": "SDR 33, SDR 26, SDR 21, SDR 17, SDR 13.6, SDR 11"
      },
      {
        "label": "Operating Temperature",
        "value": "-40C to +80C (-40F to +176F)"
      },
      {
        "label": "Service Life",
        "value": "50+ Years (at 20 degrees C, PN 10)"
      },
      {
        "label": "Material Density",
        "value": "0.95 - 0.96 g/cm3"
      },
      {
        "label": "Certification Standards",
        "value": "IS 5984, ISO 4427, ASTM D3035"
      },
      {
        "label": "Joint Type",
        "value": "Butt Fusion, Electrofusion, Mechanical"
      },
      {
        "label": "Coil Lengths",
        "value": "Up to 500m (smaller diameters)"
      },
      {
        "label": "Country of Origin",
        "value": "India"
      }
    ]
  },
  "features": {
    "title": "Built to Last. Engineered to Perform.",
    "description": "From bulk bags to technical threads, Mangalam delivers precision solutions for every stage of your packaging process.",
    "items": [
      {
        "title": "Superior Chemical Resistance",
        "description": "HDPE pipes resist a wide range of chemicals, acids, and alkalis, helping preserve water quality and long-term line integrity."
      },
      {
        "title": "Exceptional Flexibility & Durability",
        "description": "The system handles bends, vibration, and shifting site conditions without sacrificing structural reliability."
      },
      {
        "title": "Leak-Proof Fusion Welding",
        "description": "Fusion-ready joints create continuous, leak-resistant connections that reduce maintenance risk in critical infrastructure."
      },
      {
        "title": "Cost-Effective Long-Term Solution",
        "description": "Low maintenance requirements and long service life make HDPE a more economical choice over the full lifecycle."
      },
      {
        "title": "Environmentally Sustainable",
        "description": "The product supports efficient transport, reduced leakage losses, and a more durable network with fewer replacements."
      },
      {
        "title": "Certified Quality Assurance",
        "description": "Every production batch is aligned to recognized standards so teams can specify with confidence."
      }
    ],
    "cta": "Request a Quote"
  },
  "faq": {
    "title": "Frequently Asked Questions",
    "items": [
      {
        "question": "What are HDPE pipes used for?",
        "answer": "HDPE pipes are widely used in water supply, irrigation, drainage, and industrial applications."
      },
      {
        "question": "Are HDPE pipes durable?",
        "answer": "Yes, they are highly durable, corrosion-resistant, and have a long service life."
      },
      {
        "question": "Can HDPE pipes handle high pressure?",
        "answer": "Yes, depending on the rating, they can handle varying pressure levels."
      },
      {
        "question": "Are they suitable for underground use?",
        "answer": "Yes, HDPE pipes are ideal for underground installations due to flexibility and strength."
      }
    ],
    "cta": {
      "text": "Want us to mail the entire catalogue?",
      "button": "Download Catalogue"
    }
  },
  "applications": {
    "title": "Versatile Applications Across Industries",
    "items": [
      {
        "title": "Construction",
        "description": "Used in modern infrastructure and drainage systems",
        "image": {
          "label": "Construction application",
          "src": "assets/images/main.jpg"
        }
      },
      {
        "title": "Agriculture",
        "description": "Efficient irrigation and water distribution",
        "image": {
          "label": "Engineer inspection",
          "src": "assets/images/engineer.jpg"
        }
      },
      {
        "title": "Industrial",
        "description": "Reliable piping for industrial applications",
        "image": {
          "label": "Lab testing",
          "src": "assets/images/lab.jpg"
        }
      },
      {
        "title": "Municipal",
        "description": "Urban water supply and sewage systems",
        "image": {
          "label": "Municipal infrastructure",
          "src": "assets/images/main.jpg"
        }
      }
    ]
  },
  "process": {
    "title": "Advanced HDPE Pipe Manufacturing Process",
    "tabs": [
      {
        "label": "Raw Materials",
        "content": "High-quality polyethylene is selected and prepared for processing.",
        "image": {
          "label": "Raw materials",
          "src": "assets/images/main.jpg"
        }
      },
      {
        "label": "Extrusion",
        "content": "Material is melted and shaped into pipe form using advanced machinery.",
        "image": {
          "label": "Extrusion process",
          "src": "assets/images/engineer.jpg"
        }
      },
      {
        "label": "Cooling",
        "content": "Pipes are cooled gradually to maintain structural integrity.",
        "image": {
          "label": "Cooling and quality lab",
          "src": "assets/images/lab.jpg"
        }
      },
      {
        "label": "Quality Check",
        "content": "Each pipe undergoes rigorous quality inspection.",
        "image": {
          "label": "Quality inspection",
          "src": "assets/images/engineer.jpg"
        }
      }
    ],
    "highlight": {
      "title": "High-Grade Raw Material Selection",
      "description": "We ensure only premium raw materials are used for maximum durability and performance.",
      "image": {
        "label": "Manufacturing highlight",
        "src": "assets/images/main.jpg"
      }
    }
  },
  "testimonials": {
    "title": "Trusted Performance. Proven Results.",
    "items": [
      {
        "name": "Amit Sharma",
        "review": "Excellent product quality and reliable performance across projects."
      },
      {
        "name": "Rohit Verma",
        "review": "Highly durable and easy to install. Great support team."
      },
      {
        "name": "Priya Mehta",
        "review": "Consistent quality and timely delivery. Highly recommended."
      }
    ]
  },
  "portfolio": {
    "title": "Complete Piping Solutions Portfolio",
    "items": [
      {
        "title": "HDPE Fittings & Accessories",
        "image": {
          "label": "HDPE fittings and accessories",
          "src": "assets/images/main.jpg"
        },
        "cta": "Learn More"
      },
      {
        "title": "Professional Installation Services",
        "image": {
          "label": "Professional installation services",
          "src": "assets/images/engineer.jpg"
        },
        "cta": "Learn More"
      },
      {
        "title": "PE-RT Heating Pipes",
        "image": {
          "label": "PE-RT heating pipes lab view",
          "src": "assets/images/lab.jpg"
        },
        "cta": "Learn More"
      }
    ],
    "bottom_cta": {
      "text": "Need help choosing the right solution?",
      "button": "Talk to Expert"
    }
  },
  "resources": {
    "title": "Resources & Downloads",
    "items": [
      {
        "title": "Product Brochure",
        "type": "PDF",
        "link": "#"
      },
      {
        "title": "Installation Guide",
        "type": "PDF",
        "link": "#"
      },
      {
        "title": "Technical Datasheet",
        "type": "PDF",
        "link": "#"
      }
    ]
  },
  "cta": {
    "title": "Transform Your Textile Manufacturing?",
    "description": "Get a personalized consultation and quote for machinery solutions tailored to your specific production requirements.",
    "support": "For immediate assistance, feel free to give us a direct call at +91-XXX-XXX-XXXX. You can also send us a quick email at info@meerainf.com",
    "form": {
      "title": "Contact Us Today",
      "fields": [
        "Full Name",
        "Company Name",
        "Email Address",
        "Phone"
      ],
      "phone_code": "+91",
      "phone_placeholder": "7003026616",
      "button": "Request Custom Quote"
    }
  },
  "footer": {
    "company": "Mangalam HDPE Pipes",
    "description": "Performance-oriented HDPE pipe systems for industrial, infrastructure, and utility applications.",
    "links": {
      "products": [
        "HDPE Pipes",
        "Fittings",
        "Accessories"
      ],
      "company": [
        "About Us",
        "Careers",
        "Contact"
      ],
      "support": [
        "Help Center",
        "Privacy Policy",
        "Terms"
      ]
    },
    "contact": {
      "email": "info@mangalamhdpe.com",
      "phone": "+91-9876543210",
      "address": "Ahmedabad, Gujarat, India"
    }
  }
}`);

async function getContent() {
  try {
    const response = await fetch("./data/content.json");

    if (!response.ok) {
      throw new Error(`Failed to load content: ${response.status}`);
    }

    return response.json();
  } catch (error) {
    if (window.location.protocol === "file:") {
      return fallbackContent;
    }

    throw error;
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function placeholderImage(label, index = 0, subtitle = "HDPE Systems") {
  const [dark, accent, light] =
    placeholderPalettes[index % placeholderPalettes.length];
  const safeLabel = escapeHtml(label);
  const safeSubtitle = escapeHtml(subtitle);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="${safeLabel}">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${dark}" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#bg)" rx="46" />
      <rect x="70" y="70" width="1060" height="760" rx="32" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.18)" />
      <circle cx="220" cy="220" r="150" fill="${light}" opacity="0.28" />
      <path d="M150 650 C280 520 440 700 580 560 S860 430 1040 610" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="34" stroke-linecap="round" />
      <path d="M180 720 C360 610 500 800 654 650 S900 560 1046 690" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="18" stroke-linecap="round" />
      <rect x="160" y="194" width="214" height="154" rx="24" fill="rgba(255,255,255,0.82)" />
      <rect x="186" y="220" width="102" height="22" rx="11" fill="${accent}" opacity="0.85" />
      <rect x="186" y="260" width="146" height="16" rx="8" fill="rgba(17,19,24,0.16)" />
      <rect x="186" y="290" width="116" height="16" rx="8" fill="rgba(17,19,24,0.1)" />
      <text x="150" y="786" fill="#ffffff" font-size="72" font-family="Manrope, Arial, sans-serif" font-weight="800">${safeLabel}</text>
      <text x="150" y="840" fill="rgba(255,255,255,0.78)" font-size="30" font-family="Manrope, Arial, sans-serif" font-weight="600">${safeSubtitle}</text>
    </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getImageMeta(image, index, subtitle = "HDPE Systems") {
  const imageValue = typeof image === "object" && image !== null ? image : null;
  const label =
    imageValue?.label || imageValue?.alt || imageValue?.title || String(image);
  const source = imageValue?.src || String(image);
  const hasExplicitSource =
    /^(data:|https?:|assets\/|\.\/|\.\.\/|\/)/.test(source) ||
    /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(source);

  return {
    label,
    src: hasExplicitSource ? source : placeholderImage(label, index, subtitle),
    thumbAlt: `${label} thumbnail`,
  };
}

function getBadgeIconSrc(badge) {
  const normalizedBadge = String(badge).toLowerCase();

  if (normalizedBadge.includes("bis")) {
    return "assets/icons/bis.png";
  }

  if (normalizedBadge.includes("iso")) {
    return "assets/icons/iso.png";
  }

  if (normalizedBadge.includes("ce")) {
    return "assets/icons/ce.png";
  }

  return "";
}

function renderNav(navbar, variantClass) {
  return `
    <div class="site-nav ${variantClass}">
      <div class="container">
        <div class="site-nav-inner">
          <a class="brand" href="#app" aria-label="${escapeHtml(navbar.logo)} home">
            <img src="assets/images/logo.png" alt="${escapeHtml(navbar.logo)}" />
            <div class="brand-text">
              <strong>${escapeHtml(navbar.logo)}</strong>
              <span>${escapeHtml(navbar.tagline)}</span>
            </div>
          </a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Toggle navigation">☰</button>
          
          <div class="nav-actions">
            <nav class="nav-links" aria-label="Primary navigation">
              ${navbar.links
                .map(
                  (link, index) =>
                    `<a class="nav-link ${index === 0 ? "is-active" : ""}" href="${escapeHtml(link.href)}"><span>${escapeHtml(link.label)}</span>${link.hasCaret ? '<img style="height:20px" src="assets/images/caret.png" alt="Caret" />' : ""}</a>`,
                )
                .join("")}
            </nav>
            <a class="button" href="#contact">${escapeHtml(navbar.cta)}</a>
          </div>
        </div>
      </div>
    </div>`;
}

function renderHeader(navbar) {
  const header = document.getElementById("site-header");
  header.innerHTML = `
    ${renderNav(navbar, "site-nav--sticky")}
    ${renderNav(navbar, "site-nav--primary")}`;
}

function renderHero(hero, logos) {
  const initialImage = getImageMeta(hero.images[0], 0, "Product gallery");

  return `
    <section class="hero-section">
      <div class="container">
        <div class="breadcrumb">
          <span>${escapeHtml(hero.breadcrumb[0])}</span>
          <span>›</span>
          <span>${escapeHtml(hero.breadcrumb[1])}</span>
        </div>
        <div class="hero-shell">
          <div class="hero-gallery">
            <div class="gallery-stage">
              <button class="gallery-nav prev" type="button" aria-label="Previous image">←</button>
              <div class="gallery-frame">
                <img class="gallery-image" src="${escapeHtml(initialImage.src)}" alt="${escapeHtml(initialImage.label)}" />
              </div>
              <button class="gallery-nav next" type="button" aria-label="Next image">→</button>
              <div class="zoom-controls" aria-label="Zoom controls">
                <button class="zoom-btn" type="button" data-zoom="out" aria-label="Zoom out">−</button>
                <span class="zoom-level">100%</span>
                <button class="zoom-btn" type="button" data-zoom="in" aria-label="Zoom in">+</button>
              </div>
            </div>
            <div class="gallery-thumbs">
              ${hero.images
                .map((image, index) => {
                  const imageMeta = getImageMeta(image, index, "Gallery view");

                  return `
                    <button class="gallery-thumb ${index === 0 ? "is-active" : ""}" type="button" data-slide="${index}" aria-label="Show ${escapeHtml(imageMeta.label)}">
                      <img src="${escapeHtml(imageMeta.src)}" alt="${escapeHtml(imageMeta.thumbAlt)}" />
                    </button>`;
                })
                .join("")}
            </div>
          </div>
          <div class="hero-content">
            <div class="badges">
              ${hero.badges
                .map((badge) => {
                  const iconSrc = getBadgeIconSrc(badge);

                  return `<span class="badge">${iconSrc ? `<img class="badge-mark" src="${iconSrc}" alt="" aria-hidden="true" />` : ""}${escapeHtml(badge)}</span>`;
                })
                .join("")}
            </div>
            <h1 class="hero-title">${escapeHtml(hero.title)}</h1>
            <ul class="hero-features">
              ${hero.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}
            </ul>
            <div class="price-card">
              <div class="price-label">${escapeHtml(hero.price.label)}</div>
              <div class="price-value">${escapeHtml(hero.price.value)}</div>
              <div class="price-meta">
                ${hero.price.meta.map((item) => `<span class="price-chip">${escapeHtml(item)}</span>`).join("")}
              </div>
            </div>
            <div class="hero-actions">
              ${hero.buttons
                .map(
                  (button) =>
                    `<a class="${button.type === "primary" ? "button" : "button-secondary"}" href="${button.type === "secondary" ? "#specifications" : "#"}">${escapeHtml(button.label)}</a>`,
                )
                .join("")}
            </div>
          </div>
        </div>
        <p class="trusted-copy">${escapeHtml(hero.trusted_copy)}</p>
          <div class="logo-row">
            ${logos
              .map(
                (logo) =>
                  `<div class="logo-card">${escapeHtml(logo)}<span>verified partner</span></div>`,
              )
              .join("")}
          </div>
      </div>
    </section>`;
}

function renderSpecifications(specifications) {
  return `
    <section class="specifications-section" id="specifications">
      <div class="container">
        <div class="specifications-shell">
          <div class="specifications-header">
            <div>
              <h2 class="section-title">${escapeHtml(specifications.title)}</h2>
              <p class="section-copy">${escapeHtml(specifications.description)}</p>
            </div>
          </div>
          <div class="specifications-table" role="table" aria-label="Technical specifications">
            <div class="specifications-table-head" role="rowgroup">
              <div class="specifications-row specifications-row--head" role="row">
                <span role="columnheader">Parameter</span>
                <span role="columnheader">Specification</span>
              </div>
            </div>
            <div class="specifications-table-body" role="rowgroup">
            ${specifications.items
              .map(
                (item) => `
                  <div class="specifications-row" role="row">
                    <span class="specifications-key" role="cell">${escapeHtml(item.label)}</span>
                    <span class="specifications-value" role="cell">${escapeHtml(item.value)}</span>
                  </div>`,
              )
              .join("")}
            </div>
          </div>
          <div class="specifications-actions">
            <a class="specifications-download" href="#">${escapeHtml(specifications.cta)}</a>
          </div>
        </div>
      </div>
    </section>`;
}

function renderFeatures(features) {
  return `
    <section class="features-section" id="features">
      <div class="container">
        <div class="features-shell">
          <div class="features-header">
            <h2 class="features-title">${escapeHtml(features.title)}</h2>
            <p class="features-copy">${escapeHtml(features.description)}</p>
          </div>
          <div class="features-grid">
            ${features.items
              .map(
                (item, index) => `
                  <article class="feature-card-v2">
                    <span class="feature-icon feature-icon-${index % 3}"></span>
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.description)}</p>
                  </article>`,
              )
              .join("")}
          </div>
          <div class="features-actions">
            <a class="button" href="#contact">${escapeHtml(features.cta)}</a>
          </div>
        </div>
      </div>
    </section>`;
}

function renderFaq(faq) {
  return `
    <section class="faq-section" id="faq">
      <div class="container">
        <div class="faq-shell">
          <div class="faq-header">
            <h2 class="faq-title">${escapeHtml(faq.title)}</h2>
          </div>
          <div class="faq-layout">
            <div class="faq-list">
              ${faq.items
                .map(
                  (item, index) => `
                    <article class="faq-item ${index === 0 ? "is-open" : ""}">
                      <button class="faq-trigger" type="button" aria-expanded="${index === 0 ? "true" : "false"}">
                        <span>${escapeHtml(item.question)}</span>
                        <span class="faq-toggle">${index === 0 ? "−" : "+"}</span>
                      </button>
                      <div class="faq-answer">${escapeHtml(item.answer)}</div>
                    </article>`,
                )
                .join("")}
            </div>
            <aside class="faq-card">
              <p>${escapeHtml(faq.cta.text)}</p>
              <a class="button" href="#resources">${escapeHtml(faq.cta.button)}</a>
            </aside>
          </div>
        </div>
      </div>
    </section>`;
}

function renderApplications(applications) {
  return `
    <section class="applications-section" id="applications">
      <div class="container">
        <div class="section-stack">
          <h2 class="block-title">${escapeHtml(applications.title)}</h2>
          <div class="application-grid">
            ${applications.items
              .map(
                (item, index) => `
                  <article class="application-card">
                    <div class="application-media" style="background-image:url('${escapeHtml(getImageMeta(item.image || item.title, index + 1, "Application").src)}')"></div>
                    <div class="application-copy">
                      <h3>${escapeHtml(item.title)}</h3>
                      <p>${escapeHtml(item.description)}</p>
                    </div>
                  </article>`,
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>`;
}

function renderProcess(process) {
  return `
    <section class="process-section" id="process">
      <div class="container">
        <div class="process-shell">
          <div class="section-stack">
            <h2 class="block-title">${escapeHtml(process.title)}</h2>
          </div>
          <div class="process-layout">
            <div class="process-tabs">
              ${process.tabs
                .map(
                  (tab, index) => `
                    <button class="process-tab ${index === 0 ? "is-active" : ""}" type="button" data-process-index="${index}">${escapeHtml(tab.label)}</button>`,
                )
                .join("")}
            </div>
            <article class="process-panel">
              <div class="process-media" style="background-image:url('${escapeHtml(getImageMeta(process.highlight.image || process.highlight.title, 2, "Manufacturing").src)}')"></div>
              <div class="process-copy">
                <h3 class="process-panel-title">${escapeHtml(process.highlight.title)}</h3>
                <p class="process-panel-description">${escapeHtml(process.tabs[0].content)}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>`;
}

function renderTestimonials(testimonials) {
  return `
    <section class="testimonials-section" id="testimonials">
      <div class="container">
        <div class="section-stack">
          <h2 class="block-title">${escapeHtml(testimonials.title)}</h2>
          <div class="testimonial-grid">
            ${testimonials.items
              .map(
                (item) => `
                  <article class="testimonial-card">
                    <p class="testimonial-quote">“${escapeHtml(item.review)}”</p>
                    <h3>${escapeHtml(item.name)}</h3>
                  </article>`,
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>`;
}

function renderPortfolio(portfolio) {
  return `
    <section class="portfolio-section" id="portfolio">
      <div class="container">
        <div class="section-stack">
          <h2 class="block-title">${escapeHtml(portfolio.title)}</h2>
          <div class="portfolio-grid">
            ${portfolio.items
              .map(
                (item, index) => `
                  <article class="portfolio-card">
                    <div class="portfolio-media" style="background-image:url('${escapeHtml(getImageMeta(item.image || item.title, index + 3, "Portfolio").src)}')"></div>
                    <div class="portfolio-copy">
                      <h3>${escapeHtml(item.title)}</h3>
                      <a class="text-link" href="#contact">${escapeHtml(item.cta)} →</a>
                    </div>
                  </article>`,
              )
              .join("")}
          </div>
          <div class="portfolio-cta">
            <p>${escapeHtml(portfolio.bottom_cta.text)}</p>
            <a class="button" href="#contact">${escapeHtml(portfolio.bottom_cta.button)}</a>
          </div>
        </div>
      </div>
    </section>`;
}

function renderResources(resources) {
  return `
    <section class="resources-section" id="resources">
      <div class="container">
        <div class="section-stack">
          <h2 class="block-title">${escapeHtml(resources.title)}</h2>
          <div class="resource-grid">
            ${resources.items
              .map(
                (item) => `
                  <article class="resource-card">
                    <span class="resource-type">${escapeHtml(item.type)}</span>
                    <h3>${escapeHtml(item.title)}</h3>
                    <a class="text-link" href="${escapeHtml(item.link)}">Open resource →</a>
                  </article>`,
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>`;
}

function renderCta(cta) {
  return `
    <section class="contact-section" id="contact">
      <div class="container">
        <div class="contact-shell">
          <div class="contact-copy">
            <h2 class="contact-title">${escapeHtml(cta.title)}</h2>
            <p>${escapeHtml(cta.description)}</p>
            <div class="contact-divider"></div>
            <p class="contact-support">${escapeHtml(cta.support)}</p>
          </div>
          <div class="contact-form-card">
            <h3 class="contact-form-title">${escapeHtml(cta.form.title)}</h3>
            <form class="contact-form">
              <div class="contact-stack">
                <input type="text" name="name" placeholder="${escapeHtml(cta.form.fields[0])}" />
                <input type="text" name="company" placeholder="${escapeHtml(cta.form.fields[1])}" />
                <input type="email" name="email" placeholder="${escapeHtml(cta.form.fields[2])}" />
                <div class="contact-phone-row">
                  <div class="contact-phone-code">${escapeHtml(cta.form.phone_code)} <span>⌄</span></div>
                  <input type="tel" name="phone" placeholder="${escapeHtml(cta.form.phone_placeholder)}" />
                </div>
              </div>
              <button class="contact-submit" type="submit">${escapeHtml(cta.form.button)}</button>
            </form>
          </div>
        </div>
      </div>
    </section>`;
}

function renderFooter(footer) {
  const footerRoot = document.getElementById("site-footer");
  footerRoot.innerHTML = `
    <div class="container">
      <div class="footer-shell">
        <div class="footer-top">
          <div class="footer-brand">
            <img src="assets/images/logo.png" alt="${escapeHtml(footer.company)}" />
            <p class="footer-brand-copy">${escapeHtml(footer.description)}</p>
          </div>
          <div class="footer-grid">
            <div class="footer-column">
              <h3>Products</h3>
              ${footer.links.products.map((item) => `<a href="#portfolio">${escapeHtml(item)}</a>`).join("")}
            </div>
            <div class="footer-column">
              <h3>Company</h3>
              ${footer.links.company.map((item) => `<a href="#features">${escapeHtml(item)}</a>`).join("")}
            </div>
            <div class="footer-column">
              <h3>Support</h3>
              ${footer.links.support.map((item) => `<a href="#resources">${escapeHtml(item)}</a>`).join("")}
            </div>
            <div class="footer-column">
              <h3>Contact</h3>
              <p>${escapeHtml(footer.contact.email)}</p>
              <p>${escapeHtml(footer.contact.phone)}</p>
              <p>${escapeHtml(footer.contact.address)}</p>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 ${escapeHtml(footer.company)}. All rights reserved.</span>
          <div class="footer-inline-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </div>`;
}

function initFaq() {
  const items = Array.from(document.querySelectorAll(".faq-item"));
  if (!items.length) {
    return;
  }

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const toggle = item.querySelector(".faq-toggle");

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      items.forEach((entry) => {
        entry.classList.remove("is-open");
        entry
          .querySelector(".faq-trigger")
          .setAttribute("aria-expanded", "false");
        entry.querySelector(".faq-toggle").textContent = "+";
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        toggle.textContent = "−";
      }
    });
  });
}

function initProcessTabs(process) {
  const tabs = Array.from(document.querySelectorAll(".process-tab"));
  if (!tabs.length) {
    return;
  }

  const title = document.querySelector(".process-panel-title");
  const description = document.querySelector(".process-panel-description");
  const media = document.querySelector(".process-media");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const index = Number(tab.dataset.processIndex);
      tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
      title.textContent = process.tabs[index].label;
      description.textContent = process.tabs[index].content;
      media.style.backgroundImage = `url('${getImageMeta(process.tabs[index].image || process.tabs[index].label, index + 2, "Manufacturing").src}')`;
    });
  });
}

function initContactForm() {
  const form = document.querySelector(".contact-form");
  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button[type='submit']");
    const original = button.textContent;
    button.textContent = "Request Received";
    button.disabled = true;

    window.setTimeout(() => {
      button.textContent = original;
      button.disabled = false;
      form.reset();
    }, 1500);
  });
}

function initStickyHeader() {
  const header = document.getElementById("site-header");
  const primaryNav = header?.querySelector(".site-nav--primary");
  const stickyNav = header?.querySelector(".site-nav--sticky");
  const hero = document.querySelector(".hero-section");

  if (!header || !primaryNav || !stickyNav || !hero) {
    return;
  }

  const resetNavState = (nav) => {
    const toggle = nav.querySelector(".menu-toggle");
    nav.classList.remove("is-open");

    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }
  };

  const syncHeader = () => {
    const threshold = Math.max(
      0,
      hero.offsetTop + hero.offsetHeight - primaryNav.offsetHeight,
    );
    const showSticky = window.scrollY > threshold;

    header.classList.toggle("is-sticky-visible", showSticky);
    primaryNav.classList.toggle("is-scrolled", window.scrollY > 12);
    stickyNav.classList.toggle("is-scrolled", showSticky);

    if (!showSticky) {
      resetNavState(stickyNav);
    }
  };

  header.querySelectorAll(".site-nav").forEach((nav) => {
    const toggle = nav.querySelector(".menu-toggle");

    if (!toggle) {
      return;
    }

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";

      header.querySelectorAll(".site-nav").forEach((otherNav) => {
        if (otherNav !== nav) {
          resetNavState(otherNav);
        }
      });
    });
  });

  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("resize", syncHeader);
  syncHeader();
}

function initCarousel(hero) {
  const frame = document.querySelector(".gallery-frame");
  const image = document.querySelector(".gallery-image");
  const thumbs = Array.from(document.querySelectorAll(".gallery-thumb"));
  const prev = document.querySelector(".gallery-nav.prev");
  const next = document.querySelector(".gallery-nav.next");
  const zoomLabel = document.querySelector(".zoom-level");
  const zoomButtons = Array.from(document.querySelectorAll(".zoom-btn"));

  if (
    !frame ||
    !image ||
    !thumbs.length ||
    !prev ||
    !next ||
    !zoomLabel ||
    !zoomButtons.length
  ) {
    return;
  }

  let activeIndex = 0;
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let pointerId = null;
  let dragOriginX = 0;
  let dragOriginY = 0;
  let dragStartPanX = 0;
  let dragStartPanY = 0;
  let maxPanX = 0;
  let maxPanY = 0;
  let frameHandle = 0;

  const minZoom = 1;
  const maxZoom = 3;
  const zoomStep = 0.05;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const queueRender = () => {
    if (frameHandle) {
      return;
    }

    frameHandle = window.requestAnimationFrame(() => {
      frameHandle = 0;
      clampPan();
      image.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
    });
  };

  const updatePanLimits = () => {
    if (zoom <= 1) {
      maxPanX = 0;
      maxPanY = 0;
      return;
    }

    const bounds = frame.getBoundingClientRect();
    maxPanX = (bounds.width * (zoom - 1)) / 2;
    maxPanY = (bounds.height * (zoom - 1)) / 2;
  };

  const clampPan = () => {
    if (zoom <= 1) {
      panX = 0;
      panY = 0;
      return;
    }

    panX = clamp(panX, -maxPanX, maxPanX);
    panY = clamp(panY, -maxPanY, maxPanY);
  };

  const resetView = () => {
    zoom = 1;
    panX = 0;
    panY = 0;
    frame.classList.remove("is-dragging");
  };

  const syncZoom = () => {
    updatePanLimits();
    zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    frame.classList.toggle("is-zoomed", zoom > 1);

    zoomButtons.forEach((button) => {
      const isZoomIn = button.dataset.zoom === "in";
      button.disabled = isZoomIn ? zoom >= maxZoom : zoom <= minZoom;
    });

    queueRender();
  };

  const syncSlide = () => {
    const imageMeta = getImageMeta(
      hero.images[activeIndex],
      activeIndex,
      "Product gallery",
    );

    image.src = imageMeta.src;
    image.alt = imageMeta.label;
    thumbs.forEach((thumb, index) =>
      thumb.classList.toggle("is-active", index === activeIndex),
    );
    resetView();
    syncZoom();
  };

  prev.addEventListener("click", () => {
    activeIndex = (activeIndex - 1 + hero.images.length) % hero.images.length;
    zoom = 1;
    syncSlide();
  });

  next.addEventListener("click", () => {
    activeIndex = (activeIndex + 1) % hero.images.length;
    zoom = 1;
    syncSlide();
  });

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      activeIndex = Number(thumb.dataset.slide);
      zoom = 1;
      syncSlide();
    });
  });

  zoomButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.zoom === "in") {
        zoom = Math.min(maxZoom, Number((zoom + zoomStep).toFixed(2)));
      } else {
        zoom = Math.max(minZoom, Number((zoom - zoomStep).toFixed(2)));
      }

      syncZoom();
    });
  });

  frame.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();

      const nextZoom = clamp(
        zoom + (event.deltaY < 0 ? zoomStep : -zoomStep),
        minZoom,
        maxZoom,
      );

      if (nextZoom === zoom) {
        return;
      }

      zoom = Number(nextZoom.toFixed(2));
      syncZoom();
    },
    { passive: false },
  );

  frame.addEventListener("dblclick", () => {
    if (zoom > 1) {
      resetView();
    } else {
      zoom = 2;
    }

    syncZoom();
  });

  frame.addEventListener("pointerdown", (event) => {
    if (zoom <= 1) {
      return;
    }

    event.preventDefault();
    pointerId = event.pointerId;
    dragOriginX = event.clientX;
    dragOriginY = event.clientY;
    dragStartPanX = panX;
    dragStartPanY = panY;
    frame.classList.add("is-dragging");
    frame.setPointerCapture(event.pointerId);
  });

  frame.addEventListener("pointermove", (event) => {
    if (pointerId !== event.pointerId) {
      return;
    }

    panX = dragStartPanX + (event.clientX - dragOriginX);
    panY = dragStartPanY + (event.clientY - dragOriginY);
    queueRender();
  });

  const stopDragging = (event) => {
    if (pointerId === null || (event && event.pointerId !== pointerId)) {
      return;
    }

    if (frame.hasPointerCapture(pointerId)) {
      frame.releasePointerCapture(pointerId);
    }

    pointerId = null;
    frame.classList.remove("is-dragging");
  };

  frame.addEventListener("pointerup", stopDragging);
  frame.addEventListener("pointercancel", stopDragging);
  frame.addEventListener("pointerleave", stopDragging);

  window.addEventListener("resize", syncZoom);

  syncSlide();
}

async function init() {
  try {
    const content = await getContent();
    renderHeader(content.navbar);
    document.getElementById("app").innerHTML = [
      renderHero(content.hero, content.logos),
      renderSpecifications(content.specifications),
      renderFeatures(content.features),
      renderFaq(content.faq),
      renderApplications(content.applications),
      renderProcess(content.process),
      renderTestimonials(content.testimonials),
      renderPortfolio(content.portfolio),
      renderResources(content.resources),
      renderCta(content.cta),
    ].join("");
    renderFooter(content.footer);
    initStickyHeader();
    initCarousel(content.hero);
    initFaq();
    initProcessTabs(content.process);
    initContactForm();
  } catch (error) {
    document.getElementById("app").innerHTML =
      `<div class="container"><p>${escapeHtml(error.message)}</p></div>`;
  }
}

init();
