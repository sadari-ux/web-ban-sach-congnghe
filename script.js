// =============================
// Dữ liệu mẫu & cấu hình
// =============================

const SAMPLE_BOOKS = [
  {
    id: "b1",
    title: "Clean Code - Mã Sạch Cho Lập Trình Viên",
    author: "Robert C. Martin",
    category: "Lập trình",
    tags: ["best practice", "code quality", "OOP"],
    price: 320000,
    rating: 4.8,
    ratingCount: 420,
    inStock: true,
    publishedAt: "2008-08-01",
    description:
      "Cuốn sách kinh điển về cách viết mã rõ ràng, dễ bảo trì, giúp các lập trình viên phát triển như một craftsman thực thụ.",
    relatedIds: ["b2", "b3"],
    cover:
      "https://placehold.co/160x220/050715/38f9ff?text=Clean+Code",
  },
  {
    id: "b2",
    title: "Clean Architecture - Kiến Trúc Phần Mềm Sạch",
    author: "Robert C. Martin",
    category: "Kiến trúc hệ thống",
    tags: ["architecture", "best practice"],
    price: 350000,
    rating: 4.7,
    ratingCount: 260,
    inStock: true,
    publishedAt: "2017-09-20",
    description:
      "Giới thiệu những nguyên tắc thiết kế kiến trúc hệ thống linh hoạt, dễ mở rộng, dễ kiểm thử và bền vững theo thời gian.",
    relatedIds: ["b1", "b4"],
    cover:
      "https://placehold.co/160x220/050715/38f9ff?text=Clean+Architecture",
  },
  {
    id: "b3",
    title: "Design Patterns - Elements of Reusable Object-Oriented Software",
    author: "Gamma, Helm, Johnson, Vlissides",
    category: "Kiến trúc hệ thống",
    tags: ["patterns", "OOP"],
    price: 420000,
    rating: 4.6,
    ratingCount: 310,
    inStock: false,
    publishedAt: "1994-10-31",
    description:
      "Tổng hợp các mẫu thiết kế hướng đối tượng kinh điển, nền tảng cho thiết kế phần mềm hiện đại.",
    relatedIds: ["b1", "b2"],
    cover:
      "https://placehold.co/160x220/050715/38f9ff?text=Design+Patterns",
  },
  {
    id: "b4",
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt, David Thomas",
    category: "Tư duy & nghề nghiệp",
    tags: ["career", "mindset"],
    price: 310000,
    rating: 4.9,
    ratingCount: 510,
    inStock: true,
    publishedAt: "1999-10-30",
    description:
      "Những lời khuyên thực tế, sắc bén cho lập trình viên hiện đại về cách làm việc hiệu quả và phát triển sự nghiệp.",
    relatedIds: ["b1", "b5"],
    cover:
      "https://placehold.co/160x220/050715/38f9ff?text=Pragmatic+Programmer",
  },
  {
    id: "b5",
    title: "Deep Learning",
    author: "Ian Goodfellow, Yoshua Bengio, Aaron Courville",
    category: "Trí tuệ nhân tạo",
    tags: ["machine learning", "deep learning", "AI"],
    price: 890000,
    rating: 4.5,
    ratingCount: 180,
    inStock: false,
    publishedAt: "2016-11-18",
    description:
      "Cuốn sách toàn diện về deep learning, bao gồm nền tảng toán học, thuật toán và các kiến trúc mạng nơ-ron hiện đại.",
    relatedIds: ["b6"],
    cover:
      "https://placehold.co/160x220/050715/38f9ff?text=Deep+Learning",
  },
  {
    id: "b6",
    title: "Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow",
    author: "Aurélien Géron",
    category: "Trí tuệ nhân tạo",
    tags: ["machine learning", "tensorflow", "practical"],
    price: 650000,
    rating: 4.7,
    ratingCount: 340,
    inStock: true,
    publishedAt: "2019-10-15",
    description:
      "Hướng dẫn thực hành xây dựng các mô hình machine learning và deep learning với thư viện phổ biến.",
    relatedIds: ["b5"],
    cover:
      "https://placehold.co/160x220/050715/38f9ff?text=Hands-On+ML",
  },
  {
    id: "b7",
    title: "Kubernetes Up & Running",
    author: "Brendan Burns, Joe Beda, Kelsey Hightower",
    category: "DevOps & Cloud",
    tags: ["kubernetes", "cloud native"],
    price: 540000,
    rating: 4.4,
    ratingCount: 150,
    inStock: true,
    publishedAt: "2019-11-01",
    description:
      "Giới thiệu và hướng dẫn triển khai ứng dụng trên Kubernetes, nền tảng orchestration container phổ biến nhất hiện nay.",
    relatedIds: ["b8"],
    cover:
      "https://placehold.co/160x220/050715/38f9ff?text=Kubernetes",
  },
  {
    id: "b8",
    title: "Site Reliability Engineering",
    author: "Google SRE Team",
    category: "DevOps & Cloud",
    tags: ["SRE", "scalability", "reliability"],
    price: 720000,
    rating: 4.6,
    ratingCount: 210,
    inStock: false,
    publishedAt: "2016-03-23",
    description:
      "Triết lý và thực hành SRE (Site Reliability Engineering) của Google, nền tảng cho vận hành hệ thống quy mô lớn.",
    relatedIds: ["b7"],
    cover:
      "https://placehold.co/160x220/050715/38f9ff?text=SRE",
  },
];

