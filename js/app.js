
"use strict";

const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

const pages = {
    garage: {
        title: "🚘 گاراژ من",
        description: "خودروهای شخصی تو در این قسمت نمایش داده می‌شوند."
    },
    showroom: {
        title: "🏢 نمایشگاه من",
        description: "مدیریت خودروهای آماده فروش."
    },
    auction: {
        title: "🔨 مزایده",
        description: "در مزایده‌های خودرو شرکت کن."
    },
    profile: {
        title: "👤 پروفایل",
        description: "اطلاعات حساب و آمار فعالیت تو."
    },
    bank: {
        title: "🏦 بانک",
        description: "مدیریت دارایی‌های مالی بازی."
    }
};

const cars = [
    { brand: "Toyota", name: "Land Cruiser 300", year: 2026, category: "suv", price: 180000, icon: "🚙" },
    { brand: "Mercedes-Benz", name: "S-Class", year: 2025, category: "luxury", price: 150000, icon: "🚘" },
    { brand: "Nissan", name: "Patrol", year: 2026, category: "suv", price: 130000, icon: "🚙" },
    { brand: "Porsche", name: "911 Carrera", year: 2025, category: "sport", price: 140000, icon: "🏎️" },
    { brand: "BMW", name: "M5", year: 2025, category: "sport", price: 125000, icon: "🏎️" },
    { brand: "Cadillac", name: "Escalade", year: 2026, category: "luxury", price: 160000, icon: "🚙" }
];

const $ = id => document.getElementById(id);

function openPage(pageName) {
    $("home-page").style.display = "none";
    $("sub-page").style.display = "block";

    if (pageName === "market") {
        $("market-page").style.display = "block";
        $("normal-page").style.display = "none";
        renderCars();
    } else {
        const page = pages[pageName];

        if (!page) return;

        $("market-page").style.display = "none";
        $("normal-page").style.display = "block";
        $("page-title").textContent = page.title;
        $("page-description").textContent = page.description;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    tg?.HapticFeedback?.impactOccurred("light");
}

function goHome() {
    $("sub-page").style.display = "none";
    $("home-page").style.display = "block";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCars() {
    const list = $("market-list");

    const search = $("car-search").value.trim().toLowerCase();
    const filter = $("car-filter").value;

    const filtered = cars.filter(car => {
        const matchesSearch =
            car.brand.toLowerCase().includes(search) ||
            car.name.toLowerCase().includes(search) ||
            String(car.year).includes(search);

        const matchesFilter =
            filter === "all" || car.category === filter;

        return matchesSearch && matchesFilter;
    });

    if (filtered.length === 0) {
        list.innerHTML = '<div class="empty-market">خودرویی پیدا نشد.</div>';
        return;
    }

    list.innerHTML = filtered.map(car => `
        <article class="car-card">
            <div class="car-image">${car.icon}</div>
            <div class="car-info">
                <span class="car-brand">${car.brand}</span>
                <h3>${car.name}</h3>
                <span class="car-year">مدل ${car.year}</span>
                <strong class="car-price">
                    $ ${car.price.toLocaleString("en-US")}
                </strong>
                <button class="car-button" data-car-index="${cars.indexOf(car)}">
                    مشاهده خودرو
                </button>
            </div>
        </article>
    `).join("");
}

function showCarDetails(index) {
    const car = cars[index];

    if (!car) return;

    alert(
        `${car.brand} ${car.name}\n` +
        `مدل: ${car.year}\n` +
        `قیمت نمایشی: $${car.price.toLocaleString("en-US")}\n\n` +
        "این خودرو فعلاً نمونه آزمایشی است."
    );
}

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll("[data-page]").forEach(button => {
        button.addEventListener("click", () => {
            openPage(button.dataset.page);
        });
    });

    $("back-button").addEventListener("click", goHome);

    $("car-search").addEventListener("input", renderCars);

    $("car-filter").addEventListener("change", renderCars);

    $("market-list").addEventListener("click", event => {
        const button = event.target.closest("[data-car-index]");

        if (button) {
            showCarDetails(Number(button.dataset.carIndex));
        }
    });

    $("home-page").style.display = "block";
    $("sub-page").style.display = "none";
});
