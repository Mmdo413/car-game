
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

// وضعیت اولیه بازی
const state = {
    balance: 100000,
    cars: [],
    loading: true,
    error: null
};

// نمایش صفحه‌ها
function showPage(pageName) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    document.querySelectorAll(".bottom-nav button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    tg?.HapticFeedback?.selectionChanged();
}

// تبدیل CSV به خودروها
function parseCSV(text) {
    const lines = text.trim().split(/\r?\n/);

    if (lines.length < 2) return [];

    const headers = lines[0]
        .replace(/^\uFEFF/, "")
        .split(",")
        .map(h => h.trim());

    return lines.slice(1).map(line => {
        const values = line.split(",");
        const car = {};

        headers.forEach((header, index) => {
            car[header] = (values[index] || "").trim();
        });

        return car;
    }).filter(car => car.car_id && car.display_name);
}

// خواندن کاتالوگ خودروها
async function loadCars() {
    try {
        state.loading = true;

        const response = await fetch("./cars.csv");

        if (!response.ok) {
            throw new Error("فایل cars.csv پیدا نشد.");
        }

        const csvText = await response.text();

        state.cars = parseCSV(csvText);

        if (!state.cars.length) {
            throw new Error("خودرویی در کاتالوگ پیدا نشد.");
        }

        console.log("Cars loaded:", state.cars.length);

        renderMarket();

    } catch (error) {
        console.error(error);
        state.error = error.message;
        renderMarket();
    } finally {
        state.loading = false;
    }
}

// نمایش خودروها در بازار
function renderMarket() {
    const marketPage = document.getElementById("market");

    if (!marketPage) return;

    let container = document.getElementById("car-catalog");

    if (!container) {
        container = document.createElement("div");
        container.id = "car-catalog";
        container.className = "car-catalog";

        marketPage.appendChild(container);
    }

    if (state.loading) {
        container.innerHTML = "<p>در حال بارگذاری خودروها...</p>";
        return;
    }

    if (state.error) {
        container.innerHTML = `<p>${escapeHTML(state.error)}</p>`;
        return;
    }

    container.innerHTML = `
        <div class="catalog-header">
            <h2>بازار خودرو</h2>
            <span>${state.cars.length} خودرو</span>
        </div>

        <input
            id="car-search"
            type="search"
            placeholder="جستجوی برند یا مدل خودرو..."
        >

        <div id="car-list"></div>
    `;

    document.getElementById("car-search")
        .addEventListener("input", event => {
            renderCarList(event.target.value);
        });

    renderCarList();
}

// جلوگیری از تزریق HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// نمایش فهرست خودروها
function renderCarList(search = "") {
    const list = document.getElementById("car-list");

    if (!list) return;

    const query = search.trim().toLowerCase();

    const filteredCars = state.cars.filter(car => {
        const searchable = [
            car.make,
            car.model,
            car.display_name,
            car.generation,
            car.model_year_start,
            car.model_year_end
        ].join(" ").toLowerCase();

        return searchable.includes(query);
    });

    if (!filteredCars.length) {
        list.innerHTML = "<p>خودرویی پیدا نشد.</p>";
        return;
    }

    list.innerHTML = filteredCars.slice(0, 100).map(car => `
        <article class="car-card">
            <div class="car-card-info">
                <h3>${escapeHTML(car.display_name)}</h3>
                <p>${escapeHTML(car.make)} ${escapeHTML(car.model)}</p>
                <p>
                    نسل: ${escapeHTML(car.generation || "نامشخص")}
                </p>
                <p>
                    سال:
                    ${escapeHTML(car.model_year_start || "?")}
                    تا
                    ${escapeHTML(car.model_year_end || "?")}
                </p>
                <span class="car-rarity">
                    ${escapeHTML(car.rarity || "نامشخص")}
                </span>
            </div>
        </article>
    `).join("");
}

// راه‌اندازی
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-page]").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });
    });

    showPage("home");
    loadCars();
});
