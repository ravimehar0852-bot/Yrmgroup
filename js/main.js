const PHONE = "917737676736";
const PHONE_SHOW = "+91 77376 76736";

const ADDRESS = "Ring Road, Near Hotel Azira, Vatika Road, Jaipur";

const PROJECTS = [
  {
    name: "Karni Vihar",
    loc: "Ram Singhpura Road, Vatika, Jaipur",
    type: "Township",
    tags: ["Near JDA approved colony", "100 feet road", "Fresh patta", "No brokerage"],
    rate: 19500,
    pre: 19000,
    status: "Pre-launch",
    image: "https://images.unsplash.com/photo-1600588512225-6b6c6b2c1c1c?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Radha Govind City",
    loc: "Jaipur",
    type: "Township",
    tags: ["JDA approved", "RERA", "30+ amenities"],
    status: "Open",
    image: "https://images.unsplash.com/photo-1600608887938-6e6f7f8e9e4a?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Dev Aangan",
    loc: "Chandlai Road, Near Azira Hotel, Jaipur",
    type: "Plots",
    tags: ["Prime location", "Easy instalments"],
    status: "Open",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Shyam Nagar Colony",
    loc: "Ring Road, Vatika, Jaipur",
    type: "Plots",
    tags: ["Ring Road access", "Ready for site visit"],
    status: "Open",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=80"
  }
];

const wa = text =>
  "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text);

const page = location.pathname.split("/").pop() || "index.html";

const links = [
  ["index.html", "Home"],
  ["projects.html", "Projects"],
  ["calculator.html", "Calculator"],
  ["about.html", "About"],
  ["contact.html", "Contact"]
];

/* HEADER */

document.body.insertAdjacentHTML(
  "afterbegin",
  `
  <header>
    <div class="wrap bar">
      <a class="logo" href="index.html">
        YMR Group
        <small>YUGMITANSH REALTY</small>
      </a>

      <button class="burger" aria-label="Menu" aria-expanded="false">
        &#9776;
      </button>

      <nav>
        ${links.map(link => `
          <a href="${link[0]}" class="${page === link[0] ? "on" : ""}">
            ${link[1]}
          </a>
        `).join("")}
      </nav>
    </div>
  </header>
  `
);

/* FOOTER */

document.body.insertAdjacentHTML(
  "beforeend",
  `
  <footer>
    <div class="wrap">

      <div>
        <h3>YMR Group</h3>
        <p>
          Building trust, creating value, delivering future.
          Property and plot opportunities in Jaipur.
        </p>
      </div>

      <div>
        <h3>Pages</h3>
        ${links.map(link => `
          <a href="${link[0]}">${link[1]}</a>
        `).join("")}
      </div>

      <div>
        <h3>Visit us</h3>
        <p>${ADDRESS}</p>

        <a href="tel:+${PHONE}">
          ${PHONE_SHOW}
        </a>

        <a href="https://instagram.com/ymr.group_"
           target="_blank"
           rel="noopener">
          Instagram @ymr.group_
        </a>
      </div>

    </div>

    <p class="copy">
      &copy; ${new Date().getFullYear()}
      YMR Group. All rights reserved.
    </p>
  </footer>

  <a class="float"
     href="${wa("Hello YMR Group, I want to know about your plots.")}"
     target="_blank"
     rel="noopener">
     WhatsApp
  </a>
  `
);

/* MOBILE MENU */

const burger = document.querySelector(".burger");
const nav = document.querySelector("nav");

if (burger && nav) {
  burger.onclick = () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  };
}

/* MONEY FORMAT */

const money = number =>
  "₹" + Math.round(number).toLocaleString("en-IN");

/* PROJECT CARDS */

function card(project) {
  return `
    <article class="card">

      <div
        class="card-image"
        style="background-image:url('${project.image}')"
        role="img"
        aria-label="Property view for ${project.name}">
      </div>

      <div class="card-body">

        <span class="loc">
          ${project.loc}
        </span>

        <h3>${project.name}</h3>

        <div class="badges">
          <b>${project.status}</b>

          ${project.tags.map(tag => `
            <b>${tag}</b>
          `).join("")}
        </div>

        <div class="price">
          ${
            project.rate
              ? money(project.rate) + " <small>per gaj</small>"
              : "<small>Rate on request</small>"
          }
        </div>

        <a class="btn btn-outline-dark"
           target="_blank"
           rel="noopener"
           href="${wa("Hello, I want details of " + project.name)}">
           Ask on WhatsApp <span>↗</span>
        </a>

      </div>
    </article>
  `;
}

