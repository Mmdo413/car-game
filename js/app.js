
"use strict";

const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

const pages = {
    garage: {
        title: "🚘 گاراژ من",
        description: "اینجا خودروهای شخصی و دارایی‌های تو نمایش داده می‌شوند."
    },
    market: {
        title: "🌐 بازار خودرو",
        description: "بازار خودرو"
    },
    showroom: {
        title: "🏢 نمایشگاه من",
        description: "خودروهایت را برای فروش در نمایشگاه شخصی مدیریت کن."
    },
    auction: {
        title: "🔨 مزایده",
        description: "در مزایده‌ها شرکت کن و برای خودروها پیشنهاد قیمت بده."
    },
    profile: {
        title: "👤 پروفایل",
        description: "اطلاعات حساب، سطح و آمار فعالیت تو."
    },
    bank: {
        title: "🏦 بانک",
        description: "مدیریت موجودی و دارایی‌های مالی بازی."
    }
};

// خودروهای نمونه
// قیمت‌ها صرفاً نمایشی هستند و قیمت واقعی بازار نیستند.

const cars = [
    {
        brand: "Toyota",
        name: "Land Cruiser 300",
        year: 2026,
        category: "suv",
        price: 180000,
        icon: "🚙"
    },
    {
        brand: "Mercedes-Benz",
        name: "S-Class",
        year: 2025,
        category: "luxury",
        price: 150000,
        icon: "🚘"
    },
    {
        brand: "Nissan",
        name: "Patrol",
        year: 2026,
        category: "suv",
        price: 130000,
        icon: "🚙"
    },
    {
        brand: "Porsche",
        name: "911 Carrera",
        year: 2025,
        category: "sport",
        price: 140000,
        icon: "🏎️"
    },
    {
        brand: "BMW",
        name: "M5",
        year: 2025,
        category: "sport",
        price: 125000,
        icon: "🏎️"
    },
    {
        brand: "Cadillac",
        name: "Escalade",
        year: 2026,
        category: "luxury",
        price: 160000,
        icon: "🚙"
    }
];

function openPage(pageName) {
    const page = pages[pageName];

    if (!page) return;

    document.getElementById("home-page").hidden = true;
    document.getElementById("sub-page").hidden = false;

    const marketPage = document.getElementById("market-page");
    const normalPage = document.getElementById("normal-page");

    if (pageName === "market") {
        marketPage.hidden = false;
        normalPage.hidden = true;
        renderCars();
    } else {
        marketPage.hidden = true;
        normalPage.hidden = false;

        document.getElementById("page-title").textContent = page.title;
        document.getElementById("page-description").textContent = page.description;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });

    tg?.HapticFeedback?.impactOccurred("light");
}

function goHome() {
    document.getElementById("sub-page").hidden = true;
    document.getElementById("home-page").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCars() {
    const list = document.getElementById("market-list");
    const search = document.getElementById("car-search").value.trim().toLowerCase();
    const filter = document.getElementById("car-filter").value;

    const filteredCars = cars.filter(car => {
        const matchesSearch =
            car.name.toLowerCase().includes(search) ||
            car.brand.toLowerCase().includes(search) ||
            String(car.year).includes(search);

        const matchesCategory =
            filter === "all" || car.category === filter;

        return matchesSearch && matchesCategory;
    });

    if (filteredCars.length === 0) {
        list.innerHTML = '<div class="empty-market">خودرویی پیدا نشد.</div>';
        return;
    }

    list.innerHTML = filteredCars.map((car, index) => `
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
        "این خودرو فعلاً نمونه نمایشی است."
    );
}

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll("[data-page]").forEach(button => {
        button.addEventListener("click", function () {
            openPage(this.dataset.page);
        });
    });

    document.getElementById("back-button").addEventListener("click", goHome);

    document.getElementById("car-search").addEventListener("input", renderCars);

    document.getElementById("car-filter").addEventListener("change", renderCars);

    document.getElementById("market-list").addEventListener("click", function (event) {
        const button = event.target.closest("[data-car-index]");

        if (!button) return;

        showCarDetails(Number(button.dataset.carIndex));
    });

});