const COUPONS = {
  TECH10: { type: "percent", value: 10, label: "Giảm 10% tổng đơn" },
  AI20: { type: "percent", value: 20, label: "Giảm 20% cho sách AI", category: "Trí tuệ nhân tạo" },
  FREESHIP: { type: "fixed", value: 30000, label: "Giảm 30.000₫ (mô phỏng freeship)" },
};

const STORAGE_KEYS = {
  USERS: "techbook_users",
  CURRENT_USER: "techbook_current_user",
  CART: "techbook_cart",
  WISHLIST: "techbook_wishlist",
  REVIEWS: "techbook_reviews",
  COUPON: "techbook_coupon",
};

// =============================
// State
// =============================

let state = {
  books: SAMPLE_BOOKS,
  search: "",
  filters: {
    category: "",
    priceMin: "",
    priceMax: "",
    stock: "",
    sort: "",
  },
  cart: [],
  wishlist: [],
  currentUser: null,
  currentCoupon: null,
  currentDetailBookId: null,
  reviews: {}, // { bookId: [{user, rating, comment, createdAt}] }
  registerVerification: null, // { email, code }
  resetVerification: null, // { email, code }
};

// =============================
// Helpers chung
// =============================

const formatPrice = (value) =>
  value.toLocaleString("vi-VN", { style: "currency", currency: "VND" });

const loadFromStorage = () => {
  try {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");
    const currentUser =
      JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || "null") ??
      null;
    const cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || "[]");
    const wishlist = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.WISHLIST) || "[]"
    );
    const reviews = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.REVIEWS) || "{}"
    );
    const coupon = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.COUPON) || "null"
    );
    return { users, currentUser, cart, wishlist, reviews, coupon };
  } catch {
    return {
      users: [],
      currentUser: null,
      cart: [],
      wishlist: [],
      reviews: {},
      coupon: null,
    };
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
};

const byId = (id) => document.getElementById(id);

// =============================
// Khởi tạo
// =============================

document.addEventListener("DOMContentLoaded", () => {
  const stored = loadFromStorage();
  state.cart = stored.cart;
  state.wishlist = stored.wishlist;
  state.reviews = stored.reviews;
  state.currentCoupon = stored.coupon;
  state.currentUser = stored.currentUser;
  window.__techbook_users = stored.users; // giữ đơn giản

  initFilters();
  bindEvents();
  renderAll();
});

// =============================
// Khởi tạo bộ lọc
// =============================

function initFilters() {
  const categorySelect = byId("categoryFilter");
  const categories = [
    ...new Set(SAMPLE_BOOKS.map((b) => b.category)),
  ].sort();
  for (const cat of categories) {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categorySelect.appendChild(opt);
  }

  // cập nhật hero count
  byId("heroBookCount").textContent = `${SAMPLE_BOOKS.length}+`;
}

// =============================
// Lắng nghe sự kiện UI
// =============================

