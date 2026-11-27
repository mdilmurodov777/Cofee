/* ==========================================================================
   COFFEE SHOP — TO'LIQ FRONTEND E-COMMERCE LOGIKASI (VANILLA JS)
   ========================================================================== */

// ==================== 1. 16 TA QAHVA KATEGORIYASI ====================
const CATEGORIES = [
  {
    id: "Espresso",
    name: "Espresso",
    desc: "Yuqori bosim ostida tayyorlangan quyuq, boy ta'mli klassik italyan qahvasi.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Americano",
    name: "Americano",
    desc: "Issiq suv bilan yumshatilgan toza espresso — uzoq va tetiklantiruvchi lazzat.",
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Cappuccino",
    name: "Cappuccino",
    desc: "Espresso, issiq sut va mayin sut ko'pigining mukammal italyan balansi.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Latte",
    name: "Latte",
    desc: "Ko'p miqdordagi ipakdek mayin sut va bitta shot espresso uyg'unligi.",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Mocha",
    name: "Mocha",
    desc: "Tabiiy shokolad, espresso va qaymoqli sut ko'pigining shirin kombinatsiyasi.",
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Macchiato",
    name: "Macchiato",
    desc: "Bir tomchi mayin sut ko'pigi bilan bezatilgan kuchli va xushbo'y espresso.",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Flat White",
    name: "Flat White",
    desc: "Ikki shot espresso va mikro-ko'pikli sutdan iborat baxmaldek mayin ichimlik.",
    image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Ristretto",
    name: "Ristretto",
    desc: "Kamroq suv bilan tayyorlangan, o'ta quyuq va shirin notali konsentrat espresso.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Cold Brew",
    name: "Cold Brew",
    desc: "18 soat davomida sovuq suvda damlangan, past kislotali tetiklantiruvchi qahva.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Iced Coffee",
    name: "Iced Coffee",
    desc: "Muz bo'laklari va sovutilgan sut bilan tayyorlangan yozgi salqin ichimlik.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Frappuccino",
    name: "Frappuccino",
    desc: "Muz, qahva, sut va qaymoqli krem bilan aralashtirilgan desert-kokteyl.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Affogato",
    name: "Affogato",
    desc: "Muzdek vanilli plombir ustiga quyilgan qaynoq espresso deserti.",
    image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Turkish Coffee",
    name: "Turkish Coffee",
    desc: "Mayin maydalangan qahva donalaridan jezva idishda qaynatilgan sharqona qahva.",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Hot Chocolate",
    name: "Hot Chocolate",
    desc: "Haqiqiy Belgiya shokoladi va issiq sutdan tayyorlangan quyuq issiq ichimlik.",
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Specialty Coffee",
    name: "Specialty Coffee",
    desc: "V60 va Chemex usulida damlangan noyob plantatsiya navlari.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Coffee Beans",
    name: "Coffee Beans",
    desc: "Uyda tayyorlash uchun yangi qovurilgan butun Arabica qahva donalari.",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80"
  }
];

