const finds = [
  {
    name: "A better food storage set",
    category: "kitchen",
    label: "Kitchen",
    tag: "Less food waste",
    symbol: "01",
    description: "What to look for in reusable containers that make leftovers easier to see, stack, and use.",
    guide: "Start with the portions you store most often and measure the shelf or lunch bag where the containers will live. Compare shape, stackability, lid replacements, and the maker's instructions for freezer, microwave, and dishwasher use. A matching set is not automatically better if several sizes will go unused.",
    candidates: { IN: "Nestasia Groovo glass containers (set of 6)", UK: "Pyrex Cook & Store", US: "Pyrex Simply Store glass containers" },
    links: { IN: "https://amzn.to/3WPswuG", UK: "", US: "" }
  },
  {
    name: "A useful everyday kettle",
    category: "kitchen",
    label: "Kitchen",
    tag: "Daily ritual",
    symbol: "02",
    description: "A simple checklist for choosing a kettle that fits your counter, routine, and cup of tea.",
    guide: "Choose capacity based on how many cups you usually make, then check fill markings, handle comfort, cord storage, cleaning access, and the return policy. Read the manufacturer details for shut-off and care features. Electrical products differ by market: verify the exact local voltage, plug, and warranty before buying.",
    candidates: { IN: "Milton Neo Cool Touch Electric Kettle (1.5 L)", UK: "Russell Hobbs Inspire kettle", US: "Hamilton Beach 1.7 L electric kettle" },
    links: { IN: "https://link.amazon/B0iUA0Gsd", UK: "", US: "" }
  },
  {
    name: "The just-right desk lamp",
    category: "lighting",
    label: "Lighting",
    tag: "Work & unwind",
    symbol: "03",
    description: "A practical guide to warm, comfortable task lighting for a reading nook or work corner.",
    guide: "Measure the desk or side table and decide whether you need a focused beam, adjustable arm, or softer room light. Check whether the bulb is replaceable, what dimming controls are included, and whether the light can be positioned without shining into your eyes. Confirm local voltage, plug type, and bulb compatibility.",
    candidates: { IN: "WEIRD WOLF rechargeable LED desk lamp with pen holder", UK: "IKEA TERTIAL work lamp", US: "IKEA TERTIAL work lamp" },
    links: { IN: "https://link.amazon/B0gnnppj0", UK: "", US: "" }
  },
  {
    name: "A pan worth reaching for",
    category: "kitchen",
    label: "Kitchen",
    tag: "Cook with ease",
    symbol: "04",
    description: "Compare size, materials, care, and cooktop compatibility before choosing a daily pan.",
    guide: "Match the pan diameter to your usual portions and the burners you actually use. Check cooktop compatibility, handle comfort, weight, cleaning instructions, and whether the maker recommends particular utensils. A premium coating or material is not a substitute for care instructions that fit your routine.",
    candidates: { IN: "Prestige Non-Stick Fry Pan (20 cm, gas & induction compatible)", UK: "Tefal Easy Cook & Clean frying pan", US: "Lodge 10.25-inch cast-iron skillet" },
    links: { IN: "https://link.amazon/B0fDUtPeo", UK: "", US: "" }
  },
  {
    name: "A softer start to laundry",
    category: "cleaning",
    label: "Cleaning",
    tag: "Small-space friendly",
    symbol: "05",
    description: "Ideas for choosing a laundry hamper that works with your room and weekly routine.",
    guide: "Measure the space where the hamper will sit and the doorway it needs to pass through. Compare usable capacity, handles, lid style, stability, and how easy the inside is to clean. If damp laundry is common, look for clear care and ventilation details rather than assuming every fabric is suitable.",
    candidates: { IN: "IKEA SLIBB laundry basket", UK: "IKEA SLIBB laundry basket", US: "IKEA SLIBB laundry basket" },
    links: { IN: "", UK: "", US: "" }
  },
  {
    name: "Tools for a tidy drawer",
    category: "kitchen",
    label: "Kitchen",
    tag: "Find it faster",
    symbol: "06",
    description: "What to measure and consider before adding organizers to a busy kitchen drawer.",
    guide: "Measure the drawer's interior width, depth, and usable height, including around any rails or hardware. Decide which tools need a home before choosing fixed or adjustable compartments. Removable pieces are easier to clean, while a non-slip base may help keep an organizer in place.",
    candidates: { IN: "Expandable cutlery drawer organizer (adjustable, black)", UK: "IKEA UPPDATERA drawer organizer", US: "IKEA UPPDATERA drawer organizer" },
    links: { IN: "https://link.amazon/B06fdFFEb", UK: "", US: "" }
  },
  {
    name: "A countertop compost caddy",
    category: "kitchen",
    label: "Kitchen",
    tag: "Less waste",
    symbol: "07",
    description: "Compare capacity, cleaning, and odor-control features for collecting food scraps.",
    guide: "Estimate how quickly your household fills a container and where it will be stored between emptying. Check whether the lid and body are easy to wash, whether any filter needs replacement, and what those replacements cost. Local food-scrap collection rules vary, so confirm what your council or service accepts.",
    candidates: { IN: "Joseph Joseph Compo 4 food waste caddy", UK: "Joseph Joseph Compo 4 food waste caddy", US: "Joseph Joseph Compo 4 food waste caddy" },
    links: { IN: "", UK: "", US: "" }
  },
  {
    name: "A shelf that makes space",
    category: "storage",
    label: "Storage",
    tag: "Use the vertical",
    symbol: "08",
    description: "Measure first, then compare shelf organizers that make cabinets easier to use.",
    guide: "Measure the cabinet opening and the space between shelves before shopping. Compare the organizer's dimensions and stated load limit with the items you plan to store; do not assume all cabinets or shelf materials support the same weight. Follow installation directions and secure tall or pull-out units as instructed.",
    candidates: { IN: "IKEA VARIERA shelf insert", UK: "IKEA VARIERA shelf insert", US: "IKEA VARIERA shelf insert" },
    links: { IN: "", UK: "", US: "" }
  },
  {
    name: "A simple reusable duster",
    category: "cleaning",
    label: "Cleaning",
    tag: "Easy upkeep",
    symbol: "09",
    description: "What to consider for washable dusters, including reach, replacement heads, and care.",
    guide: "Decide whether you need a short hand duster or a longer handle, then check its reach and how the head attaches. Look for clear washing and drying instructions and see whether replacement heads are sold separately. A washable head is only useful if it is practical to maintain.",
    candidates: { IN: "Scotch-Brite microfiber duster", UK: "OXO Good Grips microfiber hand duster", US: "OXO Good Grips microfiber hand duster" },
    links: { IN: "", UK: "", US: "" }
  },
  {
    name: "A lamp for slower evenings",
    category: "lighting",
    label: "Lighting",
    tag: "Set the mood",
    symbol: "10",
    description: "A guide to warm-toned bulbs, dimming options, and the right light for a small room.",
    guide: "Start with the room's existing socket and the lamp's maximum wattage, then check local voltage and plug compatibility. Compare brightness, colour description, dimming support, and whether the bulb is replaceable. Dimmers and bulbs need to be compatible with each other, so check both manufacturers' specifications.",
    candidates: { IN: "Philips WiZ smart bulb (E27)", UK: "Philips Hue White Ambiance bulb (E27)", US: "Philips Hue White Ambiance bulb (A19)" },
    links: { IN: "", UK: "", US: "" }
  },
  {
    name: "An entryway catch-all",
    category: "storage",
    label: "Storage",
    tag: "A place for keys",
    symbol: "11",
    description: "Choose an entryway tray or organizer that suits your available space and daily routine.",
    guide: "List what you actually drop at the door, then measure the surface or wall space you can spare. Compare compartments, mounting method, material, and how easily it can be wiped clean. Keep the organizer out of walkways and avoid overloading wall-mounted pieces beyond their stated limits.",
    candidates: { IN: "IKEA KVISSLE letter tray", UK: "IKEA KVISSLE letter tray", US: "IKEA KVISSLE letter tray" },
    links: { IN: "", UK: "", US: "" }
  },
  {
    name: "A brush for everyday dishes",
    category: "cleaning",
    label: "Cleaning",
    tag: "Small but useful",
    symbol: "12",
    description: "Compare grip, bristle material, drying, and replaceable heads before choosing a dish brush.",
    guide: "Check how the handle feels in your hand, whether the brush can reach the cookware you use, and how it can dry between uses. If it has replaceable heads, confirm that refills are available locally and fit the exact model. Follow the manufacturer's guidance for cleaning and for use on delicate surfaces.",
    candidates: { IN: "Scotch-Brite dish brush", UK: "OXO Good Grips dish brush", US: "OXO Good Grips dish brush" },
    links: { IN: "", UK: "", US: "" }
  }
];

