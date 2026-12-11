
"use strict";

const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

const pages = {
    garage: {
        icon: "🚘",
        title: "گاراژ من",
        description: "خودروهای شخصی و دارایی‌های تو در این قسمت نمایش داده می‌شوند."
    },
    market: {
        icon: "🌐",
        title: "بازار خودرو",
        description: "خودروهای موجود در بازار جهانی را بررسی و معامله کن."
    },
    showroom: {
        icon: "🏢",
        title: "نمایشگاه من",
        description: "نمایشگاه شخصی و خودروهای آماده فروش خودت را مدیریت کن."
    },
    auction: {
        icon: "🔨",
        title: "مزایده",
        description: "در مزایده‌های فعال شرکت کن و پیشنهاد قیمت بده."
    },
    profile: {
        icon: "👤",
        title: "پروفایل",
        description: "اطلاعات حساب و آمار فعالیت بازیکن."
    },
    bank: {
        icon: "🏦",
        title: "بانک",
        description: "مدیریت دارایی و موجودی حساب بازی."
    }
};

function openPage(name) {
    const page = pages[name];

    if (!page) return;

    document.getElementById("home-page").hidden = true;
    document.getElementById("sub-page").hidden = false;

    document.getElementById("page-icon").textContent = page.icon;
    document.getElementById("page-title").textContent = page.title;
    document.getElementById("page-description").textContent = page.description;

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (tg?.HapticFeedback) {
        tg.HapticFeedback.impactOccurred("light");
    }
}

function goHome() {
    document.getElementById("sub-page").hidden = true;
    document.getElementById("home-page").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll("[data-page]").forEach(function (button) {
        button.addEventListener("click", function () {
            openPage(this.dataset.page);
        });
    });

    document.getElementById("back-button").addEventListener("click", goHome);

});