// ==================== 2. 24 TA PREMIUM MAHSULOT ====================
const PRODUCTS = [
  {
    id: 1,
    name: "Classic Italian Espresso",
    category: "Espresso",
    price: 24000,
    rating: 4.9,
    desc: "100% Braziliya Arabica donalaridan tayyorlangan oltin krema qatlamli klassik espresso.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Double Doppio Espresso",
    category: "Espresso",
    price: 30000,
    rating: 4.8,
    desc: "Ikki hissa energiya va chuqur qora shokolad notalariga ega kuchli ichimlik.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Velvet Americano",
    category: "Americano",
    price: 26000,
    rating: 4.7,
    desc: "Toza filtrlangan issiq suv va ikki shot espressoning muvozanatli uyg'unligi.",
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Royal Cappuccino",
    category: "Cappuccino",
    price: 34000,
    rating: 4.9,
    desc: "Qalin va ipakdek mayin sut ko'pigi bilan bezatilgan an'anaviy italyan kapuchinosi.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Cinnamon Honey Cappuccino",
    category: "Cappuccino",
    price: 38000,
    rating: 4.8,
    desc: "Tabiiy tog' asali va dolchin kukuni qo'shilgan xushbo'y kapuchino.",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Signature Vanilla Latte",
    category: "Latte",
    price: 36000,
    rating: 4.9,
    desc: "Madagaskar vanili siropi va mayin bug'langan sutli nafis latte.",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    name: "Spanish Condensed Latte",
    category: "Latte",
    price: 39000,
    rating: 5.0,
    desc: "Quyultirilgan sut va espresso asosidagi shirin va qaymoqli ispan lattesi.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "Belgian Dark Mocha",
    category: "Mocha",
    price: 40000,
    rating: 4.9,
    desc: "Erigan qora Belgiya shokoladi, espresso va qaymoq bilan bezatilgan mokka.",
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 9,
    name: "White Chocolate Mocha",
    category: "Mocha",
    price: 42000,
    rating: 4.8,
    desc: "Oq shokolad va espresso uyg'unligidagi nozik va shirin qahva ichimligi.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 10,
    name: "Golden Caramel Macchiato",
    category: "Macchiato",
    price: 39000,
    rating: 4.9,
    desc: "Uy sharoitida tayyorlangan tuzli karamel sousi va sut ko'pikli makkiato.",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 11,
    name: "Australian Flat White",
    category: "Flat White",
    price: 37000,
    rating: 4.9,
    desc: "Ikki shot ristretto asosida tayyorlangan kuchli va baxmaldek silliq flat white.",
    image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 12,
    name: "Pure Ristretto Shot",
    category: "Ristretto",
    price: 25000,
    rating: 4.7,
    desc: "Qahva donasining eng shirin va aromatik ekstraktini beruvchi qisqa shot.",
    image: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 13,
    name: "18-Hour Nitro Cold Brew",
    category: "Cold Brew",
    price: 41000,
    rating: 4.9,
    desc: "18 soat sovuq damlangan, muzdek tetiklantiruvchi va yumshoq ta'mli cold brew.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 14,
    name: "Iced Caramel Latte",
    category: "Iced Coffee",
    price: 38000,
    rating: 4.8,
    desc: "Kristall muz bo'laklari, sovuq sut va karamel bilan tayyorlangan salqin latte.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 15,
    name: "Iced Americano Tonic",
    category: "Iced Coffee",
    price: 35000,
    rating: 4.7,
    desc: "Sitrusli tonik suvi va espresso uyg'unligidagi tetiklantiruvchi yozgi ichimlik.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 16,
    name: "Mocha Cookie Frappuccino",
    category: "Frappuccino",
    price: 45000,
    rating: 4.9,
    desc: "Shokoladli pechenye bo'laklari, muz va qaymoqli krem bilan blend qilingan frappuchino.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 17,
    name: "Classic Vanilla Affogato",
    category: "Affogato",
    price: 43000,
    rating: 5.0,
    desc: "Sovuq italyan jelatosi ustiga quyilgan qaynoq espresso deserti.",
    image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 18,
    name: "Ottoman Sand Turkish Coffee",
    category: "Turkish Coffee",
    price: 32000,
    rating: 4.9,
    desc: "Issiq qumda jezva idishda pishirilgan va lokum bilan tortiladigan turk qahvasi.",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 19,
    name: "Swiss Velvet Hot Chocolate",
    category: "Hot Chocolate",
    price: 36000,
    rating: 4.8,
    desc: "70% kakao miqdoriga ega Shveytsariya shokoladi va zefirchalar bilan issiq shokolad.",
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 20,
    name: "Ethiopia Yirgacheffe V60",
    category: "Specialty Coffee",
    price: 44000,
    rating: 5.0,
    desc: "Yasmin guli, bergamot va shaftoli notalariga ega qo'lda damlangan specialty qahva.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 21,
    name: "Colombia Supremo Beans (500g)",
    category: "Coffee Beans",
    price: 145000,
    rating: 4.9,
    desc: "O'rtacha qovurilgan, yong'oq va karamel ta'mli 100% Kolumbiya Arabica donalari.",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 22,
    name: "Brazil Santos Espresso Roast (1kg)",
    category: "Coffee Beans",
    price: 250000,
    rating: 4.9,
    desc: "Qahva mashinalari uchun ideal, quyuq krema beruvchi yangi qovurilgan donalar.",
    image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=700&q=80"
  }
];

// ==================== 3. CAROUSEL SLAYDLARI ====================
const CAROUSEL_SLIDES = [
  {
    badge: "Yangi Mavsum To'plami",
    title: "Efiopiya Yirgacheffe Specialty",
    desc: "Mevali va gulli xushbo'y notalarga boy, qo'lda terilgan oliy navli Arabica donalaridan tayyorlangan V60.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    productId: 20
  },
  {
    badge: "Mijozlar Tanlovi #1",
    title: "Oltin Caramel Macchiato",
    desc: "Mayin sut ko'pigi, boy espresso va tabiiy karamel sousining unutilmas uyg'unligini tatib ko'ring.",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80",
    productId: 10
  },
  {
    badge: "Uyda Barista Bo'ling",
    title: "Yangi Qovurilgan Arabica Donalari",
    desc: "Har kuni tongda qovuriladigan 100% tabiiy qahva donalarini uyingizgacha yetkazib beramiz.",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80",
    productId: 21
  }
];

