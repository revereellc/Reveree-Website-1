/* ============================================
   Reveree — Shared Behaviors
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  initDropdowns();
  initMobileMenu();
  initSearchBars();
  initToast();
});

/* ---------- Desktop dropdowns ---------- */
function initDropdowns() {
  const navItems = document.querySelectorAll(".nav-bar > .container > .nav-links > .nav-item, .nav-links > .nav-item");

  document.querySelectorAll(".nav-links .nav-item").forEach(item => {
    const trigger = item.querySelector(".nav-link");
    if (!trigger || !item.querySelector(".dropdown")) return;

    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".nav-links .nav-item.open").forEach(other => {
        if (other !== item) other.classList.remove("open");
      });
      item.classList.toggle("open", !isOpen);
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-links .nav-item")) {
      document.querySelectorAll(".nav-links .nav-item.open").forEach(item => item.classList.remove("open"));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".nav-item.open").forEach(item => item.classList.remove("open"));
    }
  });
}

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const toggle = document.querySelector(".mobile-toggle");
  const menu = document.querySelector(".mobile-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
  });

  menu.querySelectorAll(".nav-item").forEach(item => {
    const trigger = item.querySelector(".nav-link");
    if (!trigger || !item.querySelector(".dropdown")) return;
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      item.classList.toggle("open");
    });
  });
}

/* ---------- Search bars (typable + autocomplete + popular links) ---------- */
function initSearchBars() {
  document.querySelectorAll(".search-form").forEach(form => {
    const input = form.querySelector("input[type='search'], input[type='text']");
    const wrap = form.closest(".search-wrap");
    const suggestionsBox = wrap ? wrap.querySelector(".search-suggestions") : null;

    // Submit -> go to services page with query
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      submitSearch(input.value);
    });

    if (!input || !suggestionsBox) return;

    let activeIndex = -1;

    input.addEventListener("input", () => {
      const query = input.value.trim().toLowerCase();
      activeIndex = -1;
      if (query.length === 0) {
        suggestionsBox.classList.remove("open");
        suggestionsBox.innerHTML = "";
        return;
      }
      const matches = REVEREE_SEARCH_INDEX.filter(item =>
        item.label.toLowerCase().includes(query)
      ).slice(0, 8);

      renderSuggestions(suggestionsBox, matches, query);
    });

    input.addEventListener("keydown", (e) => {
      const items = suggestionsBox.querySelectorAll("a");
      if (!suggestionsBox.classList.contains("open") || items.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % items.length;
        updateActive(items, activeIndex);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + items.length) % items.length;
        updateActive(items, activeIndex);
      } else if (e.key === "Enter") {
        if (activeIndex >= 0 && items[activeIndex]) {
          e.preventDefault();
          window.location.href = items[activeIndex].getAttribute("href");
        }
      } else if (e.key === "Escape") {
        suggestionsBox.classList.remove("open");
      }
    });

    document.addEventListener("click", (e) => {
      if (!form.contains(e.target)) {
        suggestionsBox.classList.remove("open");
      }
    });

    input.addEventListener("focus", () => {
      if (suggestionsBox.innerHTML.trim() && input.value.trim().length > 0) {
        suggestionsBox.classList.add("open");
      }
    });
  });

  // Popular-tag links and any element with data-search
  document.querySelectorAll("[data-search]").forEach(el => {
    el.addEventListener("click", (e) => {
      const url = el.getAttribute("href");
      if (url && url !== "#") return; // already a real link
      e.preventDefault();
      submitSearch(el.dataset.search);
    });
  });
}

function updateActive(items, activeIndex) {
  items.forEach((it, i) => it.classList.toggle("active", i === activeIndex));
  if (items[activeIndex]) items[activeIndex].scrollIntoView({ block: "nearest" });
}

function renderSuggestions(box, matches, query) {
  if (matches.length === 0) {
    box.innerHTML = `<div class="no-results">No matches for "${escapeHtml(query)}" — try Web Development, Yoga, or Spanish</div>`;
    box.classList.add("open");
    return;
  }
  box.innerHTML = matches.map(item => `
    <a href="${item.url}">
      <span class="tag-emoji">${reveereIcon(item.icon, "sm")}</span>
      <span>${highlightMatch(item.label, query)}</span>
    </a>
  `).join("");
  box.classList.add("open");
}

function highlightMatch(label, query) {
  const idx = label.toLowerCase().indexOf(query);
  if (idx === -1) return escapeHtml(label);
  return (
    escapeHtml(label.slice(0, idx)) +
    "<strong>" + escapeHtml(label.slice(idx, idx + query.length)) + "</strong>" +
    escapeHtml(label.slice(idx + query.length))
  );
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function submitSearch(query) {
  const q = (query || "").trim();
  const params = q ? `?q=${encodeURIComponent(q)}` : "";
  window.location.href = `services.html${params}`;
}

/* ---------- Toast helper ---------- */
function initToast() {
  window.reveereToast = function (message) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };
}