function bindEvents() {
  byId("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value.trim();
    renderBooks();
  });
  byId("searchBtn").addEventListener("click", () => {
    state.search = byId("searchInput").value.trim();
    renderBooks();
  });

  byId("categoryFilter").addEventListener("change", (e) => {
    state.filters.category = e.target.value;
    renderBooks();
  });
  byId("priceMin").addEventListener("change", (e) => {
    state.filters.priceMin = e.target.value;
    renderBooks();
  });
  byId("priceMax").addEventListener("change", (e) => {
    state.filters.priceMax = e.target.value;
    renderBooks();
  });
  byId("stockFilter").addEventListener("change", (e) => {
    state.filters.stock = e.target.value;
    renderBooks();
  });
  byId("sortSelect").addEventListener("change", (e) => {
    state.filters.sort = e.target.value;
    renderBooks();
  });
  byId("clearFiltersBtn").addEventListener("click", () => {
    state.search = "";
    state.filters = {
      category: "",
      priceMin: "",
      priceMax: "",
      stock: "",
      sort: "",
    };
    byId("searchInput").value = "";
    byId("categoryFilter").value = "";
    byId("priceMin").value = "";
    byId("priceMax").value = "";
    byId("stockFilter").value = "";
    byId("sortSelect").value = "";
    renderBooks();
  });

  // Auth buttons
  byId("loginBtn").addEventListener("click", () =>
    openModal("loginModal")
  );
  byId("registerBtn").addEventListener("click", () =>
    openModal("registerModal")
  );

  const loginToRegisterBtn = byId("loginToRegisterBtn");
  if (loginToRegisterBtn) {
    loginToRegisterBtn.addEventListener("click", () => {
      closeModal("loginModal");
      openModal("registerModal");
    });
  }

  document.querySelectorAll(".modal-close").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.modal));
  });

  byId("modalOverlay").addEventListener("click", () =>
    closeAllModals()
  );

  // Auth actions
  byId("doLoginBtn").addEventListener("click", handleLogin);
  byId("doRegisterBtn").addEventListener("click", handleRegister);
  byId("registerSendCodeBtn").addEventListener(
    "click",
    handleRegisterSendCode
  );
  byId("forgotPasswordBtn").addEventListener("click", () => {
    closeModal("loginModal");
    openModal("forgotModal");
  });
  byId("forgotSendCodeBtn").addEventListener(
    "click",
    handleForgotSendCode
  );
  byId("doForgotBtn").addEventListener("click", handleForgotPassword);

  // Cart & coupon
  byId("applyCouponBtn").addEventListener("click", handleApplyCoupon);
  byId("checkoutBtn").addEventListener("click", handleCheckout);

  // book detail close
  byId("closeDetailBtn").addEventListener("click", () => {
    state.currentDetailBookId = null;
    byId("bookDetailSection").classList.add("hidden");
  });
}

// =============================
// Modal helpers
// =============================

function openModal(id) {
  byId("modalOverlay").classList.add("show");
  byId(id).classList.add("show");
}

function closeModal(id) {
  byId(id).classList.remove("show");
  byId("modalOverlay").classList.remove("show");
}

function closeAllModals() {
  document.querySelectorAll(".modal").forEach((m) => m.classList.remove("show"));
  byId("modalOverlay").classList.remove("show");
}

// =============================
// Auth logic (giả lập)
// =============================

function handleLogin() {
  const usernameInput = byId("loginUsername").value.trim();
  const password = byId("loginPassword").value;
  const users = window.__techbook_users || [];

  const found = users.find(
    (u) =>
      (u.username && u.username === usernameInput) ||
      (!u.username && u.name === usernameInput)
  );
  if (!found) {
    alert("Không tìm thấy tài khoản với tên đăng nhập này.");
    return;
  }

  if (found.password !== password) {
    alert("Mật khẩu không đúng.");
    return;
  }

  state.currentUser = { email: found.email, name: found.name };
  saveToStorage(STORAGE_KEYS.CURRENT_USER, state.currentUser);
  updateUserUI();
  closeModal("loginModal");
}

function handleRegister() {
  const username = byId("registerUsername").value.trim();
  const email = byId("registerEmail").value.trim().toLowerCase();
  const password = byId("registerPassword").value;
  const codeInput = byId("registerCodeInput").value.trim();

  if (!username || !email || !password) {
    alert("Vui lòng nhập đầy đủ tên tài khoản, email và mật khẩu.");
    return;
  }

  if (!state.registerVerification || state.registerVerification.email !== email) {
    alert("Vui lòng bấm 'Gửi mã' để nhận mã xác nhận email trước.");
    return;
  }

  if (!codeInput || codeInput !== state.registerVerification.code) {
    alert("Mã xác nhận email không đúng.");
    return;
  }

  const users = window.__techbook_users || [];
  if (users.some((u) => u.username === username)) {
    alert("Tên tài khoản đã được sử dụng, vui lòng chọn tên khác.");
    return;
  }
  if (users.some((u) => u.email === email)) {
    alert("Email đã được đăng ký.");
    return;
  }

  const newUser = { name: username, username, email, password };
  users.push(newUser);
  window.__techbook_users = users;
  saveToStorage(STORAGE_KEYS.USERS, users);

  state.currentUser = { email, name: username };
  saveToStorage(STORAGE_KEYS.CURRENT_USER, state.currentUser);
  updateUserUI();
  closeModal("registerModal");
}

function handleRegisterSendCode() {
  const email = byId("registerEmail").value.trim().toLowerCase();
  if (!email) {
    alert("Vui lòng nhập email trước khi gửi mã.");
    return;
  }
  if (!email.includes("@")) {
    alert("Email không hợp lệ.");
    return;
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));
  state.registerVerification = { email, code };
  byId("registerCodeGroup").classList.remove("hidden");

  alert(
    "Đây là demo, mã xác nhận đã 'được gửi' tới email của bạn.\nMã là: " +
      code
  );
}