/* HOME PROJECTS */

const home = document.getElementById("featured");

if (home) {
  home.innerHTML = PROJECTS.slice(0, 3)
    .map(card)
    .join("");
}

/* ALL PROJECTS + FILTER */

const projectList = document.getElementById("projects");

if (projectList) {

  const showProjects = filter => {
    projectList.innerHTML = PROJECTS
      .filter(project =>
        filter === "All" || project.type === filter
      )
      .map(card)
      .join("");
  };

  showProjects("All");

  document.querySelectorAll(".chip").forEach(button => {
    button.onclick = () => {

      document.querySelectorAll(".chip")
        .forEach(item => item.classList.remove("on"));

      button.classList.add("on");

      showProjects(button.dataset.f);
    };
  });
}

/* SAMPLE PLOT LAYOUT */

const plan = document.getElementById("plan");

if (plan) {

  const info = document.getElementById("plan-info");

  plan.innerHTML = Array.from(
    { length: 20 },
    (_, index) => {

      const sold = [1, 4, 7, 12, 15, 18].includes(index);

      return `
        <div class="plot ${sold ? "sold" : ""}"
             data-i="${index + 1}"
             data-s="${sold}">
          ${index + 1}
        </div>
      `;
    }
  ).join("");

  plan.onclick = event => {

    const plot = event.target.closest(".plot");

    if (!plot) return;

    if (plot.dataset.s === "true") {
      info.textContent = "Plot " + plot.dataset.i + " is sold.";
      return;
    }

    plan.querySelectorAll(".pick")
      .forEach(item => item.classList.remove("pick"));

    plot.classList.add("pick");

    info.innerHTML = `
      Plot ${plot.dataset.i} is available.
      <a href="${wa("I am interested in plot " + plot.dataset.i + " (sample layout)")}"
         target="_blank"
         rel="noopener">
         <b>Ask about it</b>
      </a>
    `;
  };
}

/* PLOT EMI CALCULATOR */

const calc = document.getElementById("calc");

if (calc) {

  const form = calc.elements;
  const output = document.getElementById("out");

  form.project.innerHTML =
    PROJECTS
      .filter(project => project.rate)
      .map(project => `
        <option value="${project.rate}">
          ${project.name} (${money(project.rate)}/gaj)
        </option>
      `)
      .join("") +
    `<option value="">Other (enter rate)</option>`;

  const runCalculator = () => {

    const rate =
      +form.project.value ||
      +form.rate.value ||
      0;

    const gaj = +form.gaj.value || 0;
    const down = +form.down.value || 0;
    const years = +form.years.value || 0;
    const interest = (+form.roi.value || 0) / 1200;

    form.rate.parentElement.style.display =
      form.project.value ? "none" : "grid";

    const total = rate * gaj;
    const loan = Math.max(total * (1 - down / 100), 0);
    const months = years * 12;

    const emi = months
      ? interest
        ? loan * interest *
          Math.pow(1 + interest, months) /
          (Math.pow(1 + interest, months) - 1)
        : loan / months
      : 0;

    output.innerHTML = `
      <p>
        <span>Total plot cost</span>
        <b>${money(total)}</b>
      </p>

      <p>
        <span>Down payment</span>
        <b>${money(total - loan)}</b>
      </p>

      <p>
        <span>Balance</span>
        <b>${money(loan)}</b>
      </p>

      <p>
        <span>Monthly EMI</span>
        <b>${money(emi)}</b>
      </p>
    `;
  };

  calc.oninput = runCalculator;
  runCalculator();
}

/* CONTACT FORM → WHATSAPP */

const contactForm = document.getElementById("contact-form");

if (contactForm) {

  contactForm.onsubmit = event => {

    event.preventDefault();

    const data = new FormData(contactForm);

    const message = `
Hello YMR Group,

Name: ${data.get("name")}
Phone: ${data.get("phone")}
Interested in: ${data.get("interest")}

${data.get("msg")}
`;

    window.open(
      wa(message),
      "_blank"
    );
  };
}