// ==================== 4. STATE VA LOCALSTORAGE BOSHQARUVI ====================
const STORAGE_KEYS = {
  CART: "coffeeshop_cart_v1",
  WISHLIST: "coffeeshop_wishlist_v1",
  RECENT: "coffeeshop_recent_v1",
  USER: "coffeeshop_user_v1",
  ORDERS: "coffeeshop_orders_v1",
  THEME: "coffeeshop_theme_v1"
};

let state = {
  cart: JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [],
  wishlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST)) || [],
  recent: JSON.parse(localStorage.getItem(STORAGE_KEYS.RECENT)) || [],
  user: JSON.parse(localStorage.getItem(STORAGE_KEYS.USER)) || null,
  orders: JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [],
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || "light",
  selectedCategory: "All",
  searchQuery: "",
  sortBy: "default",
  promoCode: null,
  discountPercent: 0,
  directBuyItem: null
};

function saveState() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
  localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(state.recent));
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(state.user));
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
  localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
}

function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

// ==================== 5. INTRO ANIMATSIYA ====================
function initIntroLoader() {
  const loader = document.getElementById("intro-loader");
  const beansContainer = document.getElementById("beans-rain");
  const progressFill = document.getElementById("intro-progress-fill");
  const percentText = document.getElementById("intro-percent");

  // Qahva donalarini yaratish
  for (let i = 0; i < 18; i++) {
    const bean = document.createElement("span");
    bean.className = "falling-bean";
    bean.style.left = Math.random() * 100 + "%";
    bean.style.animationDuration = 1.4 + Math.random() * 1.6 + "s";
    bean.style.animationDelay = Math.random() * 0.8 + "s";
    beansContainer.appendChild(bean);
  }

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 16) + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add("fade-out");
      }, 250);
    }
    progressFill.style.width = progress + "%";
    percentText.textContent = progress + "%";
  }, 95);
}

// ==================== 6. DARK / LIGHT MODE ====================
function initTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  updateThemeIcon();

  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    updateThemeIcon();
    saveState();
    showToast(state.theme === "dark" ? "Tun rejimi yoqildi 🌙" : "Kun rejimi yoqildi ☀️");
  });
}

function updateThemeIcon() {
  const icon = document.getElementById("theme-icon");
  icon.className = state.theme === "dark" ? "ri-sun-line" : "ri-moon-line";
}

// ==================== 7. TOAST NOTIFICATIONS ====================
function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="ri-cup-fill gold-text"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

// ==================== 8. CAROUSEL / SLIDER ====================
let currentSlide = 0;
let carouselTimer;

function initCarousel() {
  const track = document.getElementById("carousel-track");
  const dotsContainer = document.getElementById("carousel-dots");

  track.innerHTML = CAROUSEL_SLIDES.map((slide) => `
    <div class="carousel-slide">
      <div class="slide-text">
        <span>${slide.badge}</span>
        <h3>${slide.title}</h3>
        <p>${slide.desc}</p>
        <button class="btn btn-primary" onclick="openProductDetail(${slide.productId})">
          Batafsil Ko'rish <i class="ri-arrow-right-line"></i>
        </button>
      </div>
      <div class="slide-img">
        <img src="${slide.image}" alt="${slide.title}" />
      </div>
    </div>
  `).join("");

  dotsContainer.innerHTML = CAROUSEL_SLIDES.map((_, idx) => `
    <button class="carousel-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="Slayd ${idx + 1}"></button>
  `).join("");

  const goToSlide = (index) => {
    currentSlide = (index + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll(".carousel-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  };

  document.getElementById("carousel-prev").addEventListener("click", () => {
    goToSlide(currentSlide - 1);
    resetCarouselTimer();
  });

  document.getElementById("carousel-next").addEventListener("click", () => {
    goToSlide(currentSlide + 1);
    resetCarouselTimer();
  });

  dotsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("carousel-dot")) {
      goToSlide(Number(e.target.dataset.slide));
      resetCarouselTimer();
    }
  });

  // Touch Swipe qo'llab-quvvatlash
  let touchStartX = 0;
  track.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener("touchend", (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 45) {
      goToSlide(currentSlide + 1);
      resetCarouselTimer();
    } else if (touchEndX - touchStartX > 45) {
      goToSlide(currentSlide - 1);
      resetCarouselTimer();
    }
  }, { passive: true });

  function resetCarouselTimer() {
    clearInterval(carouselTimer);
    carouselTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  resetCarouselTimer();
}