const grid = document.querySelector("#product-grid");
const search = document.querySelector("#find-search");
const marketSelect = document.querySelector("#market-select");
const emptyState = document.querySelector("#empty-state");
const resultsCount = document.querySelector("#results-count");
const marketStatus = document.querySelector("#market-status");
const marketNames = { IN: "India", UK: "the United Kingdom", US: "the United States" };
let activeFilter = "all";
let videoObjectUrl = "";

const slides = [
  "A little everyday ease",
  "A calmer corner at home",
  "Thoughtful finds, your market"
];
let activeSlide = 0;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  document.querySelector("#hero-carousel").dataset.slide = String(activeSlide);
  document.querySelector("#slide-caption").textContent = slides[activeSlide];
  document.querySelector("#slide-count").textContent = `${String(activeSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
}

function renderFinds() {
  const query = search.value.trim().toLowerCase();
  const market = marketSelect.value;
  const visibleFinds = finds.filter((item) => {
    const matchesCategory = activeFilter === "all" || item.category === activeFilter;
    const matchesSearch = `${item.name} ${item.label} ${item.tag} ${item.description} ${item.guide}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = visibleFinds.map((item) => {
    const affiliateLink = item.links[market];
    const action = affiliateLink
      ? `<a class="product-action" href="${affiliateLink}" target="_blank" rel="sponsored noopener noreferrer"><span>View the pick</span><span class="action-arrow" aria-hidden="true">↗</span></a>`
      : `<button class="product-action" type="button" disabled><span>${marketNames[market]} links coming soon</span><span class="action-arrow" aria-hidden="true">↗</span></button>`;
    return `
    <article class="product-card">
      <div class="product-visual">
        <span class="visual-tag">${item.tag}</span>
        <span class="visual-shape" aria-hidden="true">${item.symbol}</span>
      </div>
      <div class="product-info">
        <p class="product-category">${item.label}</p>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <p class="candidate-pick"><span>Product candidate for ${marketNames[market]}</span><strong>${item.candidates[market]}</strong></p>
        <details class="guide-notes">
          <summary>Read the buying notes</summary>
          <p>${item.guide}</p>
        </details>
        ${action}
      </div>
    </article>
  `;
  }).join("");
  resultsCount.textContent = `${visibleFinds.length} ${visibleFinds.length === 1 ? "guide" : "guides"}`;
  marketStatus.textContent = `Showing product candidates for ${marketNames[market]}. Verify local availability and specifications; affiliate links are not added yet.`;
  emptyState.hidden = visibleFinds.length > 0;
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    renderFinds();
  });
});