function handleForgotPassword() {
  const email = byId("forgotEmail").value.trim().toLowerCase();
  const codeInput = byId("forgotCodeInput").value.trim();
  const newPassword = byId("forgotNewPassword").value;
  const confirmPassword = byId("forgotConfirmPassword").value;

  if (
    !email ||
    !codeInput ||
    !newPassword ||
    !confirmPassword
  ) {
    alert("Vui lòng nhập đầy đủ email, mã xác nhận và mật khẩu mới.");
    return;
  }

  if (!state.resetVerification || state.resetVerification.email !== email) {
    alert("Vui lòng bấm 'Gửi mã' để nhận mã xác nhận trước.");
    return;
  }

  if (codeInput !== state.resetVerification.code) {
    alert("Mã xác nhận không đúng.");
    return;
  }

  if (newPassword !== confirmPassword) {
    alert("Mật khẩu nhập lại không khớp.");
    return;
  }

  const users = window.__techbook_users || [];
  const user = users.find((u) => u.email === email);
  if (!user) {
    alert("Không tìm thấy tài khoản với email này.");
    return;
  }

  user.password = newPassword;
  window.__techbook_users = users;
  saveToStorage(STORAGE_KEYS.USERS, users);

  alert("Đổi mật khẩu thành công. Bạn có thể đăng nhập với mật khẩu mới.");
  closeModal("forgotModal");
}

function handleForgotSendCode() {
  const email = byId("forgotEmail").value.trim().toLowerCase();
  if (!email) {
    alert("Vui lòng nhập email.");
    return;
  }

  const users = window.__techbook_users || [];
  const user = users.find((u) => u.email === email);
  if (!user) {
    alert("Không tìm thấy tài khoản với email này.");
    return;
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));
  state.resetVerification = { email, code };
  byId("forgotCodeGroup").classList.remove("hidden");
  byId("forgotNewPasswordGroup").classList.remove("hidden");

  alert(
    "Đây là demo, mã xác nhận đặt lại mật khẩu đã 'được gửi' tới email của bạn.\nMã là: " +
      code
  );
}

function updateUserUI() {
  const greeting = byId("userGreeting");
  if (state.currentUser) {
    greeting.textContent = `Xin chào, ${state.currentUser.name}`;
    byId("loginBtn").textContent = "Đăng xuất";
    byId("registerBtn").classList.add("hidden");
    byId("loginBtn").onclick = () => {
      if (confirm("Đăng xuất khỏi tài khoản hiện tại?")) {
        state.currentUser = null;
        saveToStorage(STORAGE_KEYS.CURRENT_USER, null);
        updateUserUI();
      }
    };
  } else {
    greeting.textContent = "Khách";
    byId("loginBtn").textContent = "Đăng nhập";
    byId("registerBtn").classList.remove("hidden");
    byId("loginBtn").onclick = () => openModal("loginModal");
  }
}

// =============================
// Lọc & sắp xếp sách
// =============================