// ==================== 9. 16 KATEGORIYA RENDER ====================
function renderCategories() {
  const grid = document.getElementById("categories-grid");
  const select = document.getElementById("category-select");
  const pills = document.getElementById("category-pills");

  grid.innerHTML = CATEGORIES.map((cat) => `
    <div class="category-card ${state.selectedCategory === cat.id ? "active-cat" : ""}" data-cat="${cat.id}">
      <div class="cat-img-wrap">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
      </div>
      <div class="cat-body">
        <h3>${cat.name} <i class="ri-arrow-right-up-line"></i></h3>
        <p>${cat.desc}</p>
      </div>
    </div>
  `).join("");

  // Select dropdown options
  CATEGORIES.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat.id;
    opt.textContent = cat.name;
    select.appendChild(opt);
  });

  // Pills
  pills.innerHTML = `<button class="pill-btn active" data-cat="All">Barchasi (${PRODUCTS.length})</button>` +
    CATEGORIES.map((cat) => `<button class="pill-btn" data-cat="${cat.id}">${cat.name}</button>`).join("");

  // Event listeners
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".category-card");
    if (!card) return;
    selectCategory(card.dataset.cat);
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });

  pills.addEventListener("click", (e) => {
    if (e.target.classList.contains("pill-btn")) {
      selectCategory(e.target.dataset.cat);
    }
  });
}

function selectCategory(catId) {
  state.selectedCategory = catId;
  document.getElementById("category-select").value = catId;

  document.querySelectorAll(".category-card").forEach((c) => {
    c.classList.toggle("active-cat", c.dataset.cat === catId);
  });

  document.querySelectorAll(".pill-btn").forEach((p) => {
    p.classList.toggle("active", p.dataset.cat === catId);
  });

  renderProducts();
}

// ==================== 10. MAHSULOTLAR RENDER, FILTER & SEARCH ====================
function renderProducts() {
  const grid = document.getElementById("products-grid");
  const noResults = document.getElementById("no-results");

  let filtered = PRODUCTS.filter((prod) => {
    const matchesCat = state.selectedCategory === "All" || prod.category === state.selectedCategory;
    const q = state.searchQuery.toLowerCase().trim();
    const matchesSearch = !q ||
      prod.name.toLowerCase().includes(q) ||
      prod.category.toLowerCase().includes(q) ||
      prod.desc.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  // Saralash
  if (state.sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === "rating-desc") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  if (filtered.length === 0) {
    grid.innerHTML = "";
    noResults.classList.remove("hidden");
    return;
  }

  noResults.classList.add("hidden");
  grid.innerHTML = filtered.map((prod) => createProductCardHTML(prod)).join("");
}

function createProductCardHTML(prod) {
  const isFav = state.wishlist.includes(prod.id);
  return `
    <article class="product-card">
      <div class="product-img-box" onclick="openProductDetail(${prod.id})">
        <img src="${prod.image}" alt="${prod.name}" loading="lazy" />
        <span class="prod-cat-tag">${prod.category}</span>
        <button class="fav-btn ${isFav ? "active" : ""}" onclick="event.stopPropagation(); toggleWishlist(${prod.id})" title="Sevimlilarga qo'shish">
          <i class="${isFav ? "ri-heart-3-fill" : "ri-heart-3-line"}"></i>
        </button>
      </div>
      <div class="product-info">
        <div class="prod-meta-top">
          <span class="prod-rating"><i class="ri-star-fill"></i> ${prod.rating.toFixed(1)}</span>
          <span class="prod-price">${formatPrice(prod.price)}</span>
        </div>
        <h3 class="prod-title" onclick="openProductDetail(${prod.id})">${prod.name}</h3>
        <p class="prod-desc">${prod.desc}</p>
        <div class="prod-actions">
          <button class="btn btn-glass" onclick="addToCart(${prod.id})">
            <i class="ri-shopping-bag-3-line"></i> Add to Cart
          </button>
          <button class="btn btn-primary" onclick="buyNowSingle(${prod.id})">
            Buy Now
          </button>
        </div>
      </div>
    </article>
  `;
}

// ==================== 11. PRODUCT DETAILS MODAL & RECENTLY VIEWED ====================
function openProductDetail(productId) {
  const prod = PRODUCTS.find((p) => p.id === productId);
  if (!prod) return;

  // Recently Viewed saqlash
  state.recent = [productId, ...state.recent.filter((id) => id !== productId)].slice(0, 4);
  saveState();
  renderRecentlyViewed();

  const isFav = state.wishlist.includes(prod.id);
  const modalContent = document.getElementById("product-modal-content");
  modalContent.innerHTML = `
    <div class="detail-grid">
      <img src="${prod.image}" alt="${prod.name}" />
      <div>
        <span class="demo-badge">${prod.category}</span>
        <h2 style="font-size: 1.7rem; margin-bottom: 8px;">${prod.name}</h2>
        <div style="display:flex; align-items:center; gap:14px; margin-bottom:12px;">
          <span class="prod-rating"><i class="ri-star-fill"></i> ${prod.rating} / 5.0</span>
          <strong style="font-size:1.25rem; color:var(--gold);">${formatPrice(prod.price)}</strong>
        </div>
        <p style="color:var(--text-secondary); font-size:0.95rem;">${prod.desc}</p>
        
        <div class="detail-qty-row">
          <span>Miqdor:</span>
          <div class="qty-controls">
            <button class="qty-btn" id="detail-minus">-</button>
            <strong id="detail-qty-val">1</strong>
            <button class="qty-btn" id="detail-plus">+</button>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:16px;">
          <button class="btn btn-primary" id="detail-add-cart">
            <i class="ri-shopping-bag-3-line"></i> Savatchaga Qo'shish
          </button>
          <button class="btn btn-glass" id="detail-buy-now">Buy Now</button>
          <button class="icon-btn" onclick="toggleWishlist(${prod.id}); openProductDetail(${prod.id})" title="Sevimli">
            <i class="${isFav ? "ri-heart-3-fill" : "ri-heart-3-line"}" style="color:${isFav ? "#e74c3c" : "inherit"}"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  let qty = 1;
  document.getElementById("detail-minus").onclick = () => {
    if (qty > 1) {
      qty--;
      document.getElementById("detail-qty-val").textContent = qty;
    }
  };
  document.getElementById("detail-plus").onclick = () => {
    qty++;
    document.getElementById("detail-qty-val").textContent = qty;
  };
  document.getElementById("detail-add-cart").onclick = () => {
    addToCart(prod.id, qty);
    closeModal("product-modal");
  };
  document.getElementById("detail-buy-now").onclick = () => {
    closeModal("product-modal");
    buyNowSingle(prod.id, qty);
  };

  openModal("product-modal");
}

function renderRecentlyViewed() {
  const section = document.getElementById("recently-viewed-section");
  const grid = document.getElementById("recent-grid");

  if (state.recent.length === 0) {
    section.classList.add("hidden");
    return;
  }

  section.classList.remove("hidden");
  const items = state.recent.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  grid.innerHTML = items.map((prod) => createProductCardHTML(prod)).join("");
}

// ==================== 12. SHOPPING CART LOGIKASI ====================
function addToCart(productId, qty = 1, customItem = null) {
  if (customItem) {
    const existing = state.cart.find((item) => item.id === customItem.id);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ ...customItem, qty });
    }
    saveState();
    updateCartUI(true);
    showToast(`"${customItem.name}" savatchaga qo'shildi!`);
    return;
  }

  const prod = PRODUCTS.find((p) => p.id === productId);
  if (!prod) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      image: prod.image,
      qty
    });
  }

  saveState();
  updateCartUI(true);
  showToast(`"${prod.name}" savatchaga qo'shildi!`);
}

