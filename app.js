
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
        const page = button.dataset.page;

        document.querySelectorAll(".bottom-nav button").forEach(nav => {
            nav.classList.toggle(
                "active",
                nav.dataset.page === page
            );
        });

        const names = {
            home: "صفحه اصلی",
            garage: "گاراژ",
            market: "بازار جهانی",
            showroom: "نمایشگاه",
            auction: "مزایده‌ها",
            profile: "پروفایل"
        };

        if (page === "home") {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        } else {
            showToast(names[page] + " به‌زودی فعال می‌شود");
        }

        if (tg) {
            tg.HapticFeedback?.selectionChanged();
        }
    });
});