function getFilteredBooks() {
  let books = [...state.books];

  if (state.search) {
    const s = state.search.toLowerCase();
    books = books.filter(
      (b) =>
        b.title.toLowerCase().includes(s) ||
        b.author.toLowerCase().includes(s) ||
        b.tags.some((t) => t.toLowerCase().includes(s))
    );
  }

  const { category, priceMin, priceMax, stock, sort } = state.filters;

  if (category) {
    books = books.filter((b) => b.category === category);
  }

  if (priceMin) {
    books = books.filter((b) => b.price >= Number(priceMin));
  }

  if (priceMax) {
    books = books.filter((b) => b.price <= Number(priceMax));
  }

  if (stock === "in") {
    books = books.filter((b) => b.inStock);
  } else if (stock === "out") {
    books = books.filter((b) => !b.inStock);
  }

  if (sort === "priceAsc") {
    books.sort((a, b) => a.price - b.price);
  } else if (sort === "priceDesc") {
    books.sort((a, b) => b.price - a.price);
  } else if (sort === "ratingDesc") {
    books.sort((a, b) => b.rating - a.rating);
  } else if (sort === "newest") {
    books.sort(
      (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
    );
  }

  return books;
}

// =============================
// Render tổng
// =============================

function renderAll() {
  updateUserUI();
  renderBooks();
  renderCart();
  renderWishlist();
  renderCouponMessage();
  renderRecentReviews();
}

// =============================
// Render danh sách sách
// =============================

function renderBooks() {
  const container = byId("booksGrid");
  container.innerHTML = "";

  const books = getFilteredBooks();
  byId("resultsCount").textContent = `${books.length} tựa sách`;

  if (!books.length) {
    const empty = document.createElement("div");
    empty.className = "muted small";
    empty.textContent = "Không tìm thấy sách phù hợp với bộ lọc.";
    container.appendChild(empty);
    return;
  }

  for (const book of books) {
    const card = document.createElement("div");
    card.className = "book-card";

    const top = document.createElement("div");
    top.className = "book-card-top";

    const coverWrap = document.createElement("div");
    coverWrap.className = "book-cover";
    if (book.cover) {
      const img = document.createElement("img");
      img.src = book.cover;
      img.alt = `Bìa sách ${book.title}`;
      coverWrap.appendChild(img);
    }

    const info = document.createElement("div");
    info.className = "book-info";

    const title = document.createElement("div");
    title.className = "book-title";
    title.textContent = book.title;

    const author = document.createElement("div");
    author.className = "book-author";
    author.textContent = book.author;

    const meta = document.createElement("div");
    meta.className = "book-meta";
    const price = document.createElement("span");
    price.className = "book-price";
    price.textContent = formatPrice(book.price);
    const badges = document.createElement("span");

    const stockBadge = document.createElement("span");
    stockBadge.className =
      "badge " + (book.inStock ? "in-stock" : "out-of-stock");
    stockBadge.textContent = book.inStock ? "Còn hàng" : "Hết hàng";

    const ratingBadge = document.createElement("span");
    ratingBadge.className = "badge rating";
    ratingBadge.textContent = `★ ${book.rating.toFixed(1)}`;

    badges.appendChild(stockBadge);
    badges.appendChild(ratingBadge);

    meta.appendChild(price);
    meta.appendChild(badges);

    info.appendChild(title);
    info.appendChild(author);
    info.appendChild(meta);

    top.appendChild(coverWrap);
    top.appendChild(info);

    const tags = document.createElement("div");
    tags.className = "book-tags";
    const catTag = document.createElement("span");
    catTag.className = "tag tag-category";
    catTag.textContent = book.category;
    tags.appendChild(catTag);
    for (const t of book.tags) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = t;
      tags.appendChild(tag);
    }

    const actions = document.createElement("div");
    actions.className = "book-actions";
    const detailBtn = document.createElement("button");
    detailBtn.className = "btn ghost";
    detailBtn.textContent = "Chi tiết";
    detailBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openBookDetail(book.id);
    });

    const mainBtn = document.createElement("button");
    if (book.inStock) {
      mainBtn.className = "btn primary";
      mainBtn.textContent = "Thêm vào giỏ";
      mainBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        addToCart(book.id);
      });
    } else {
      mainBtn.className = "btn secondary";
      mainBtn.textContent = "Thêm Wishlist";
      mainBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        addToWishlist(book.id);
      });
    }

    actions.appendChild(detailBtn);
    actions.appendChild(mainBtn);

    card.appendChild(top);
    card.appendChild(tags);
    card.appendChild(actions);

    card.addEventListener("click", () => openBookDetail(book.id));

    container.appendChild(card);
  }
}

// =============================
// Chi tiết sách, đánh giá, liên quan
// =============================

