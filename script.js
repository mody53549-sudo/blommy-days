
/* =========================
   BLOMMY DAYS
========================= */

const PHONE = "01061016288";
const WHATSAPP = "201061016288";
const INSTAGRAM = "https://www.instagram.com/blommy_days?fqnt=MXJnZTBwMzgwb3IwbA==";

// Encode filename parts safely without breaking folder paths
function safeImagePath(path) {
  return path
    .split("/")
    .map(part => encodeURIComponent(part))
    .join("/");
}

function initBlommyDays() {

  // =========================
  // MOBILE MENU
  // =========================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }

  // =========================
  // CONTACT
  // =========================

  const phoneLink = document.getElementById("phoneLink");
  const instagramLink = document.getElementById("instagramLink");

  const contactMessage = "السلام عليكم، حابة استفسر عن المنتجات ❤️";

  if (phoneLink) {
    phoneLink.href =
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(contactMessage)}`;

    phoneLink.target = "_blank";
    phoneLink.rel = "noopener noreferrer";
    phoneLink.textContent = "WhatsApp";
  }

  if (instagramLink) {
    instagramLink.href = INSTAGRAM;
    instagramLink.target = "_blank";
    instagramLink.rel = "noopener noreferrer";
  }

  // =========================
  // PRODUCTS
  // =========================

  const products = {

    // BOUQUETS - 20 PRODUCTS
    bouquets: Array.from({ length: 20 }, (_, i) => ({
      name: "بوكيه",
      image: `images/bouquets/bouquet (${i + 1}).jpg`
    }))

  };

  // =========================
  // CREATE PRODUCT CARD
  // =========================

  function createProductCard(product) {

    const card = document.createElement("div");
    card.className = "product-card";

    const imageContainer = document.createElement("div");
    imageContainer.className = "product-image";

    const image = document.createElement("img");
    image.alt = product.name;
    image.style.width = "100%";
    image.style.height = "100%";
    image.style.objectFit = "cover";
    image.style.display = "block";

    // Try different extensions if the first one fails
    const extensions = [
      "jpg", "jpeg", "png", "webp",
      "JPG", "JPEG", "PNG", "WEBP"
    ];

    let extensionIndex = 0;

    const originalPath = product.image.replace(/\.(jpg|jpeg|png|webp)$/i, "");

    function tryNextImage() {

      if (extensionIndex >= extensions.length) {

        console.error(
          "Failed to load image:",
          new URL(safeImagePath(product.image), window.location.href).href
        );

        image.style.display = "none";

        if (!imageContainer.querySelector(".img-placeholder")) {
          const placeholder = document.createElement("div");
          placeholder.className = "img-placeholder";
          placeholder.textContent = "الصورة غير متاحة";

          placeholder.style.cssText =
            "width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#EDE0D4;color:#9C6644;";

          imageContainer.appendChild(placeholder);
        }

        return;
      }

      const currentPath = `${originalPath}.${extensions[extensionIndex]}`;
      extensionIndex++;

      image.src = safeImagePath(currentPath);
    }

    image.onerror = tryNextImage;

    imageContainer.appendChild(image);
    card.appendChild(imageContainer);

    const info = document.createElement("div");
    info.className = "product-info";

    const name = document.createElement("h3");
    name.textContent = product.name;
    info.appendChild(name);

    if (product.price !== undefined && product.price !== null) {
      const price = document.createElement("p");
      price.className = "product-price";
      price.textContent = `${product.price} EGP`;
      info.appendChild(price);
    }

    const orderBtn = document.createElement("a");
    orderBtn.className = "product-order";
    orderBtn.textContent = "Order via WhatsApp";

    let orderMessage = `السلام عليكم، حابة أطلب ${product.name}`;

    if (product.price !== undefined && product.price !== null) {
      orderMessage += ` بسعر ${product.price} جنيه`;
    }

    orderBtn.href =
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderMessage)}`;

    orderBtn.target = "_blank";
    orderBtn.rel = "noopener noreferrer";

    info.appendChild(orderBtn);
    card.appendChild(info);

    tryNextImage();

    return card;
  }

  // =========================
  // RENDER PRODUCTS
  // =========================

  function renderProducts(category, gridId) {

    const grid = document.getElementById(gridId);

    if (!grid) {
      console.warn("Product grid not found:", gridId);
      return;
    }

    grid.innerHTML = "";

    products[category].forEach(product => {
      grid.appendChild(createProductCard(product));
    });
  }

  renderProducts("bouquets", "bouquetsGrid");

  // =========================
  // CUSTOMER REVIEWS SLIDER
  // =========================

  const reviews = [
    "images/reviews/review-1.jpg",
    "images/reviews/review-2.jpg",
    "images/reviews/review-3.jpg"
  ];

  const reviewsTrack = document.getElementById("reviewsTrack");
  const reviewDots = document.getElementById("reviewDots");
  const prevReview = document.getElementById("prevReview");
  const nextReview = document.getElementById("nextReview");

  let currentReview = 0;
  let loadedReviews = [];

  function loadReviewImage(src) {

    return new Promise(resolve => {

      const img = document.createElement("img");

      img.onload = () => {
        resolve({ src, image: img });
      };

      img.onerror = () => {
        console.error(
          "Review image not found:",
          new URL(safeImagePath(src), window.location.href).href
        );
        resolve(null);
      };

      img.src = safeImagePath(src);
    });
  }

  function renderReviews() {

    if (!reviewsTrack || !reviewDots) return;

    reviewsTrack.innerHTML = "";
    reviewDots.innerHTML = "";

    loadedReviews.forEach((review, index) => {

      const slide = document.createElement("div");
      slide.className = "review-slide";

      const img = review.image;
      img.alt = `Customer Review ${index + 1}`;
      img.className = "review-image";

      slide.appendChild(img);
      reviewsTrack.appendChild(slide);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "review-dot";
      dot.setAttribute("aria-label", `Review ${index + 1}`);

      dot.addEventListener("click", () => {
        currentReview = index;
        updateReviewSlider();
      });

      reviewDots.appendChild(dot);
    });

    updateReviewSlider();
  }

  function updateReviewSlider() {

    if (!reviewsTrack || !reviewDots) return;

    if (loadedReviews.length === 0) {
      reviewsTrack.innerHTML = "";
      reviewDots.innerHTML = "";
      return;
    }

    if (currentReview < 0) {
      currentReview = loadedReviews.length - 1;
    }

    if (currentReview >= loadedReviews.length) {
      currentReview = 0;
    }

    reviewsTrack.style.transform =
      `translateX(-${currentReview * 100}%)`;

    const dots = reviewDots.querySelectorAll(".review-dot");

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentReview);
    });
  }

  if (prevReview) {
    prevReview.addEventListener("click", () => {

      if (loadedReviews.length <= 1) return;

      currentReview--;

      if (currentReview < 0) {
        currentReview = loadedReviews.length - 1;
      }

      updateReviewSlider();
    });
  }

  if (nextReview) {
    nextReview.addEventListener("click", () => {

      if (loadedReviews.length <= 1) return;

      currentReview++;

      if (currentReview >= loadedReviews.length) {
        currentReview = 0;
      }

      updateReviewSlider();
    });
  }

  async function initReviews() {

    if (!reviewsTrack || !reviewDots) return;

    const results = await Promise.all(
      reviews.map(src => loadReviewImage(src))
    );

    loadedReviews = results.filter(review => review !== null);
    currentReview = 0;

    renderReviews();
  }

  initReviews();

  // =========================
  // FOOTER YEAR
  // =========================

  const footerYear = document.querySelector(".footer span");

  if (footerYear) {
    footerYear.textContent = `© ${new Date().getFullYear()} Blommy Days`;
  }
}

// =========================
// INITIALIZE
// =========================

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initBlommyDays);
} else {
  initBlommyDays();
}

// =========================
// END OF SCRIPT
// =========================
