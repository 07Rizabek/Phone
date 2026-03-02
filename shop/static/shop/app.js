(() => {
  const fmt = new Intl.NumberFormat("ru-RU");
  const p = (n) => `${fmt.format(Math.round(n || 0))} руб.`;

  const menu = () => {
    const toggle = document.querySelector("[data-menu-toggle]");
    const nav = document.querySelector("[data-main-nav]");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => nav.classList.remove("open"));
    });
  };

  const clampNum = (val, min, max) => Math.min(max, Math.max(min, val));

  const loanPay = (sum, down, months, annual) => {
    const body = Math.max(0, sum - down);
    if (!body) return 0;
    const rate = annual / 100 / 12;
    return rate ? (body * rate) / (1 - Math.pow(1 + rate, -months)) : body / months;
  };

  const initCreditPage = () => {
    const amount = document.getElementById("creditAmount");
    if (!amount) return;
    const down = document.getElementById("creditInitial");
    const months = document.getElementById("creditMonthsGlobal");
    const annual = document.getElementById("creditAnnualRate");
    const monthly = document.getElementById("creditMonthlyOut");
    const overpay = document.getElementById("creditOverpayOut");

    const update = () => {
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

    [amount, down, months, annual].forEach((el) => {
      el.addEventListener("input", update);
      el.addEventListener("change", update);
    });
    update();
  };

  const initProductPage = () => {
    const mainImage = document.getElementById("mainProductImage");
    const thumbs = document.querySelectorAll("#thumbTrack .thumb-btn");
    if (mainImage && thumbs.length) {
      thumbs.forEach((btn) => {
        btn.addEventListener("click", () => {
          const img = btn.querySelector("img");
          if (!img) return;
          mainImage.src = img.src;
          thumbs.forEach((item) => item.classList.remove("active"));
          btn.classList.add("active");
        });
      });
    }

    const priceRaw = document.getElementById("product-price");
    const monthsInput = document.getElementById("creditMonths");
    const downInput = document.getElementById("creditDownPayment");
    const rateInput = document.getElementById("creditRate");
    const monthlyOut = document.getElementById("monthlyPayment");
    if (priceRaw && monthsInput && downInput && rateInput && monthlyOut) {
      let productPrice = 0;
      try {
        productPrice = +JSON.parse(priceRaw.textContent || "0");
      } catch {
        productPrice = 0;
      }
      downInput.max = String(productPrice);
      downInput.value = String(Math.round(productPrice * 0.1));

      const calc = () => {
        const months = clampNum(+monthsInput.value || 0, +monthsInput.min || 1, +monthsInput.max || 36);
        const down = clampNum(+downInput.value || 0, +downInput.min || 0, productPrice);
        const rate = Math.max(0, +rateInput.value || 0) / 100 / 12;
        monthsInput.value = String(months);
        downInput.value = String(down);
        const body = Math.max(productPrice - down, 0);
        const monthly = rate ? (body * rate) / (1 - Math.pow(1 + rate, -months)) : body / months;
        monthlyOut.textContent = p(monthly || 0);
      };

      [monthsInput, downInput, rateInput].forEach((el) => {
        el.addEventListener("input", calc);
        el.addEventListener("change", calc);
      });
      calc();
    }

    const chartCanvas = document.getElementById("priceChart");
    if (!chartCanvas) return;
    const labelsRaw = document.getElementById("price-labels");
    const valuesRaw = document.getElementById("price-values");
    if (!labelsRaw || !valuesRaw || !window.Chart) return;
    let labels = [];
    let values = [];
    try {
      labels = JSON.parse(labelsRaw.textContent || "[]");
      values = JSON.parse(valuesRaw.textContent || "[]");
    } catch {
      labels = [];
      values = [];
    }
    if (!labels.length || !values.length) return;

    new window.Chart(chartCanvas.getContext("2d"), {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Цена",
            data: values,
            borderColor: "#c178ff",
            backgroundColor: "rgba(193,120,255,.18)",
            fill: true,
            tension: 0.26,
            borderWidth: 2.5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: "#f4ebff" } },
        },
        scales: {
          x: {
            ticks: { color: "#c5b5de" },
            grid: { color: "rgba(219,180,255,.12)" },
          },
          y: {
            ticks: {
              color: "#c5b5de",
              callback: (v) => `${Math.round(v / 1000)}k`,
            },
            grid: { color: "rgba(219,180,255,.12)" },
          },
        },
      },
    });
  };

  const initReferralPage = () => {
    const btn = document.getElementById("copyRefLink");
    const input = document.getElementById("refLink");
    if (!btn || !input) return;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(input.value);
      } catch {
        input.select();
        document.execCommand("copy");
      }
      btn.textContent = "Скопировано";
      window.setTimeout(() => {
        btn.textContent = "Скопировать ссылку";
      }, 1600);
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    menu();
    initCreditPage();
    initProductPage();
    initReferralPage();
  });
})();