function openBookDetail(bookId) {
  const book = state.books.find((b) => b.id === bookId);
  if (!book) return;
  state.currentDetailBookId = bookId;

  const section = byId("bookDetailSection");
  const container = byId("bookDetailContent");
  section.classList.remove("hidden");
  section.scrollIntoView({ behavior: "smooth", block: "start" });
  container.innerHTML = "";

  const wrapper = document.createElement("div");

  const header = document.createElement("div");
  header.className = "book-detail-header";

  const main = document.createElement("div");
  main.className = "book-detail-main";

  const title = document.createElement("h3");
  title.className = "book-detail-title";
  title.textContent = book.title;

  const author = document.createElement("p");
  author.className = "book-detail-author";
  author.textContent = book.author;

  const meta = document.createElement("div");
  meta.className = "book-detail-meta";
  const price = document.createElement("span");
  price.className = "book-price";
  price.textContent = formatPrice(book.price);
  const stockBadge = document.createElement("span");
  stockBadge.className =
    "badge " + (book.inStock ? "in-stock" : "out-of-stock");
  stockBadge.textContent = book.inStock ? "Còn hàng" : "Hết hàng";
  const ratingBadge = document.createElement("span");
  ratingBadge.className = "badge rating";
  ratingBadge.textContent = `★ ${book.rating.toFixed(1)} (${book.ratingCount}+ đánh giá)`;

  meta.appendChild(price);
  meta.appendChild(stockBadge);
  meta.appendChild(ratingBadge);

  const desc = document.createElement("p");
  desc.className = "book-detail-desc";
  desc.textContent = book.description;

  const tags = document.createElement("div");
  tags.className = "book-tags";
  const catTag = document.createElement("span");
  catTag.className = "tag tag-category";
  catTag.textContent = book.category;
  tags.appendChild(catTag);
  for (const t of book.tags) {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = t;
    tags.appendChild(tag);
  }

  main.appendChild(title);
  main.appendChild(author);
  main.appendChild(meta);
  main.appendChild(desc);
  main.appendChild(tags);

  const side = document.createElement("div");
  side.className = "book-detail-side";

  if (book.cover) {
    const cover = document.createElement("div");
    cover.className = "book-detail-cover";
    const img = document.createElement("img");
    img.src = book.cover;
    img.alt = `Bìa sách ${book.title}`;
    cover.appendChild(img);
    side.appendChild(cover);
  }

  const addBtn = document.createElement("button");
  if (book.inStock) {
    addBtn.className = "btn primary";
    addBtn.textContent = "Thêm vào giỏ hàng";
    addBtn.addEventListener("click", () => addToCart(book.id));
  } else {
    addBtn.className = "btn secondary";
    addBtn.textContent = "Thêm vào wishlist (hết hàng)";
    addBtn.addEventListener("click", () => addToWishlist(book.id));
  }

  const label = document.createElement("div");
  label.className = "muted small";
  label.textContent = "Các thao tác sẽ được lưu tạm trên trình duyệt (demo).";

  side.appendChild(addBtn);
  side.appendChild(label);

  header.appendChild(main);
  header.appendChild(side);

  wrapper.appendChild(header);

  // related books
  const related = document.createElement("div");
  related.className = "related-books";
  const relatedLabel = document.createElement("span");
  relatedLabel.textContent = "Sách liên quan: ";
  related.appendChild(relatedLabel);

  if (book.relatedIds && book.relatedIds.length) {
    for (const id of book.relatedIds) {
      const rel = state.books.find((b) => b.id === id);
      if (!rel) continue;
      const pill = document.createElement("span");
      pill.className = "related-pill";
      pill.textContent = rel.title;
      pill.addEventListener("click", () => openBookDetail(rel.id));
      related.appendChild(pill);
    }
  } else {
    const text = document.createElement("span");
    text.className = "muted small";
    text.textContent = "Chưa có gợi ý.";
    related.appendChild(text);
  }

  wrapper.appendChild(related);

  // reviews
  const reviewsSection = document.createElement("div");
  reviewsSection.className = "reviews-section";

  const reviewTitle = document.createElement("div");
  reviewTitle.className = "small muted";
  reviewTitle.textContent = "Đánh giá & ý kiến cộng đồng";

  const reviewForm = document.createElement("div");
  reviewForm.className = "review-form";

  const ratingRow = document.createElement("div");
  ratingRow.className = "review-form-row";
  const ratingLabel = document.createElement("span");
  ratingLabel.className = "small";
  ratingLabel.textContent = "Đánh giá:";
  const stars = document.createElement("div");
  stars.className = "stars";

  let currentRating = 5;
  for (let i = 1; i <= 5; i++) {
    const s = document.createElement("span");
    s.className = "star active";
    s.textContent = "★";
    s.dataset.value = String(i);
    s.addEventListener("click", () => {
      currentRating = i;
      Array.from(stars.children).forEach((child) => {
        const val = Number(child.dataset.value);
        child.classList.toggle("active", val <= currentRating);
      });
    });
    stars.appendChild(s);
  }

  ratingRow.appendChild(ratingLabel);
  ratingRow.appendChild(stars);

  const commentField = document.createElement("div");
  commentField.className = "field";
  const commentLabel = document.createElement("span");
  commentLabel.textContent = "Ý kiến của bạn";
  const commentInput = document.createElement("textarea");
  commentInput.placeholder = "Chia sẻ cảm nhận, góp ý về cuốn sách này...";
  commentField.appendChild(commentLabel);
  commentField.appendChild(commentInput);

  const submitBtn = document.createElement("button");
  submitBtn.className = "btn ghost small";
  submitBtn.textContent = "Gửi đánh giá";
  submitBtn.addEventListener("click", () => {
    const text = commentInput.value.trim();
    if (!text) {
      alert("Vui lòng nhập nội dung đánh giá.");
      return;
    }
    addReview(book.id, currentRating, text);
    commentInput.value = "";
    currentRating = 5;
    Array.from(stars.children).forEach((child) => {
      const val = Number(child.dataset.value);
      child.classList.toggle("active", val <= currentRating);
    });
    renderBookReviews(book.id, reviewsList);
    renderRecentReviews();
  });

  reviewForm.appendChild(ratingRow);
  reviewForm.appendChild(commentField);
  reviewForm.appendChild(submitBtn);

  const reviewsList = document.createElement("ul");
  reviewsList.className = "reviews-list";
  renderBookReviews(book.id, reviewsList);

  reviewsSection.appendChild(reviewTitle);
  reviewsSection.appendChild(reviewForm);
  reviewsSection.appendChild(reviewsList);

  wrapper.appendChild(reviewsSection);

  container.appendChild(wrapper);
}

function addReview(bookId, rating, comment) {
  const now = new Date();
  const record = {
    user: state.currentUser ? state.currentUser.name : "Khách ẩn danh",
    rating,
    comment,
    createdAt: now.toISOString(),
  };

  if (!state.reviews[bookId]) {
    state.reviews[bookId] = [];
  }
  state.reviews[bookId].unshift(record);
  saveToStorage(STORAGE_KEYS.REVIEWS, state.reviews);
}

