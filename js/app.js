
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

const pages = {
    garage: {
        title: "🚘 گاراژ من",
        description: "اینجا خودروهای شخصی تو نمایش داده می‌شوند."
    },
    market: {
        title: "🌐 بازار خودرو",
        description: "اینجا می‌توانی خودروهای موجود در بازار را ببینی."
    },
    showroom: {
        title: "🏢 نمایشگاه من",
        description: "اینجا نمایشگاه شخصی خودت را مدیریت می‌کنی."
    },
    auction: {
        title: "🔨 مزایده",
        description: "اینجا مزایده‌های فعال خودرو نمایش داده می‌شوند."
    },
    profile: {
        title: "👤 پروفایل",
        description: "اطلاعات حساب و آمار بازیکن."
    },
    bank: {
        title: "🏦 بانک",
        description: "مدیریت دارایی و موجودی حساب."
    }
};

function openPage(pageName) {
    const page = pages[pageName];

    if (!page) {
        console.error("Page not found:", pageName);
        return;
    }

    const home = document.getElementById("home-page");
    const subPage = document.getElementById("sub-page");

    if (!home || !subPage) {
        console.error("Page elements not found");
        return;
    }

    home.hidden = true;
    subPage.hidden = false;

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
