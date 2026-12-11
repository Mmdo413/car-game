
"use strict";

const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

// اطلاعات خودروها
// بعداً آدرس عکس واقعی هر خودرو را در فیلد image قرار می‌دهیم.
const cars = [
    {
        brand: "Toyota",
        name: "Land Cruiser 300",
        year: 2026,
        category: "suv",
        price: 180000,
        icon: "🚙",
        image: ""
    },
    {
        brand: "Mercedes-Benz",
        name: "S-Class",
        year: 2025,
        category: "luxury",
        price: 150000,
        icon: "🚘",
        image: ""
    },
    {
        brand: "Nissan",
        name: "Patrol",
        year: 2026,
        category: "suv",
        price: 130000,
        icon: "🚙",
        image: ""
    },
    {
        brand: "Porsche",
        name: "911 Carrera",
        year: 2025,
        category: "sport",
        price: 140000,
        icon: "🏎️",
        image: ""
    },
    {
        brand: "BMW",
        name: "M5",
        year: 2025,
        category: "sport",
        price: 125000,
        icon: "🏎️",
        image: ""
    },
    {
        brand: "Cadillac",
        name: "Escalade",
        year: 2026,
        category: "luxury",
        price: 160000,
        icon: "🚙",
        image: ""
    }
];

const pages = {
    garage: ["🚘 گاراژ من", "خودروهای شخصی تو در این قسمت نمایش داده می‌شوند."],
    showroom: ["🏢 نمایشگاه من", "خودروهای آماده فروش خودت را مدیریت کن."],
    auction: ["🔨 مزایده", "در مزایده‌های خودرو شرکت کن."],
    profile: ["👤 پروفایل", "اطلاعات حساب و آمار فعالیت تو."],
    bank: ["🏦 بانک", "مدیریت دارایی‌های مالی بازی."]
};

const $ = id => document.getElementById(id);

function showPage(name) {
    $("home-page").hidden = true;
    $("market-page").hidden = true;
    $("other-page").hidden = true;

    if (name === "market") {
        $("market-page").hidden = false;
        renderCars();
    } else {
        const page = pages[name];

        if (!page) return;

        $("other-page").hidden = false;
        $("other-icon").textContent = page[0].split(" ")[0];
        $("other-title").textContent = page[0];
        $("other-description").textContent = page[1];
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    tg?.HapticFeedback?.impactOccurred("light");
}

function goHome() {
    $("market-page").hidden = true;
    $("other-page").hidden = true;
    $("home-page").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCars() {
    const search = $("car-search").value.trim().toLowerCase();
    const category = $("car-filter").value;

    const filtered = cars.filter(car => {
        const matchesText =
            car.brand.toLowerCase().includes(search) ||
            car.name.toLowerCase().includes(search) ||
            String(car.year).includes(search);

        const matchesCategory =
            category === "all" || car.category === category;

        return matchesText && matchesCategory;
    });

    $("market-list").innerHTML = filtered.length
        ? filtered.map(car => {
            const index = cars.indexOf(car);

            const imageContent = car.image
                ? `<img
                    src="${car.image}"
                    alt="${car.brand} ${car.name}"
                    loading="lazy"
                    onerror="this.style.display='none';this.nextElementSibling.hidden=false;"
                >
                <span hidden>${car.icon}</span>`
                : `<span>${car.icon}</span>`;

            return `
                <article class="car-card">
                    <div class="car-image">
                        ${imageContent}
                    </div>

                    <div class="car-info">
                        <span class="car-brand">${car.brand}</span>

                        <h3>${car.name}</h3>

                        <span class="car-year">
                            مدل ${car.year}
                        </span>

                        <strong class="car-price">
                            $ ${car.price.toLocaleString("en-US")}
                        </strong>

                        <button
                            class="car-button"
                            data-car-index="${index}"
                        >
                            مشاهده خودرو
                        </button>
                    </div>
                </article>
            `;
        }).join("")
        : '<div class="empty-market">خودرویی پیدا نشد.</div>';
}

function showCarDetails(index) {
    const car = cars[index];

    if (!car) return;

    alert(
        `${car.brand} ${car.name}\n` +
        `مدل: ${car.year}\n` +
        `دسته‌بندی: ${car.category}\n` +
        `قیمت نمایشی: $${car.price.toLocaleString("en-US")}\n\n` +
        "این خودرو فعلاً نمونه آزمایشی است."
    );
}

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll("[data-page]").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });
    });

    document.querySelectorAll("[data-back]").forEach(button => {
        button.addEventListener("click", goHome);
    });

    $("car-search").addEventListener("input", renderCars);
    $("car-filter").addEventListener("change", renderCars);

    $("market-list").addEventListener("click", event => {
        const button = event.target.closest("[data-car-index]");

        if (button) {
            showCarDetails(Number(button.dataset.carIndex));
        }
    });

});
