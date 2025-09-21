// Data Project
const projects = [
  {
    title: "To Do List",
    features:
      "Add New Task, Saved in LocalStorage, Mark Task as Completed, Dark Mode Toggle, Undo Button, Delete All, Delete Individual Task, Filter & Sorting Options",
    languages: "HTML, CSS, JavaScript",
    link: "https://ruuudolfstudio.github.io/To-Do-List/",
    image: "thumbnail/image.png", // thumbnail
  },
  {
    title: "Toko Kopi",
    features: "Cart, Link to Whatsapp",
    languages: "HTML, CSS, JS",
    link: "https://ruuudolfstudio.github.io/Toko-Kopi/",
    image: "thumbnail/image1.png", // thumbnail
  },
  {
    title: "Song Linktree",
    features: "Direct to Link",
    languages: "HTML, CSS",
    link: "https://ruuudolfstudio.github.io/song-linktree/",
    image: "thumbnail/image2.png", // thumbnail
  },
  {
    title: "Quote Generator",
    features: "Copy link, Auto generate",
    languages: "HTML, CSS",
    link: "https://ruuudolfstudio.github.io/quote-generator/",
    image: "thumbnail/image3.png", // thumbnail
  },
  {
    title: "Landing Page Top Up game",
    features: "Direct to Link",
    languages: "HTML, CSS",
    link: "https://ruuudolfstudio.github.io/m-shop/",
    image: "thumbnail/image4.png", // thumbnail
  },
  {
    title: "Landing Page Buku",
    features: "Direct to Link",
    languages: "HTML, CSS, JS",
    link: "https://ruuudolfstudio.github.io/the-psycology-of-money/",
    image: "thumbnail/image5.png", // thumbnail
  },
];

// Data Certificate
const certificates = [
  {
    title: "Certificate 1",
    date: "12 Jan 2024",
    link: "https://drive.google.com/",
    image: "images/cert1.png", // thumbnail
  },
  {
    title: "Certificate 2",
    date: "25 Mar 2024",
    link: "https://drive.google.com/",
    image: "images/cert2.png", // thumbnail
  },
];

let currentMode = "project"; // default mode

// Render buttons sesuai mode
function renderButtons() {
  const container = document.getElementById("buttonsContainer");
  container.innerHTML = "";

  const data = currentMode === "project" ? projects : certificates;

  data.forEach((item, i) => {
    const btn = document.createElement("button");
    btn.classList.add("thumbnail-btn");
    btn.onclick = () => showPopup(currentMode, i);

    btn.innerHTML = `
      <img src="${item.image}" alt="${item.title}" />
      <span>${item.title}</span>
    `;

    container.appendChild(btn);
  });
}

// Show popup
function showPopup(type, index) {
  const modal = document.getElementById("modal");
  const content = document.getElementById("modalContent");

  let html = '<span class="close" onclick="closePopup()">&times;</span>';

  if (type === "project") {
    const p = projects[index];

    // split fitur jadi array
    const featuresList = p.features
      .split(",")
      .map((f) => `<li>${f.trim()}</li>`) // trim biar rapi
      .join("");

    html += `<h2>${p.title}</h2>
           <p><b>Features:</b></p>
           <ul>${featuresList}</ul>
           <p><b>Languages:</b> ${p.languages}</p>
           <a href="${p.link}" target="_blank" class="btn">Visit</a>`;
  } else {
    const c = certificates[index];
    html += `<h2>${c.title}</h2>
             <p><b>Date:</b> ${c.date}</p>
             <a href="${c.link}" target="_blank">View Certificate</a>`;
  }

  content.innerHTML = html;
  modal.style.display = "flex";
}

// Close popup
function closePopup() {
  document.getElementById("modal").style.display = "none";
}

// Switch event
document.getElementById("modeSwitch").addEventListener("change", function () {
  currentMode = this.checked ? "certificate" : "project";
  renderButtons();
});

// Initial load
renderButtons();