function renderBookReviews(bookId, container) {
  container.innerHTML = "";
  const list = state.reviews[bookId] || [];
  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "muted small";
    empty.textContent = "Chưa có đánh giá nào. Hãy là người đầu tiên!";
    container.appendChild(empty);
    return;
  }

  for (const r of list) {
    const li = document.createElement("li");
    const meta = document.createElement("div");
    meta.className = "review-meta";
    const user = document.createElement("span");
    user.textContent = `${r.user}`;
    const rating = document.createElement("span");
    rating.textContent = `★ ${r.rating}`;
    meta.appendChild(user);
    meta.appendChild(rating);

    const text = document.createElement("div");
    text.textContent = r.comment;

    li.appendChild(meta);
    li.appendChild(text);
    container.appendChild(li);
  }
}

function renderRecentReviews() {
  const container = byId("recentReviews");
  container.innerHTML = "";
  const all = [];
  for (const [bookId, reviews] of Object.entries(state.reviews)) {
    const book = state.books.find((b) => b.id === bookId);
    if (!book) continue;
    for (const r of reviews) {
      all.push({ book, ...r });
    }
  }

  all.sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  const recent = all.slice(0, 6);

  if (!recent.length) {
    const li = document.createElement("li");
    li.className = "muted small";
    li.textContent =
      "Chưa có đánh giá nào. Hãy mở chi tiết sách và gửi cảm nhận của bạn.";
    container.appendChild(li);
    return;
  }

  for (const r of recent) {
    const li = document.createElement("li");
    const title = document.createElement("div");
    title.className = "simple-list-title";
    title.textContent = r.book.title;

    const meta = document.createElement("div");
    meta.className = "simple-list-meta";
    meta.textContent = `${r.user} • ★ ${r.rating}`;

    const text = document.createElement("div");
    text.className = "small";
    text.textContent = r.comment.length > 80 ? r.comment.slice(0, 80) + "..." : r.comment;

    li.appendChild(title);
    li.appendChild(meta);
    li.appendChild(text);
    container.appendChild(li);
  }
}

// =============================
// Giỏ hàng
// =============================

