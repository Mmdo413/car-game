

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
        description: "اینجا می‌توانی خودروهای موجود در بازار جهانی را بررسی کنی."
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

function openPage(pageName) {
    const page = pages[pageName];

    if (!page) return;

    document.getElementById("home-page").hidden = true;
    document.getElementById("sub-page").hidden = false;

    document.getElementById("page-title").textContent = page.title;
    document.getElementById("page-description").textContent = page.description;

    window.scrollTo({ top: 0, behavior: "smooth" });

    tg?.HapticFeedback?.impactOccurred("light");
}

function goHome() {
    document.getElementById("sub-page").hidden = true;
    document.getElementById("home-page").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// اتصال کلیک دکمه‌ها
document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll("[data-page]").forEach(function (button) {
        button.addEventListener("click", function () {
            openPage(button.dataset.page);
        });
    });

    const backButton = document.getElementById("back-button");

    if (backButton) {
        backButton.addEventListener("click", goHome);
    }

});
