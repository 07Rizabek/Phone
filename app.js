(() => {
  const K = {
    cart: "techzone_cart_v1",
    fav: "techzone_fav_v1",
    user: "techzone_user_v1",
    draft: "techzone_draft_v1",
    bonusUse: "techzone_bonus_use_v1"
  };

  const TASK = { games: "Для игр", photo: "Для фото", study: "Для учебы", work: "Для работы" };
  const fmt = new Intl.NumberFormat("ru-RU");

  const p = (n) => `${fmt.format(Math.round(n || 0))} руб.`;
  const js = (k, fallback) => {
    try {
      const raw = localStorage.getItem(k);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  };
  const sw = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  };

  const svg = (label, c1, c2, c3) => {
    const code = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${c1}'/><stop offset='100%' stop-color='${c2}'/></linearGradient><radialGradient id='r' cx='70%' cy='20%' r='60%'><stop offset='0%' stop-color='${c3}' stop-opacity='.65'/><stop offset='100%' stop-color='${c3}' stop-opacity='0'/></radialGradient></defs><rect width='600' height='600' fill='url(#g)'/><circle cx='430' cy='120' r='180' fill='url(#r)'/><rect x='180' y='55' width='240' height='490' rx='34' fill='rgba(3,3,8,.95)' stroke='rgba(255,255,255,.2)' stroke-width='6'/><rect x='198' y='92' width='204' height='404' rx='19' fill='url(#g)'/><rect x='258' y='72' width='84' height='8' rx='4' fill='rgba(255,255,255,.68)'/><circle cx='300' cy='518' r='10' fill='rgba(255,255,255,.6)'/><text x='300' y='305' text-anchor='middle' fill='white' opacity='.88' font-size='31' font-family='Inter'>TechZone</text><text x='300' y='348' text-anchor='middle' fill='white' opacity='.72' font-size='20' font-family='Inter'>${label}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(code)}`;
  };

  const gallery = (name, pal) => [svg(`${name} Front`, pal[0], pal[1], pal[2]), svg(`${name} Back`, pal[1], "#120a1f", pal[0]), svg(`${name} Angle`, pal[2], pal[0], pal[1])];

  const phones = [
    { id: "nova-x9", name: "TechZone Nova X9 Pro", brand: "TechZone", memory: 512, camera: 200, price: 129990, oldPrice: 139990, tasks: ["games", "photo", "work"], credit0: true, badge: "Лучший для игр", rel: "2026-01-20", pop: 99, hist: [149990, 145990, 141990, 137990, 133990, 129990], specs: { Дисплей: "6.8\" AMOLED 144Hz", Процессор: "TZ Quantum 3", Память: "512 ГБ / 16 ГБ", Камера: "200 МП", Аккумулятор: "5600 мАч", Зарядка: "120W" }, reviews: [{ a: "Илья К.", r: 5, t: "120 FPS в играх без просадок." }, { a: "Диана М.", r: 5, t: "Экран и звук очень премиальные." }, { a: "Роман П.", r: 4, t: "Зарядка реально быстрая." }], images: gallery("Nova X9", ["#8f45ff", "#662bd2", "#ba7aff"]) },
    { id: "photomax-8", name: "Pixelis PhotoMax 8", brand: "Pixelis", memory: 256, camera: 180, price: 99990, oldPrice: 109990, tasks: ["photo", "work"], credit0: true, badge: "Лучший для фото", rel: "2025-12-14", pop: 92, hist: [119990, 115990, 112990, 108990, 104990, 99990], specs: { Дисплей: "6.7\" OLED 120Hz", Процессор: "PixelCore P2", Память: "256 ГБ / 12 ГБ", Камера: "180 МП + OIS", Аккумулятор: "5000 мАч", Зарядка: "90W" }, reviews: [{ a: "Алина Т.", r: 5, t: "Ночные фото на уровне флагманов." }, { a: "Максим В.", r: 4, t: "Отличный стабилизатор видео." }, { a: "Олег С.", r: 5, t: "Лучший для контента." }], images: gallery("PhotoMax", ["#7a56ff", "#4c2db8", "#ab79ff"]) },
    { id: "s26", name: "Samsung Galaxy S26", brand: "Samsung", memory: 256, camera: 108, price: 109990, oldPrice: 119990, tasks: ["games", "photo", "work"], credit0: true, badge: "Баланс флагмана", rel: "2026-01-30", pop: 95, hist: [123990, 121990, 118990, 115990, 112990, 109990], specs: { Дисплей: "6.7\" AMOLED 120Hz", Процессор: "Exynos Z6", Память: "256 ГБ / 12 ГБ", Камера: "108 МП", Аккумулятор: "5100 мАч", Зарядка: "65W" }, reviews: [{ a: "Денис Р.", r: 5, t: "Сильный во всех задачах." }, { a: "Мария Е.", r: 4, t: "Автономность на день+" }, { a: "Никита Ш.", r: 5, t: "Экран отличный." }], images: gallery("Galaxy S26", ["#5f57ff", "#3b2fb2", "#8c7fff"]) },
    { id: "iphone15", name: "Apple iPhone 15 Pro", brand: "Apple", memory: 256, camera: 96, price: 124990, oldPrice: 132990, tasks: ["photo", "work", "study"], credit0: false, badge: "Премиум выбор", rel: "2025-10-08", pop: 94, hist: [139990, 136990, 133990, 129990, 126990, 124990], specs: { Дисплей: "6.1\" 120Hz", Процессор: "A19 Pro", Память: "256 ГБ", Камера: "48 МП", Аккумулятор: "4600 мАч", Зарядка: "35W" }, reviews: [{ a: "Артур Ф.", r: 5, t: "Очень стабильный смартфон." }, { a: "Жанна И.", r: 4, t: "Компактный и удобный." }, { a: "Виктор Л.", r: 5, t: "Для работы отлично." }], images: gallery("iPhone15", ["#5663d0", "#2c377b", "#9387ea"]) },
    { id: "turbo5", name: "Xiaomi Redmi Turbo 5", brand: "Xiaomi", memory: 256, camera: 64, price: 56990, oldPrice: 62990, tasks: ["games", "study"], credit0: true, badge: "Лучший в бюджете", rel: "2025-11-03", pop: 90, hist: [69990, 66990, 63990, 60990, 58990, 56990], specs: { Дисплей: "6.67\" OLED 144Hz", Процессор: "Snapdragon T5", Память: "256 ГБ / 12 ГБ", Камера: "64 МП", Аккумулятор: "5200 мАч", Зарядка: "67W" }, reviews: [{ a: "Егор Н.", r: 5, t: "Мощный за свою цену." }, { a: "Полина Д.", r: 4, t: "Для учебы супер." }, { a: "Глеб А.", r: 4, t: "Хорошая автономность." }], images: gallery("Turbo 5", ["#965fff", "#6f45d8", "#ba8cff"]) },
    { id: "work12", name: "OnePlus Work 12", brand: "OnePlus", memory: 512, camera: 80, price: 78990, oldPrice: 85990, tasks: ["work", "study"], credit0: true, badge: "Оптимален для работы", rel: "2025-09-18", pop: 87, hist: [89990, 87990, 85990, 82990, 80990, 78990], specs: { Дисплей: "6.73\" LTPO 120Hz", Процессор: "Snapdragon W12", Память: "512 ГБ / 12 ГБ", Камера: "80 МП", Аккумулятор: "5400 мАч", Зарядка: "100W" }, reviews: [{ a: "Кирилл Ж.", r: 5, t: "Отличная многозадачность." }, { a: "Влада Ч.", r: 4, t: "Комфортный в работе." }, { a: "Степан О.", r: 4, t: "Стабильный аппарат." }], images: gallery("Work 12", ["#6f43e9", "#4f309d", "#ad8cff"]) }
  ];

  const defUser = {
    points: 2450,
    bonusHistory: [
      { date: "2026-02-03", action: "Начисление за заказ #TZ-910253", points: 760 },
      { date: "2026-01-29", action: "Списание при оплате", points: -350 },
      { date: "2026-01-16", action: "Бонус за отзыв", points: 120 },
      { date: "2026-01-08", action: "Начисление за заказ #TZ-903117", points: 540 }
    ],
    referral: { code: "serik-techzone-74", invited: 18, paidUsers: 11, earnings: 15800 },
    orders: [
      { id: "TZ-910253", date: "2026-02-03", total: 75990, status: "Доставлен" },
      { id: "TZ-903117", date: "2026-01-08", total: 53990, status: "Доставлен" }
    ],
    personal: { name: "Серик", phone: "+7 (700) 000-00-00", email: "serik@techzone.app", city: "Алматы" }
  };

  let user = (() => {
    const v = js(K.user, defUser);
    const merged = {
      points: Number.isFinite(v.points) ? v.points : defUser.points,
      bonusHistory: Array.isArray(v.bonusHistory) ? v.bonusHistory : [...defUser.bonusHistory],
      referral: { ...defUser.referral, ...(v.referral || {}) },
      orders: Array.isArray(v.orders) ? v.orders : [...defUser.orders],
      personal: { ...defUser.personal, ...(v.personal || {}) }
    };
    sw(K.user, merged);
    return merged;
  })();

  const gp = (id) => phones.find((x) => x.id === id);
  const fav = () => (Array.isArray(js(K.fav, [])) ? js(K.fav, []) : []);
  const setFav = (v) => sw(K.fav, v);
  const cart = () => {
    const c = js(K.cart, []);
    return Array.isArray(c) ? c.filter((i) => i && i.id && i.qty > 0).map((i) => ({ id: i.id, qty: Math.max(1, Math.min(9, Math.round(i.qty))) })) : [];
  };
  const setCart = (v) => {
    sw(K.cart, v);
    cartCount();
  };

  const toast = (t) => {
    let wrap = document.querySelector(".toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = t;
    wrap.appendChild(el);
    setTimeout(() => {
      el.remove();
      if (!wrap.childElementCount) wrap.remove();
    }, 2400);
  };

  const cartCount = () => {
    const n = cart().reduce((s, i) => s + i.qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => (el.textContent = String(n)));
  };

  const add = (id, qty = 1) => {
    const phone = gp(id);
    if (!phone) return;
    const c = cart();
    const ex = c.find((x) => x.id === id);
    if (ex) ex.qty = Math.min(9, ex.qty + qty);
    else c.push({ id, qty: Math.max(1, qty) });
    setCart(c);
    toast(`${phone.name} добавлен в корзину`);
  };

  const toggleFav = (id) => {
    const f = fav();
    const idx = f.indexOf(id);
    if (idx > -1) {
      f.splice(idx, 1);
      setFav(f);
      toast("Удалено из избранного");
      return false;
    }
    f.push(id);
    setFav(f);
    toast("Добавлено в избранное");
    return true;
  };

  const card = (ph) => {
    const a = document.createElement("article");
    a.className = "phone-card glass";
    const pills = ph.tasks.map((t) => `<span class="pill">${TASK[t] || t}</span>`).join(" ");
    a.innerHTML = `<div class="phone-media"><img src="${ph.images[0]}" alt="${ph.name}"></div><h3 class="phone-title">${ph.name}</h3><p class="phone-meta">${ph.brand} · ${ph.memory} ГБ · ${ph.camera} МП</p><div class="price-row"><span class="price">${p(ph.price)}</span><span class="old-price">${p(ph.oldPrice)}</span></div><div class="cta-row" style="margin-top:.6rem;"><span class="pill ${ph.credit0 ? "success" : "warn"}">${ph.credit0 ? "0% кредит" : "Рассрочка"}</span>${pills}</div><div class="card-actions"><a class="btn btn-ghost" href="pageItems.html?id=${ph.id}">Подробнее</a><button class="btn btn-soft" data-add-cart="${ph.id}">В корзину</button><button class="icon-btn ${fav().includes(ph.id) ? "active" : ""}" data-toggle-favorite="${ph.id}">&#9829;</button></div>`;
    return a;
  };

  const renderPhones = (box, list, txt = "По выбранным параметрам товаров нет.") => {
    if (!box) return;
    box.innerHTML = "";
    if (!list.length) {
      const e = document.createElement("article");
      e.className = "simple-card glass";
      e.innerHTML = `<h3>Нет результатов</h3><p>${txt}</p>`;
      box.appendChild(e);
      return;
    }
    list.forEach((ph) => box.appendChild(card(ph)));
  };
  const qp = () => new URLSearchParams(location.search);
  const activeNav = () => {
    const m = { home: "home", catalog: "catalog", item: "catalog", categories: "categories", credit: "credit", bonus: "bonus", referral: "referral", basket: "basket", order: "order", profile: "profile" };
    const key = m[document.body.dataset.page || ""];
    if (!key) return;
    const link = document.querySelector(`[data-nav='${key}']`);
    if (link) link.classList.add("active");
  };

  const menu = () => {
    const t = document.querySelector("[data-menu-toggle]");
    const n = document.querySelector("[data-main-nav]");
    if (!t || !n) return;
    t.addEventListener("click", () => n.classList.toggle("open"));
    n.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => n.classList.remove("open")));
  };

  const globalActions = () => {
    document.body.addEventListener("click", (e) => {
      const a = e.target.closest("[data-add-cart]");
      if (a) add(a.getAttribute("data-add-cart"));
      const f = e.target.closest("[data-toggle-favorite]");
      if (f) {
        const on = toggleFav(f.getAttribute("data-toggle-favorite"));
        f.classList.toggle("active", on);
        if (document.body.dataset.page === "profile") initProfile();
      }
    });
  };

  const initHome = () => {
    renderPhones(document.getElementById("popularGrid"), [...phones].sort((a, b) => b.pop - a.pop).slice(0, 4));
    const revBox = document.getElementById("homeReviews");
    if (!revBox) return;
    const rows = phones.flatMap((ph) => ph.reviews.map((r) => ({ ...r, m: ph.name }))).sort((a, b) => b.r - a.r).slice(0, 3);
    revBox.innerHTML = "";
    rows.forEach((r) => {
      const c = document.createElement("article");
      c.className = "review-card glass";
      c.innerHTML = `<h3>${r.a} · ${"?".repeat(r.r)}</h3><p>${r.t}</p><p><strong>${r.m}</strong></p>`;
      revBox.appendChild(c);
    });
  };

  const initCatalog = () => {
    const box = document.getElementById("catalogGrid");
    if (!box) return;
    const minI = document.getElementById("priceMin");
    const maxI = document.getElementById("priceMax");
    const minV = document.getElementById("priceMinValue");
    const maxV = document.getElementById("priceMaxValue");
    const bI = document.getElementById("brandFilter");
    const mI = document.getElementById("memoryFilter");
    const cI = document.getElementById("cameraFilter");
    const tI = document.getElementById("taskFilter");
    const sI = document.getElementById("sortFilter");
    const count = document.getElementById("catalogCount");

    const prices = phones.map((x) => x.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);

    [minI, maxI].forEach((i) => {
      i.min = String(min);
      i.max = String(max);
    });
    minI.value = String(min);
    maxI.value = String(max);

    [...new Set(phones.map((x) => x.brand))].forEach((br) => {
      const o = document.createElement("option");
      o.value = br;
      o.textContent = br;
      bI.appendChild(o);
    });

    const taskParam = qp().get("task");
    if (taskParam && TASK[taskParam]) tI.value = taskParam;

    const sync = (w) => {
      let mn = +minI.value;
      let mx = +maxI.value;
      if (w === "min" && mn > mx) maxI.value = String((mx = mn));
      if (w === "max" && mx < mn) minI.value = String((mn = mx));
      minV.textContent = p(mn);
      maxV.textContent = p(mx);
    };

    const apply = () => {
      sync();
      const mn = +minI.value;
      const mx = +maxI.value;
      const br = bI.value;
      const mem = +mI.value || 0;
      const cam = +cI.value || 0;
      const tk = tI.value;
      const s = sI.value;

      const out = phones.filter((ph) => !(ph.price < mn || ph.price > mx || (br && ph.brand !== br) || (mem && ph.memory < mem) || (cam && ph.camera < cam) || (tk && !ph.tasks.includes(tk))));
      if (s === "popular") out.sort((a, b) => b.pop - a.pop);
      if (s === "new") out.sort((a, b) => new Date(b.rel) - new Date(a.rel));
      if (s === "cheaper") out.sort((a, b) => a.price - b.price);
      if (s === "expensive") out.sort((a, b) => b.price - a.price);
      count.textContent = `Найдено: ${out.length}`;
      renderPhones(box, out);
    };

    sync();
    apply();
    [minI, maxI].forEach((i) => i.addEventListener("input", (e) => { sync(e.target.id === "priceMin" ? "min" : "max"); apply(); }));
    [bI, mI, cI, tI, sI].forEach((i) => i.addEventListener("change", apply));
    document.getElementById("resetFilters").addEventListener("click", () => {
      bI.value = "";
      mI.value = "";
      cI.value = "";
      tI.value = "";
      sI.value = "popular";
      minI.value = String(min);
      maxI.value = String(max);
      apply();
    });
  };

  let chart = null;
  let chartFallbackResize = null;

  const clearPriceChart = () => {
    if (chart && chart.destroy) chart.destroy();
    chart = null;
    if (chartFallbackResize) {
      window.removeEventListener("resize", chartFallbackResize);
      chartFallbackResize = null;
    }
  };

  const drawPriceChartFallback = (canvas, history) => {
    const ctx = canvas.getContext("2d");
    if (!ctx || !Array.isArray(history) || !history.length) return;

    const labels = ["Сен", "Окт", "Ноя", "Дек", "Янв", "Фев"];
    const values = history.map((n) => (+n || 0));
    const min = Math.min(...values);
    const max = Math.max(...values);
    const spread = Math.max(max - min, 1);
    const rows = 4;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(280, Math.round(rect.width || canvas.clientWidth || 320));
      const height = Math.max(210, Math.round(rect.height || canvas.clientHeight || 230));
      const dpr = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const pad = { top: 16, right: 12, bottom: 28, left: 44 };
      const plotW = width - pad.left - pad.right;
      const plotH = height - pad.top - pad.bottom;

      ctx.font = '12px "Poppins", sans-serif';
      ctx.textBaseline = "middle";
      ctx.strokeStyle = "rgba(219,180,255,.16)";
      ctx.fillStyle = "#c5b5de";

      for (let row = 0; row <= rows; row += 1) {
        const y = pad.top + (plotH / rows) * row;
        const val = max - (spread / rows) * row;
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(width - pad.right, y);
        ctx.stroke();
        ctx.fillText(`${Math.round(val / 1000)}k`, 6, y);
      }

      labels.forEach((label, idx) => {
        const x = pad.left + (plotW / Math.max(values.length - 1, 1)) * idx;
        ctx.fillText(label, x - 12, height - 10);
      });

      const gradient = ctx.createLinearGradient(0, pad.top, 0, height - pad.bottom);
      gradient.addColorStop(0, "rgba(193,120,255,.28)");
      gradient.addColorStop(1, "rgba(193,120,255,.04)");

      ctx.beginPath();
      values.forEach((val, idx) => {
        const x = pad.left + (plotW / Math.max(values.length - 1, 1)) * idx;
        const y = pad.top + ((max - val) / spread) * plotH;
        if (!idx) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.lineTo(width - pad.right, height - pad.bottom);
      ctx.lineTo(pad.left, height - pad.bottom);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.beginPath();
      values.forEach((val, idx) => {
        const x = pad.left + (plotW / Math.max(values.length - 1, 1)) * idx;
        const y = pad.top + ((max - val) / spread) * plotH;
        if (!idx) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = "#c178ff";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    };

    draw();
    chartFallbackResize = draw;
    window.addEventListener("resize", chartFallbackResize);
  };

  const initItem = () => {
    const nm = document.getElementById("productName");
    if (!nm) return;
    const id = qp().get("id") || phones[0].id;
    const ph = gp(id) || phones[0];

    document.getElementById("productBadge").textContent = ph.badge;
    nm.textContent = ph.name;
    document.getElementById("productPrice").textContent = p(ph.price);
    document.getElementById("productOldPrice").textContent = p(ph.oldPrice);
    document.getElementById("productRating").textContent = `Рейтинг покупателей: ${(ph.reviews.reduce((s, r) => s + r.r, 0) / ph.reviews.length).toFixed(1)}/5`;
    document.getElementById("productTaskTags").innerHTML = ph.tasks.map((t) => `<span class="pill">${TASK[t]}</span>`).join(" ");

    const main = document.getElementById("mainProductImage");
    const track = document.getElementById("thumbTrack");
    main.src = ph.images[0];
    track.innerHTML = "";
    ph.images.forEach((im, i) => {
      const b = document.createElement("button");
      b.className = `thumb-btn ${i === 0 ? "active" : ""}`;
      b.innerHTML = `<img src="${im}" alt="${ph.name} ${i + 1}">`;
      b.addEventListener("click", () => {
        main.src = im;
        track.querySelectorAll(".thumb-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
      });
      track.appendChild(b);
    });

    document.getElementById("productSpecs").innerHTML = Object.entries(ph.specs).map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join("");

    document.getElementById("buyNowBtn").addEventListener("click", () => {
      add(ph.id);
      location.href = "basket.html";
    });
    document.getElementById("creditBtn").addEventListener("click", () => (location.href = `credit.html?id=${ph.id}&price=${ph.price}`));

    const fb = document.getElementById("favoriteBtn");
    fb.classList.toggle("active", fav().includes(ph.id));
    fb.addEventListener("click", () => fb.classList.toggle("active", toggleFav(ph.id)));

    const rev = document.getElementById("productReviews");
    rev.innerHTML = "";
    ph.reviews.forEach((r) => {
      const c = document.createElement("article");
      c.className = "review-card glass";
      c.innerHTML = `<h3>${r.a} · ${"?".repeat(r.r)}</h3><p>${r.t}</p>`;
      rev.appendChild(c);
    });

    const cmp = phones.filter((x) => x.id !== ph.id).map((x) => ({ ...x, s: Math.abs(x.price - ph.price) + Math.abs(x.camera - ph.camera) * 100 })).sort((a, b) => a.s - b.s).slice(0, 3);
    document.getElementById("comparisonBody").innerHTML = cmp.map((x) => `<tr><td>${x.name}</td><td>${p(x.price)}</td><td>${x.camera} МП</td><td>${x.memory} ГБ</td><td><a href="pageItems.html?id=${x.id}">Открыть</a></td></tr>`).join("");

    const mI = document.getElementById("creditMonths");
    const dI = document.getElementById("creditDownPayment");
    const rI = document.getElementById("creditRate");
    const out = document.getElementById("monthlyPayment");
    dI.max = String(ph.price);
    dI.value = String(Math.round(ph.price * 0.1));
    const clampNum = (val, min, max) => Math.min(max, Math.max(min, val));
    const calc = () => {
      const months = clampNum(+mI.value || 0, +mI.min || 1, +mI.max || 36);
      const down = clampNum(+dI.value || 0, +dI.min || 0, ph.price);
      mI.value = String(months);
      dI.value = String(down);
      const rate = Math.max(0, +rI.value || 0) / 100 / 12;
      const body = Math.max(ph.price - down, 0);
      const monthly = rate ? (body * rate) / (1 - Math.pow(1 + rate, -months)) : body / months;
      out.textContent = p(monthly || 0);
    };
    [mI, dI, rI].forEach((i) => {
      i.addEventListener("input", calc);
      i.addEventListener("change", calc);
    });
    calc();

    const canvas = document.getElementById("priceChart");
    const fbk = document.getElementById("priceChartFallback");
    if (fbk) fbk.classList.add("hidden");
    clearPriceChart();

    if (canvas && window.Chart && canvas.getContext("2d")) {
      chart = new window.Chart(canvas.getContext("2d"), {
        type: "line",
        data: { labels: ["Сен", "Окт", "Ноя", "Дек", "Янв", "Фев"], datasets: [{ label: "Цена", data: ph.hist, borderColor: "#c178ff", backgroundColor: "rgba(193,120,255,.18)", fill: true, tension: .26, borderWidth: 2.5 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: "#f4ebff" } } }, scales: { x: { ticks: { color: "#c5b5de" }, grid: { color: "rgba(219,180,255,.12)" } }, y: { ticks: { color: "#c5b5de", callback: (v) => `${Math.round(v / 1000)}k` }, grid: { color: "rgba(219,180,255,.12)" } } } }
      });
    } else if (canvas) {
      drawPriceChartFallback(canvas, ph.hist);
      if (fbk) {
        fbk.classList.remove("hidden");
        fbk.textContent = "Показан упрощенный график: Chart.js недоступен.";
      }
    }
  };

  const initCategories = () => {
    const box = document.getElementById("categoryGrid");
    if (!box) return;
    const arr = [
      { k: "games", i: "", t: "Для игр", d: "Максимальная производительность и экран 120/144Hz." },
      { k: "photo", i: "", t: "Для фото", d: "Камеры с OIS, ночной режим и чистая цветопередача." },
      { k: "study", i: "", t: "Для учебы", d: "Долгая автономность и оптимальная цена." },
      { k: "work", i: "", t: "Для работы", d: "Память, стабильность и удобная многозадачность." }
    ];
    box.innerHTML = "";
    arr.forEach((c) => {
      const top = phones.filter((ph) => ph.tasks.includes(c.k)).sort((a, b) => b.pop - a.pop)[0];
      const el = document.createElement("article");
      el.className = "category-card glass";
      el.innerHTML = `<span class="pill">${c.i} ${c.t}</span><h3 style="margin-top:.65rem;">${c.t}</h3><p>${c.d}</p><p style="margin-top:.65rem;"><strong>Хит:</strong> ${top ? top.name : "Скоро"}</p><a class="btn btn-neon" href="catalog.html?task=${c.k}">Открыть подборку</a>`;
      box.appendChild(el);
    });
  };

  const loanPay = (sum, down, months, annual) => {
    const body = Math.max(0, sum - down);
    if (!body) return 0;
    const rate = annual / 100 / 12;
    return rate ? (body * rate) / (1 - Math.pow(1 + rate, -months)) : body / months;
  };

  const initCredit = () => {
    const amount = document.getElementById("creditAmount");
    if (!amount) return;
    const down = document.getElementById("creditInitial");
    const months = document.getElementById("creditMonthsGlobal");
    const annual = document.getElementById("creditAnnualRate");
    const monthly = document.getElementById("creditMonthlyOut");
    const overpay = document.getElementById("creditOverpayOut");
    const q = qp();
    const pr = +q.get("price");
    if (pr) {
      amount.value = String(pr);
      down.value = String(Math.round(pr * 0.1));
    }
    const clampNum = (val, min, max) => Math.min(max, Math.max(min, val));
    const upd = () => {
      const sum = Math.max(0, +amount.value || 0);
      down.max = String(sum);
      const d = clampNum(+down.value || 0, 0, sum);
      const m = clampNum(+months.value || 0, +months.min || 1, +months.max || 60);
      const a = clampNum(+annual.value || 0, 0, +annual.max || 100);
      down.value = String(d);
      months.value = String(m);
      annual.value = String(a);
      const mon = loanPay(sum, d, m, a);
      const total = mon * m;
      const ov = Math.max(total - Math.max(sum - d, 0), 0);
      monthly.textContent = p(mon);
      overpay.textContent = p(ov);
    };
    [amount, down, months, annual].forEach((i) => {
      i.addEventListener("input", upd);
      i.addEventListener("change", upd);
    });
    upd();
  };
  const initBonus = () => {
    const bal = document.getElementById("bonusBalance");
    if (!bal) return;
    bal.textContent = fmt.format(user.points);
    const tb = document.getElementById("bonusHistoryBody");
    tb.innerHTML = "";
    user.bonusHistory.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).forEach((x) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${x.date}</td><td>${x.action}</td><td class="${x.points >= 0 ? "status-ok" : "status-danger"}">${x.points > 0 ? "+" : ""}${x.points}</td>`;
      tb.appendChild(tr);
    });
    const sum = document.getElementById("bonusPurchaseAmount");
    const hint = document.getElementById("bonusUsageHint");
    const upd = () => {
      const s = Math.max(0, +sum.value || 0);
      const can = Math.min(Math.floor(s * 0.25), user.points);
      hint.textContent = `Можно списать до ${fmt.format(can)} бонусов (до 25% суммы).`;
    };
    sum.addEventListener("input", upd);
    upd();
  };

  const initReferral = () => {
    const inp = document.getElementById("refLink");
    if (!inp) return;
    const r = user.referral;
    const link = `https://techzone.example/r/${r.code}`;
    inp.value = link;
    document.getElementById("refEarned").textContent = p(r.earnings);
    document.getElementById("refInvited").textContent = String(r.invited);
    document.getElementById("refPaid").textContent = String(r.paidUsers);
    document.getElementById("refConversion").textContent = `${r.invited ? Math.round((r.paidUsers / r.invited) * 100) : 0}%`;
    document.getElementById("copyRefLink").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(link);
      } catch {
        inp.select();
        document.execCommand("copy");
      }
      toast("Реферальная ссылка скопирована");
    });
  };

  const initBasket = () => {
    const box = document.getElementById("basketItems");
    if (!box) return;
    const empty = document.getElementById("basketEmpty");
    const sub = document.getElementById("basketSubtotal");
    const bon = document.getElementById("basketBonus");
    const total = document.getElementById("basketTotal");
    const bIn = document.getElementById("bonusUseInput");
    const bHint = document.getElementById("bonusHint");
    document.getElementById("availableBonuses").textContent = fmt.format(user.points);

    const sumCart = (c) => c.reduce((s, it) => {
      const ph = gp(it.id);
      return ph ? s + ph.price * it.qty : s;
    }, 0);

    const render = () => {
      const c = cart();
      box.innerHTML = "";
      if (!c.length) {
        empty.classList.remove("hidden");
        sub.textContent = p(0);
        bon.textContent = p(0);
        total.textContent = p(0);
        bHint.textContent = "Добавьте товары, чтобы применить бонусы.";
        return;
      }
      empty.classList.add("hidden");

      c.forEach((it) => {
        const ph = gp(it.id);
        if (!ph) return;
        const row = document.createElement("article");
        row.className = "basket-item";
        row.innerHTML = `<img src="${ph.images[0]}" alt="${ph.name}"><div><h3 style="margin:0;font-size:1rem;">${ph.name}</h3><p class="phone-meta">${ph.memory} ГБ · ${ph.camera} МП</p><div class="qty-controls"><button class="qty-btn" data-qty="-1" data-id="${ph.id}">-</button><strong>${it.qty}</strong><button class="qty-btn" data-qty="1" data-id="${ph.id}">+</button><button class="icon-btn" data-rm="${ph.id}">Удалить</button></div></div><strong>${p(ph.price * it.qty)}</strong>`;
        box.appendChild(row);
      });

      const subtotal = sumCart(c);
      const maxBonus = Math.min(user.points, Math.floor(subtotal * 0.25));
      const saved = +js(K.bonusUse, 0);
      const used = Math.max(0, Math.min(maxBonus, +(bIn.value || saved || 0)));
      bIn.max = String(maxBonus);
      bIn.value = String(used);
      sub.textContent = p(subtotal);
      bon.textContent = `-${p(used)}`;
      total.textContent = p(Math.max(subtotal - used, 0));
      bHint.textContent = `Доступно к списанию до ${fmt.format(maxBonus)} бонусов.`;
      sw(K.bonusUse, used);
    };

    box.addEventListener("click", (e) => {
      const q = e.target.closest("[data-qty]");
      if (q) {
        const id = q.getAttribute("data-id");
        const d = +q.getAttribute("data-qty");
        const c = cart();
        const it = c.find((x) => x.id === id);
        if (!it) return;
        it.qty += d;
        if (it.qty <= 0) c.splice(c.indexOf(it), 1);
        setCart(c);
        render();
      }
      const rm = e.target.closest("[data-rm]");
      if (rm) {
        setCart(cart().filter((x) => x.id !== rm.getAttribute("data-rm")));
        render();
      }
    });

    document.getElementById("applyBonuses").addEventListener("click", () => {
      const c = cart();
      const max = Math.min(user.points, Math.floor(sumCart(c) * 0.25));
      let val = +bIn.value || 0;
      if (val > max) {
        val = max;
        bIn.value = String(val);
        toast("Сумма бонусов скорректирована по лимиту");
      }
      if (val < 0) val = 0;
      sw(K.bonusUse, val);
      render();
    });

    bIn.addEventListener("input", render);

    document.getElementById("goCheckout").addEventListener("click", () => {
      const c = cart();
      if (!c.length) {
        toast("Корзина пуста");
        return;
      }
      const subtotal = sumCart(c);
      const bonusUsed = Math.max(0, Math.min(Math.floor(subtotal * 0.25), user.points, +js(K.bonusUse, 0)));
      sw(K.draft, { items: c, subtotal, bonusUsed, total: Math.max(subtotal - bonusUsed, 0), createdAt: new Date().toISOString() });
      location.href = "Order.html";
    });

    render();
  };

  const initOrder = () => {
    const form = document.getElementById("orderForm");
    if (!form) return;
    const list = document.getElementById("orderItems");
    const sEl = document.getElementById("orderSubtotal");
    const bEl = document.getElementById("orderBonus");
    const tEl = document.getElementById("orderTotal");
    const msg = document.getElementById("orderMessage");
    const d = js(K.draft, null);
    const items = d && Array.isArray(d.items) ? d.items : cart();

    const summary = () => {
      list.innerHTML = "";
      if (!items.length) {
        list.innerHTML = "<li>Корзина пуста. Добавьте товары из каталога.</li>";
        sEl.textContent = p(0);
        bEl.textContent = p(0);
        tEl.textContent = p(0);
        return { subtotal: 0, bonus: 0, total: 0 };
      }
      const subtotal = items.reduce((s, it) => {
        const ph = gp(it.id);
        if (!ph) return s;
        const li = document.createElement("li");
        li.innerHTML = `<span>${ph.name} ? ${it.qty}</span><strong>${p(ph.price * it.qty)}</strong>`;
        list.appendChild(li);
        return s + ph.price * it.qty;
      }, 0);
      const rawBonus = d ? +(d.bonusUsed || 0) : +js(K.bonusUse, 0);
      const bonus = Math.max(0, Math.min(rawBonus, user.points, Math.floor(subtotal * 0.25)));
      const total = Math.max(subtotal - bonus, 0);
      sEl.textContent = p(subtotal);
      bEl.textContent = `-${p(bonus)}`;
      tEl.textContent = p(total);
      return { subtotal, bonus, total };
    };

    let sum = summary();

    document.getElementById("customerName").value = user.personal.name || "";
    document.getElementById("customerPhone").value = user.personal.phone || "";
    document.getElementById("customerEmail").value = user.personal.email || "";
    document.getElementById("customerCity").value = user.personal.city || "";

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!items.length) {
        toast("Добавьте товары в корзину");
        return;
      }
      const fd = new FormData(form);
      const id = `TZ-${String(Date.now()).slice(-6)}`;
      const today = new Date().toISOString().slice(0, 10);
      const earn = Math.floor(sum.total * 0.03);
      user.orders.unshift({ id, date: today, total: sum.total, status: "Принят", delivery: fd.get("delivery"), payment: fd.get("payment") });
      if (sum.bonus > 0) {
        user.points = Math.max(0, user.points - sum.bonus);
        user.bonusHistory.unshift({ date: today, action: `Списание при заказе ${id}`, points: -sum.bonus });
      }
      user.points += earn;
      user.bonusHistory.unshift({ date: today, action: `Начисление за заказ ${id}`, points: earn });
      user.personal = {
        name: String(document.getElementById("customerName").value),
        phone: String(document.getElementById("customerPhone").value),
        email: String(document.getElementById("customerEmail").value),
        city: String(document.getElementById("customerCity").value)
      };
      sw(K.user, user);
      sw(K.cart, []);
      sw(K.draft, null);
      sw(K.bonusUse, 0);
      cartCount();
      msg.classList.remove("hidden");
      msg.innerHTML = `<strong>Заказ ${id} подтвержден.</strong><br>Начислено бонусов: +${earn}. Статус: принят в обработку.`;
      form.reset();
      sum = summary();
      toast("Заказ успешно оформлен");
    });
  };

  const initProfile = () => {
    const form = document.getElementById("profileForm");
    if (!form) return;
    document.getElementById("profilePoints").textContent = fmt.format(user.points);
    document.getElementById("profileRefEarned").textContent = p(user.referral.earnings);
    document.getElementById("profileRefInvited").textContent = String(user.referral.invited);
    document.getElementById("profileName").value = user.personal.name || "";
    document.getElementById("profilePhone").value = user.personal.phone || "";
    document.getElementById("profileEmail").value = user.personal.email || "";
    document.getElementById("profileCity").value = user.personal.city || "";

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      user.personal = {
        name: String(document.getElementById("profileName").value),
        phone: String(document.getElementById("profilePhone").value),
        email: String(document.getElementById("profileEmail").value),
        city: String(document.getElementById("profileCity").value)
      };
      sw(K.user, user);
      toast("Профиль обновлен");
    });

    const tbody = document.getElementById("profileOrders");
    tbody.innerHTML = user.orders.map((o) => `<tr><td>${o.id}</td><td>${o.date}</td><td>${p(o.total)}</td><td class="status-ok">${o.status}</td></tr>`).join("");

    const fbox = document.getElementById("profileFavorites");
    const list = fav().map((id) => gp(id)).filter(Boolean);
    fbox.innerHTML = "";
    if (!list.length) {
      const e = document.createElement("article");
      e.className = "simple-card glass";
      e.innerHTML = "<h3>Избранного пока нет</h3><p>Добавляйте модели из каталога, чтобы быстро вернуться к ним позже.</p>";
      fbox.appendChild(e);
      return;
    }
    list.forEach((ph) => fbox.appendChild(card(ph)));
  };

  const init = () => {
    menu();
    activeNav();
    cartCount();
    globalActions();
    const pg = document.body.dataset.page;
    if (pg === "home") initHome();
    if (pg === "catalog") initCatalog();
    if (pg === "item") initItem();
    if (pg === "categories") initCategories();
    if (pg === "credit") initCredit();
    if (pg === "bonus") initBonus();
    if (pg === "referral") initReferral();
    if (pg === "basket") initBasket();
    if (pg === "order") initOrder();
    if (pg === "profile") initProfile();
  };

  document.addEventListener("DOMContentLoaded", init);
})();