function updateCartQty(id, delta) {
  const item = state.cart.find((i) => i.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== id);
  }
  saveState();
  updateCartUI();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((i) => i.id !== id);
  saveState();
  updateCartUI();
  showToast("Mahsulot savatchadan o'chirildi");
}

function calculateCartTotals(itemsList = state.cart) {
  const subtotal = itemsList.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = Math.round((subtotal * state.discountPercent) / 100);
  const total = Math.max(0, subtotal - discount);
  return { subtotal, discount, total };
}

function updateCartUI(animateBadge = false) {
  const countBadge = document.getElementById("cart-count");
  const container = document.getElementById("cart-items-container");
  const footer = document.getElementById("cart-footer");

  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  countBadge.textContent = totalCount;

  if (animateBadge) {
    countBadge.classList.remove("bump");
    void countBadge.offsetWidth;
    countBadge.classList.add("bump");
  }

  if (state.cart.length === 0) {
    footer.classList.add("hidden");
    container.innerHTML = `
      <div class="empty-state-box">
        <i class="ri-shopping-bag-3-line"></i>
        <h4>Savatchangiz bo'sh</h4>
        <p>Hali hech qanday qahva tanlamadingiz. Menyudan o'zingizga yoqqan ichimlikni tanlang!</p>
        <button class="btn btn-primary" onclick="closeDrawers(); document.getElementById('products').scrollIntoView({behavior:'smooth'})">
          Menyuni Ko'rish
        </button>
      </div>
    `;
    return;
  }

  footer.classList.remove("hidden");
  container.innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span class="cart-item-price">${formatPrice(item.price)}</span>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateCartQty('${item.id}', -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty('${item.id}', 1)">+</button>
        </div>
      </div>
      <button class="remove-item-btn" onclick="removeFromCart('${item.id}')" title="O'chirish">
        <i class="ri-delete-bin-6-line"></i>
      </button>
    </div>
  `).join("");

  const { subtotal, discount, total } = calculateCartTotals();
  document.getElementById("cart-subtotal").textContent = formatPrice(subtotal);
  document.getElementById("cart-total").textContent = formatPrice(total);

  const discountRow = document.getElementById("cart-discount-row");
  if (state.discountPercent > 0) {
    discountRow.classList.remove("hidden");
    document.getElementById("applied-promo-label").textContent = `${state.promoCode} -${state.discountPercent}%`;
    document.getElementById("cart-discount").textContent = `-${formatPrice(discount)}`;
  } else {
    discountRow.classList.add("hidden");
  }
}

// ==================== 13. WISHLIST LOGIKASI ====================
function toggleWishlist(productId) {
  const index = state.wishlist.indexOf(productId);
  if (index === -1) {
    state.wishlist.push(productId);
    showToast("Sevimlilar ro'yxatiga qo'shildi ❤️");
  } else {
    state.wishlist.splice(index, 1);
    showToast("Sevimlilardan olib tashlandi");
  }
  saveState();
  updateWishlistUI();
  renderProducts();
  renderRecentlyViewed();
}

function updateWishlistUI() {
  document.getElementById("wishlist-count").textContent = state.wishlist.length;
  const container = document.getElementById("wishlist-items-container");

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state-box">
        <i class="ri-heart-3-line"></i>
        <h4>Sevimlilar ro'yxati bo'sh</h4>
        <p>Yoqtirgan qahvalaringizni yurakcha tugmasi orqali saqlab qo'ying.</p>
      </div>
    `;
    return;
  }

  const favProducts = state.wishlist.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  container.innerHTML = favProducts.map((prod) => `
    <div class="cart-item">
      <img src="${prod.image}" alt="${prod.name}" />
      <div class="cart-item-info">
        <h4>${prod.name}</h4>
        <span class="cart-item-price">${formatPrice(prod.price)}</span>
        <div style="margin-top:8px;">
          <button class="btn btn-outline-sm" onclick="addToCart(${prod.id})">Savatchaga</button>
        </div>
      </div>
      <button class="remove-item-btn" onclick="toggleWishlist(${prod.id})" title="O'chirish">
        <i class="ri-close-circle-line"></i>
      </button>
    </div>
  `).join("");
}

