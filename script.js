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

    // BOUQUETS - 17 PRODUCTS
    bouquets: Array.from({ length: 17 }, (_, i) => ({
      name: "بوكيه",
      image: `images/bouquets/bouquet (${i + 1}).jpg`
    })),

    // COSMETICS - 35 PRODUCTS
    cosmetics: [
      { name: "مسكرة", price: 55, image: "images/cosmetics/cosmetic (1).jpg" },
      { name: "كريم مرطب", price: 35, image: "images/cosmetics/cosmetic (2).jpg" },
      { name: "فرشة ميكب", price: 25, image: "images/cosmetics/cosmetic (3).jpg" },
      { name: "لب لاينر شاجلام", price: 25, image: "images/cosmetics/cosmetic (4).jpg" },
      { name: "ميكب ريموفر", price: 120, image: "images/cosmetics/cosmetic (5).jpg" },
      { name: "غسول بوبانا", price: 35, image: "images/cosmetics/cosmetic (6).jpg" },
      { name: "صابون لبان دكر", price: 10, image: "images/cosmetics/cosmetic (7).jpg" },
      { name: "لوس باودر", price: 35, image: "images/cosmetics/cosmetic (8).jpg" },
      { name: "اسيتون", price: 15, image: "images/cosmetics/cosmetic (9).jpg" },
      { name: "روج درجات", price: 35, image: "images/cosmetics/cosmetic (11).jpg" },
      { name: "مرطب", price: 30, image: "images/cosmetics/cosmetic (12).jpg" },
      { name: "مسك الطهارة بالرمان", price: 35, image: "images/cosmetics/cosmetic (13).jpg" },
      { name: "جل الصبار", price: 25, image: "images/cosmetics/cosmetic (14).jpg" },
      { name: "كحل ألوان ام ان", price: 15, image: "images/cosmetics/cosmetic (15).jpg" },
      { name: "جل صبار", price: 15, image: "images/cosmetics/cosmetic (16).jpg" },
      { name: "ليب جلوس", price: 20, image: "images/cosmetics/cosmetic (17).jpg" },
      { name: "كريم ترطيب", price: 35, image: "images/cosmetics/cosmetic (18).jpg" },
      { name: "مرطب", price: 20, image: "images/cosmetics/cosmetic (19).jpg" },
      { name: "بادي لوشن", price: 40, image: "images/cosmetics/cosmetic (20).jpg" },
      { name: "ايلاينر", price: 35, image: "images/cosmetics/cosmetic (21).jpg" },
      { name: "شفرات فلامينجو", price: 10, image: "images/cosmetics/cosmetic (22).jpg" },
      { name: "كبسولات فيتامين E (4 كبسولات)", price: 10, image: "images/cosmetics/cosmetic (23).jpg" },
      { name: "زيت الشعر", price: 35, image: "images/cosmetics/cosmetic (24).jpg" },
      { name: "بلاشر", price: 35, image: "images/cosmetics/cosmetic (25).jpg" },
      { name: "فوطة شعر", price: 35, image: "images/cosmetics/cosmetic (26).jpg" },
      { name: "بادي سبلاش", price: 50, image: "images/cosmetics/cosmetic (27).jpg" },
      { name: "هاي لايتر", price: 35, image: "images/cosmetics/cosmetic (28).jpg" },
      { name: "بادي ميست", price: 60, image: "images/cosmetics/cosmetic (29).jpg" },
      { name: "شفرات", image: "images/cosmetics/cosmetic (30).jpg" },
      { name: "ميني ليب بالم", price: 5, image: "images/cosmetics/cosmetic (31).jpg" },
      { name: "مخمرية رنة خلخال", price: 15, image: "images/cosmetics/cosmetic (32).jpg" },
      { name: "سويت حرير", price: 15, image: "images/cosmetics/cosmetic (33).jpg" },
      { name: "أملاح للجسم", price: 30, image: "images/cosmetics/cosmetic (34).jpg" },
      { name: "ليب جلوس ألوان وشفاف", price: 35, image: "images/cosmetics/cosmetic (35).jpg" }
    ],

    // ACCESSORIES - 41 PRODUCTS
    accessories: [
      { name: "سلسلة ستانلس", image: "images/accessories/accessory (1).jpg" },
      { name: "سلسلة ظهر الحية", price: 30, image: "images/accessories/accessory (2).jpg" },
      { name: "سلسلة حرف A", image: "images/accessories/accessory (3).jpg" },
      { name: "خواتم ستانلس", image: "images/accessories/accessory (4).jpg" },
      { name: "انسيال الكابل", price: 65, image: "images/accessories/accessory (5).jpg" },
      { name: "اسورة", price: 35, image: "images/accessories/accessory (6).jpg" },
      { name: "نيلز Sheglam", price: 35, image: "images/accessories/accessory (7).jpg" },
      { name: "نيلز", price: 35, image: "images/accessories/accessory (8).jpg" },
      { name: "نيلز", price: 20, image: "images/accessories/accessory (9).jpg" },
      { name: "علبة دبابيس", price: 5, image: "images/accessories/accessory (10).jpg" },
      { name: "سبحه ديكور", price: 50, image: "images/accessories/accessory (11).jpg" },
      { name: "ميداليه لابوبو", price: 25, image: "images/accessories/accessory (12).jpg" },
      { name: "توكة فراشه", image: "images/accessories/accessory (13).jpg" },
      { name: "حلق للمناسبات", price: 35, image: "images/accessories/accessory (14).jpg" },
      { name: "سلسلة سبيكه", price: 80, image: "images/accessories/accessory (15).jpg" },
      { name: "سلسلة حرف T", price: 35, image: "images/accessories/accessory (16).jpg" },
      { name: "سلسلة فراشه", price: 35, image: "images/accessories/accessory (17).jpg" },
      { name: "كارت حلق", price: 90, image: "images/accessories/accessory (18).jpg" },
      { name: "سلسلة مفتاح", image: "images/accessories/accessory (19).jpg" },
      { name: "كارت حلق", image: "images/accessories/accessory (20).jpg" },
      { name: "سلسلة ستانلس", price: 35, image: "images/accessories/accessory (21).jpg" },
      { name: "حلق ستانلس", price: 70, image: "images/accessories/accessory (22).jpg" },
      { name: "حلق فراشه", image: "images/accessories/accessory (23).jpg" },
      { name: "حلق ستانلس", price: 70, image: "images/accessories/accessory (24).jpg" },
      { name: "اسنيال ستانلس", price: 70, image: "images/accessories/accessory (25).jpg" },
      { name: "اسوره ستانلس", price: 70, image: "images/accessories/accessory (26).jpg" },
      { name: "خاتم مقاس كبير", price: 35, image: "images/accessories/accessory (27).jpg" },
      { name: "دبل ستانلس", price: 25, image: "images/accessories/accessory (28).jpg" },
      { name: "حلق ستانلس", price: 35, image: "images/accessories/accessory (29).jpg" },
      { name: "حلق ستانلس", price: 35, image: "images/accessories/accessory (30).jpg" },
      { name: "بروش ستانلس", price: 25, image: "images/accessories/accessory (31).jpg" },
      { name: "خواتم", image: "images/accessories/accessory (32).jpg" },
      { name: "خواتم", image: "images/accessories/accessory (33).jpg" },
      { name: "حلق", price: 35, image: "images/accessories/accessory (34).jpg" },
      { name: "خواتم", image: "images/accessories/accessory (35).jpg" },
      { name: "ميداليه", price: 15, image: "images/accessories/accessory (36).jpg" },
      { name: "توك للشعر", price: 35, image: "images/accessories/accessory (37).jpg" },
      { name: "توكة ورده", image: "images/accessories/accessory (38).jpg" },
      { name: "اسوره", price: 35, image: "images/accessories/accessory (39).jpg" },
      { name: "سلسلة ثعبان", image: "images/accessories/accessory (40).jpg" },
      { name: "طوق للشعر", price: 25, image: "images/accessories/accessory (41).jpg" }
    ],

    // KITCHENWARE - 3 PRODUCTS
    kitchenware: [
      { name: "أكياس حفظ الطعام", price: 20, image: "images/kitchenware/kitchen (1).jpg" },
      { name: "قوالب كب كيك سيليكون (12 قطعة)", price: 60, image: "images/kitchenware/kitchen (2).jpg" },
      { name: "وايبس الدهون حجم كبير", price: 60, image: "images/kitchenware/kitchen (3).jpg" }
    ],

    // OTHERS - 12 PRODUCTS
    others: [
      { name: "طرحة", image: "images/others/other (1).jpg" },
      { name: "طرحة", image: "images/others/other (2).jpg" },
      { name: "زرع صناعي", price: 75, image: "images/others/other (3).jpg" },
      { name: "طرحة", image: "images/others/other (4).jpg" },
      { name: "مرايا", price: 30, image: "images/others/other (5).jpg" },
      { name: "طرحة", image: "images/others/other (6).jpg" },
      { name: "طرحة", image: "images/others/other (7).jpg" },
      { name: "مبرد لكعب الرجل خشب", price: 20, image: "images/others/other (8).jpg" },
      { name: "شال", price: 100, image: "images/others/other (9).jpg" },
      { name: "طرحة", image: "images/others/other (10).jpg" },
      { name: "طرحة", image: "images/others/other (11).jpg" },
      { name: "مكرمه", price: 90, image: "images/others/other (12).jpg" }
    ]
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
  renderProducts("cosmetics", "cosmeticsGrid");
  renderProducts("accessories", "accessoriesGrid");
  renderProducts("kitchenware", "kitchenwareGrid");
  renderProducts("others", "othersGrid");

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