function addToCart(bookId) {
  const book = state.books.find((b) => b.id === bookId);
  if (!book || !book.inStock) {
    alert("Sách hiện đang hết hàng, hãy thêm vào wishlist.");
    return;
  }
  const existing = state.cart.find((i) => i.bookId === bookId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ bookId, qty: 1 });
  }
  saveToStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function removeFromCart(bookId) {
  state.cart = state.cart.filter((i) => i.bookId !== bookId);
  saveToStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function changeCartQty(bookId, delta) {
  const item = state.cart.find((i) => i.bookId === bookId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.bookId !== bookId);
  }
  saveToStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function calcCartTotals() {
  let subtotal = 0;
  for (const item of state.cart) {
    const book = state.books.find((b) => b.id === item.bookId);
    if (!book) continue;
    subtotal += book.price * item.qty;
  }

  let discount = 0;
  if (state.currentCoupon) {
    const def = COUPONS[state.currentCoupon.code];
    if (def) {
      if (def.type === "percent") {
        if (def.category) {
          let categoryTotal = 0;
          for (const item of state.cart) {
            const book = state.books.find((b) => b.id === item.bookId);
            if (!book || book.category !== def.category) continue;
            categoryTotal += book.price * item.qty;
          }
          discount = (categoryTotal * def.value) / 100;
        } else {
          discount = (subtotal * def.value) / 100;
        }
      } else if (def.type === "fixed") {
        discount = def.value;
      }
    }
  }

  if (discount > subtotal) discount = subtotal;

  return { subtotal, discount, total: subtotal - discount };
}

function renderCart() {
  const container = byId("cartList");
  container.innerHTML = "";
  if (!state.cart.length) {
    const li = document.createElement("li");
    li.className = "cart-empty";
    li.textContent = "Giỏ hàng đang trống.";
    container.appendChild(li);
  } else {
    for (const item of state.cart) {
      const book = state.books.find((b) => b.id === item.bookId);
      if (!book) continue;
      const li = document.createElement("li");

      const title = document.createElement("div");
      title.className = "simple-list-title";
      title.textContent = book.title;

      const meta = document.createElement("div");
      meta.className = "simple-list-meta";
      meta.innerHTML = `<span>${book.author}</span><span>${formatPrice(
        book.price
      )}</span>`;

      const actions = document.createElement("div");
      actions.className = "cart-item-actions";
      const qty = document.createElement("div");
      qty.className = "cart-qty";
      const minus = document.createElement("button");
      minus.textContent = "−";
      minus.addEventListener("click", () =>
        changeCartQty(book.id, -1)
      );
      const plus = document.createElement("button");
      plus.textContent = "+";
      plus.addEventListener("click", () =>
        changeCartQty(book.id, 1)
      );
      const qtyText = document.createElement("span");
      qtyText.textContent = `x${item.qty}`;

      qty.appendChild(minus);
      qty.appendChild(qtyText);
      qty.appendChild(plus);

      const remove = document.createElement("span");
      remove.className = "cart-remove";
      remove.textContent = "Xóa";
      remove.addEventListener("click", () =>
        removeFromCart(book.id)
      );

      actions.appendChild(qty);
      actions.appendChild(remove);

      li.appendChild(title);
      li.appendChild(meta);
      li.appendChild(actions);
      container.appendChild(li);
    }
  }

  const { subtotal, discount, total } = calcCartTotals();
  byId("subtotalValue").textContent = formatPrice(subtotal);
  byId("discountValue").textContent = "- " + formatPrice(discount);
  byId("totalValue").textContent = formatPrice(total);
}

// =============================
// Wishlist (chỉ dành cho sách hết hàng)
// =============================

function addToWishlist(bookId) {
  const book = state.books.find((b) => b.id === bookId);
  if (!book) return;
  if (book.inStock) {
    alert("Sách đang còn hàng, bạn có thể thêm trực tiếp vào giỏ.");
    return;
  }
  if (!state.wishlist.includes(bookId)) {
    state.wishlist.push(bookId);
    saveToStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
  }
  renderWishlist();
}

function removeFromWishlist(bookId) {
  state.wishlist = state.wishlist.filter((id) => id !== bookId);
  saveToStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
  renderWishlist();
}

function renderWishlist() {
  const container = byId("wishlistList");
  container.innerHTML = "";
  const list = state.wishlist
    .map((id) => state.books.find((b) => b.id === id))
    .filter(Boolean);

  if (!list.length) {
    const li = document.createElement("li");
    li.className = "wishlist-empty";
    li.textContent =
      "Thêm các tựa sách hết hàng vào đây để theo dõi khi có lại.";
    container.appendChild(li);
    return;
  }

  for (const book of list) {
    const li = document.createElement("li");
    const title = document.createElement("div");
    title.className = "simple-list-title";
    title.textContent = book.title;

    const meta = document.createElement("div");
    meta.className = "simple-list-meta";
    meta.innerHTML = `<span>${book.author}</span><span>★ ${book.rating.toFixed(
      1
    )}</span>`;

    const actions = document.createElement("div");
    actions.className = "cart-item-actions";
    const badge = document.createElement("span");
    badge.className = "badge out-of-stock";
    badge.textContent = "Hết hàng";
    const remove = document.createElement("span");
    remove.className = "cart-remove";
    remove.textContent = "Xóa";
    remove.addEventListener("click", () =>
      removeFromWishlist(book.id)
    );

    actions.appendChild(badge);
    actions.appendChild(remove);

    li.appendChild(title);
    li.appendChild(meta);
    li.appendChild(actions);
    container.appendChild(li);
  }
}

// =============================
// Mã giảm giá
// =============================

function handleApplyCoupon() {
  const code = byId("couponInput").value.trim().toUpperCase();
  if (!code) {
    state.currentCoupon = null;
    saveToStorage(STORAGE_KEYS.COUPON, null);
    renderCouponMessage("Đã xóa mã giảm giá.", "success");
    renderCart();
    return;
  }

  const def = COUPONS[code];
  if (!def) {
    renderCouponMessage("Mã không hợp lệ.", "error");
    state.currentCoupon = null;
    saveToStorage(STORAGE_KEYS.COUPON, null);
    renderCart();
    return;
  }

  state.currentCoupon = { code };
  saveToStorage(STORAGE_KEYS.COUPON, state.currentCoupon);
  renderCouponMessage(def.label, "success");
  renderCart();
}

function renderCouponMessage(message, type) {
  const el = byId("couponMessage");
  if (!message) {
    if (state.currentCoupon) {
      const def = COUPONS[state.currentCoupon.code];
      if (def) {
        el.textContent = def.label;
        el.className = "coupon-message success";
        byId("couponInput").value = state.currentCoupon.code;
        return;
      }
    }
    el.textContent = "";
    el.className = "coupon-message";
    return;
  }
  el.textContent = message;
  el.className = "coupon-message " + type;
}

// =============================
// Thanh toán (demo)
// =============================

function handleCheckout() {
  if (!state.cart.length) {
    alert("Giỏ hàng đang trống.");
    return;
  }
  const { total } = calcCartTotals();
  alert(
    "Đây là thanh toán demo.\nTổng đơn hàng của bạn là: " +
      formatPrice(total) +
      "\nTrong bản thật, bạn sẽ được chuyển sang cổng thanh toán."
  );
}