// ==================== 14. PROMO KODLAR ====================
function applyPromoCode(rawCode) {
  const code = rawCode.trim().toUpperCase();
  if (code === "COFFEE10") {
    state.promoCode = "COFFEE10";
    state.discountPercent = 10;
    updateCartUI();
    showToast("COFFEE10 promo kodi qo'llandi (10% chegirma)!");
    return { ok: true, msg: "COFFEE10 faollashtirildi: 10% chegirma!" };
  }
  if (code === "PREMIUM20") {
    state.promoCode = "PREMIUM20";
    state.discountPercent = 20;
    updateCartUI();
    showToast("PREMIUM20 promo kodi qo'llandi (20% chegirma)!");
    return { ok: true, msg: "PREMIUM20 faollashtirildi: 20% chegirma!" };
  }
  showToast("Noto'g'ri promo kod! COFFEE10 yoki PREMIUM20 dan foydalaning.");
  return { ok: false, msg: "Noto'g'ri promo kod kiritildi." };
}

// ==================== 15. BUY NOW & DEMO CHECKOUT ====================
function buyNowSingle(productId, qty = 1) {
  const prod = PRODUCTS.find((p) => p.id === productId);
  if (!prod) return;
  state.directBuyItem = [{ id: prod.id, name: prod.name, price: prod.price, qty }];
  openCheckoutModal();
}

function openCheckoutModal() {
  const items = state.directBuyItem || state.cart;
  if (items.length === 0) {
    showToast("Savatchangiz bo'sh! Avval mahsulot tanlang.");
    return;
  }

  document.getElementById("checkout-form-view").classList.remove("hidden");
  document.getElementById("checkout-success-view").classList.add("hidden");

  if (state.user) {
    document.getElementById("checkout-name").value = state.user.name || "";
    document.getElementById("checkout-phone").value = state.user.phone || "";
  }

  const listEl = document.getElementById("checkout-items-list");
  listEl.innerHTML = items.map((i) => `
    <li>
      <span>${i.name} × ${i.qty}</span>
      <strong>${formatPrice(i.price * i.qty)}</strong>
    </li>
  `).join("");

  const { total } = calculateCartTotals(items);
  document.getElementById("checkout-final-total").textContent = formatPrice(total);

  closeDrawers();
  openModal("checkout-modal");
}