search.addEventListener("input", renderFinds);
marketSelect.addEventListener("change", renderFinds);
document.querySelector("#slide-prev").addEventListener("click", () => showSlide(activeSlide - 1));
document.querySelector("#slide-next").addEventListener("click", () => showSlide(activeSlide + 1));
document.querySelector("#year").textContent = new Date().getFullYear();
renderFinds();

const videoButton = document.querySelector("#generate-video");
const videoStatus = document.querySelector("#video-status");
const videoCanvas = document.querySelector("#video-canvas");
const videoContext = videoCanvas.getContext("2d");
const videoElement = document.querySelector("#feature-video");
const videoPlaceholder = document.querySelector("#video-placeholder");
const downloadVideo = document.querySelector("#download-video");

function drawIntroFrame(progress) {
  const { width, height } = videoCanvas;
  const context = videoContext;
  const fade = Math.min(1, progress * 5, (1 - progress) * 5 + 0.1);
  const drift = Math.sin(progress * Math.PI * 2) * 22;
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#dce5d8";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#efc69f";
  context.beginPath();
  context.arc(750 + drift, 125, 92, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#f8f5ec";
  context.fillRect(0, 390, width, 150);
  context.fillStyle = "#b9855d";
  context.fillRect(0, 380, width, 16);
  context.fillStyle = "#385744";
  context.globalAlpha = Math.max(0, fade);
  context.font = "600 24px Arial, sans-serif";
  context.fillText("GOOD HOME FINDS", 66, 94);
  context.font = "500 56px Georgia, serif";
  context.fillText(progress < 0.5 ? "Make room for" : "the good stuff.", 66, 190);
  context.font = "400 24px Arial, sans-serif";
  context.fillStyle = "#58665b";
  context.fillText("Thoughtful ideas for everyday living", 68, 238);
  context.globalAlpha = 1;
  context.fillStyle = "#e6b18a";
  context.beginPath();
  context.roundRect(635, 270 + drift * 0.3, 100, 110, 22);
  context.fill();
  context.fillStyle = "#355a47";
  context.beginPath();
  context.ellipse(815, 358, 90, 30, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#fffefa";
  context.font = "500 18px Georgia, serif";
  context.fillText("Useful. Thoughtful. Home.", 66, 328);
}

function createIntroVideo() {
  if (!videoCanvas.captureStream || typeof MediaRecorder === "undefined") {
    videoStatus.textContent = "Video creation is not supported in this browser. Try a recent version of Chrome, Edge, or Firefox.";
    return;
  }

  const stream = videoCanvas.captureStream(24);
  const mimeType = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"]
    .find((type) => MediaRecorder.isTypeSupported(type));
  const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
  const chunks = [];
  const duration = 6000;
  const startTime = performance.now();

  videoButton.disabled = true;
  videoStatus.textContent = "Creating your original six-second intro…";
  videoCanvas.hidden = false;
  recorder.addEventListener("dataavailable", (event) => {
    if (event.data.size) chunks.push(event.data);
  });
  recorder.addEventListener("error", () => {
    stream.getTracks().forEach((track) => track.stop());
    videoCanvas.hidden = true;
    videoButton.disabled = false;
    videoStatus.textContent = "The video could not be created in this browser. You can try again or use another browser.";
  }, { once: true });
  recorder.addEventListener("stop", () => {
    stream.getTracks().forEach((track) => track.stop());
    if (!chunks.length) {
      videoCanvas.hidden = true;
      videoButton.disabled = false;
      videoStatus.textContent = "No video data was created. Please try again.";
      return;
    }
    const blob = new Blob(chunks, { type: recorder.mimeType || "video/webm" });
    if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl);
    videoObjectUrl = URL.createObjectURL(blob);
    videoElement.src = videoObjectUrl;
    videoElement.hidden = false;
    videoPlaceholder.hidden = true;
    videoCanvas.hidden = true;
    downloadVideo.href = videoObjectUrl;
    downloadVideo.hidden = false;
    videoStatus.textContent = "Your original video is ready to play or download.";
  }, { once: true });

  recorder.start();
  function renderFrame(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    drawIntroFrame(progress);
    if (progress < 1 && recorder.state === "recording") {
      requestAnimationFrame(renderFrame);
    } else if (recorder.state === "recording") {
      recorder.stop();
    }
  }
  requestAnimationFrame(renderFrame);
}

videoButton.addEventListener("click", createIntroVideo);

const sharePageButton = document.querySelector("#share-page");
const copyPageButton = document.querySelector("#copy-page");
const shareStatus = document.querySelector("#share-status");

async function copyShareLink() {
  try {
    await navigator.clipboard.writeText(window.location.href);
    shareStatus.textContent = "Link copied.";
  } catch {
    shareStatus.textContent = "Copy the address from your browser.";
  }
}

sharePageButton.addEventListener("click", async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: document.title,
        text: "Thoughtful home and kitchen buying guides.",
        url: window.location.href
      });
      shareStatus.textContent = "Shared.";
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  await copyShareLink();
});

copyPageButton.addEventListener("click", copyShareLink);