// ==================== 16. USER PROFILE & DEMO AUTH ====================
function updateProfileUI() {
  const navLabel = document.getElementById("nav-user-label");
  const authView = document.getElementById("auth-view");
  const dashView = document.getElementById("user-dashboard-view");

  if (!state.user) {
    navLabel.textContent = "Kirish";
    authView.classList.remove("hidden");
    dashView.classList.add("hidden");
    return;
  }

  navLabel.textContent = state.user.name.split(" ")[0];
  authView.classList.add("hidden");
  dashView.classList.remove("hidden");

  document.getElementById("profile-display-name").textContent = state.user.name;
  document.getElementById("profile-display-email").textContent = state.user.email;
  document.getElementById("profile-display-phone").textContent = state.user.phone;

  document.getElementById("edit-name").value = state.user.name;
  document.getElementById("edit-email").value = state.user.email;
  document.getElementById("edit-phone").value = state.user.phone;

  // Orders
  document.getElementById("orders-count").textContent = state.orders.length;
  const ordersList = document.getElementById("profile-orders-list");
  if (state.orders.length === 0) {
    ordersList.innerHTML = `<p style="color:var(--text-muted);">Hozircha buyurtmalar tarixi mavjud emas.</p>`;
  } else {
    ordersList.innerHTML = state.orders.map((ord) => `
      <div class="order-history-card">
        <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
          <strong>${ord.id}</strong>
          <span style="color:var(--gold); font-weight:700;">${formatPrice(ord.total)}</span>
        </div>
        <div style="font-size:0.8rem; color:var(--text-muted);">${ord.date} • ${ord.itemsCount} ta mahsulot</div>
      </div>
    `).join("");
  }

  // Favorites in profile
  document.getElementById("prof-fav-count").textContent = state.wishlist.length;
  const favList = document.getElementById("profile-favorites-list");
  const favs = state.wishlist.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  if (favs.length === 0) {
    favList.innerHTML = `<p style="color:var(--text-muted);">Sevimli mahsulotlar yo'q.</p>`;
  } else {
    favList.innerHTML = favs.map((f) => `
      <div class="order-history-card" style="display:flex; justify-content:space-between; align-items:center;">
        <span>${f.name}</span>
        <strong>${formatPrice(f.price)}</strong>
      </div>
    `).join("");
  }
}

// ==================== 17. MODAL & DRAWER HELPERS ====================
function openModal(id) {
  document.getElementById(id).classList.add("open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
  if (id === "checkout-modal") {
    state.directBuyItem = null;
  }
}

function closeDrawers() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("cart-overlay").classList.remove("open");
  document.getElementById("wishlist-drawer").classList.remove("open");
  document.getElementById("wishlist-overlay").classList.remove("open");
}

// ==================== 18. INITIALIZATION & EVENT LISTENERS ====================
document.addEventListener("DOMContentLoaded", () => {
  initIntroLoader();
  initTheme();
  initCarousel();
  renderCategories();
  renderProducts();
  renderRecentlyViewed();
  updateCartUI();
  updateWishlistUI();
  updateProfileUI();

  // Navbar Search Toggle & Sync
  const navSearchBar = document.getElementById("nav-search-bar");
  const globalSearchInput = document.getElementById("global-search-input");
  const catalogSearchInput = document.getElementById("catalog-search-input");
  const clearCatalogBtn = document.getElementById("clear-catalog-search");

  document.getElementById("nav-search-btn").addEventListener("click", () => {
    navSearchBar.classList.toggle("open");
    if (navSearchBar.classList.contains("open")) globalSearchInput.focus();
  });

  function handleSearchInput(val) {
    state.searchQuery = val;
    globalSearchInput.value = val;
    catalogSearchInput.value = val;
    clearCatalogBtn.classList.toggle("hidden", val.length === 0);
    renderProducts();
  }

  globalSearchInput.addEventListener("input", (e) => {
    handleSearchInput(e.target.value);
    if (e.target.value.trim().length > 1) {
      document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    }
  });

  catalogSearchInput.addEventListener("input", (e) => handleSearchInput(e.target.value));

  document.getElementById("clear-global-search").addEventListener("click", () => handleSearchInput(""));
  clearCatalogBtn.addEventListener("click", () => handleSearchInput(""));

  document.getElementById("reset-filters-btn").addEventListener("click", () => {
    handleSearchInput("");
    selectCategory("All");
  });

  // Category Select & Sort Select
  document.getElementById("category-select").addEventListener("change", (e) => selectCategory(e.target.value));
  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Hero Buy Now
  document.getElementById("hero-buy-now-btn").addEventListener("click", () => {
    buyNowSingle(7, 1); // Spanish Condensed Latte
  });

  // Special Offer Deal of the Day
  document.getElementById("add-deal-btn").addEventListener("click", () => {
    addToCart(null, 1, {
      id: "deal-macchiato-combo",
      name: "Oltin Caramel Macchiato + Kruassan",
      price: 51000,
      image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80"
    });
  });

  // Promo Copy & Apply
  document.querySelectorAll(".copy-code-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.dataset.code;
      navigator.clipboard?.writeText(code);
      document.getElementById("offer-promo-input").value = code;
      showToast(`"${code}" nusxalandi!`);
    });
  });

  document.getElementById("apply-offer-promo-btn").addEventListener("click", () => {
    const res = applyPromoCode(document.getElementById("offer-promo-input").value);
    const statusEl = document.getElementById("offer-promo-status");
    statusEl.textContent = res.msg;
    statusEl.style.color = res.ok ? "#27ae60" : "#c0392b";
  });

  document.getElementById("cart-apply-promo").addEventListener("click", () => {
    applyPromoCode(document.getElementById("cart-promo-input").value);
  });

  // Drawers (Cart & Wishlist)
  document.getElementById("nav-cart-btn").addEventListener("click", () => {
    closeDrawers();
    document.getElementById("cart-drawer").classList.add("open");
    document.getElementById("cart-overlay").classList.add("open");
  });

  document.getElementById("nav-wishlist-btn").addEventListener("click", () => {
    closeDrawers();
    document.getElementById("wishlist-drawer").classList.add("open");
    document.getElementById("wishlist-overlay").classList.add("open");
  });

  document.getElementById("close-cart-btn").addEventListener("click", closeDrawers);
  document.getElementById("cart-overlay").addEventListener("click", closeDrawers);
  document.getElementById("close-wishlist-btn").addEventListener("click", closeDrawers);
  document.getElementById("wishlist-overlay").addEventListener("click", closeDrawers);

  // Checkout Proceed & Submit
  document.getElementById("proceed-checkout-btn").addEventListener("click", () => {
    state.directBuyItem = null;
    openCheckoutModal();
  });

  document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const items = state.directBuyItem || state.cart;
    const { total } = calculateCartTotals(items);
    const orderId = "#CS-" + Math.floor(1000 + Math.random() * 9000);

    state.orders.unshift({
      id: orderId,
      date: new Date().toLocaleDateString("uz-UZ"),
      total,
      itemsCount: items.reduce((s, i) => s + i.qty, 0)
    });

    if (!state.directBuyItem) {
      state.cart = [];
    }
    state.directBuyItem = null;
    saveState();
    updateCartUI();
    updateProfileUI();

    document.getElementById("confirmed-order-id").textContent = orderId;
    document.getElementById("checkout-form-view").classList.add("hidden");
    document.getElementById("checkout-success-view").classList.remove("hidden");
  });

  // Profile Modal & Auth Tabs
  document.getElementById("nav-profile-btn").addEventListener("click", () => {
    updateProfileUI();
    openModal("profile-modal");
  });

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const isLogin = tab.dataset.authTab === "login";
      document.getElementById("login-form").classList.toggle("hidden", !isLogin);
      document.getElementById("register-form").classList.toggle("hidden", isLogin);
    });
  });

  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    state.user = {
      name: email.split("@")[0].toUpperCase(),
      email,
      phone: "+998 90 123 45 67"
    };
    saveState();
    updateProfileUI();
    showToast("Tizimga muvaffaqiyatli kirdingiz!");
  });

  document.getElementById("register-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.user = {
      name: document.getElementById("reg-name").value,
      email: document.getElementById("reg-email").value,
      phone: document.getElementById("reg-phone").value
    };
    saveState();
    updateProfileUI();
    showToast("Ro'yxatdan o'tish yakunlandi!");
  });

  document.getElementById("edit-profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.user.name = document.getElementById("edit-name").value;
    state.user.email = document.getElementById("edit-email").value;
    state.user.phone = document.getElementById("edit-phone").value;
    saveState();
    updateProfileUI();
    showToast("Profil ma'lumotlari yangilandi!");
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    state.user = null;
    saveState();
    updateProfileUI();
    showToast("Tizimdan chiqdingiz");
  });

  document.querySelectorAll(".p-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".p-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      document.querySelectorAll(".p-tab-content").forEach((c) => c.classList.add("hidden"));
      document.getElementById(`ptab-${tab.dataset.ptab}`).classList.remove("hidden");
    });
  });

  // Close Modals
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Clear Recently Viewed
  document.getElementById("clear-recent-btn").addEventListener("click", () => {
    state.recent = [];
    saveState();
    renderRecentlyViewed();
  });

  // Mobile Hamburger Menu
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const navLinks = document.getElementById("nav-links");
  hamburgerBtn.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-open");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("mobile-open"));
  });

  // Scroll Effects, Active Nav & Scroll to Top
  const scrollTopBtn = document.getElementById("scroll-top-btn");
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
    scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Scroll Reveal Observer
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right").forEach((el) => {
    revealObserver.observe(el);
  });
});