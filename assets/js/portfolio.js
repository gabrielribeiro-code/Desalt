{
    var bs = document.querySelectorAll("#filters button"),
        items = document.querySelectorAll("#cases [data-cat]");
    bs.forEach((b) =>
        b.addEventListener("click", () => {
            bs.forEach((x) => x.classList.toggle("on", x === b));
            const f = b.dataset.f;
            items.forEach((c) => {
                c.hidden = f !== "all" && c.dataset.cat !== f;
            });
        }),
    );
    document.querySelectorAll(".mtabs").forEach((t) => {
        const m = t.closest(".c-media");
        t.querySelectorAll("button").forEach((b) =>
            b.addEventListener("click", () => {
                t.querySelectorAll("button").forEach((x) =>
                    x.classList.toggle("on", x === b),
                );
                m.querySelectorAll(".mv").forEach((v) =>
                    v.classList.toggle("on", v.dataset.v === b.dataset.v),
                );
                m.querySelectorAll(".car-wrap").forEach((w) => w.upd && w.upd());
            }),
        );
    });
    document.querySelectorAll(".car-wrap").forEach((w) => {
        const c = w.querySelector(".car"),
            n = c.children.length,
            cnt = w.querySelector(".car-count");
        const idx = () =>
            c.clientWidth ? Math.round(c.scrollLeft / c.clientWidth) : 0;
        const upd = () => {
            cnt.textContent = idx() + 1 + " / " + n;
        };
        w.upd = upd;
        const go = (d) => {
            const i = Math.max(0, Math.min(n - 1, idx() + d));
            c.scrollTo({ left: i * c.clientWidth, behavior: "smooth" });
        };
        w.querySelector(".p").addEventListener("click", () => go(-1));
        w.querySelector(".n").addEventListener("click", () => go(1));
        c.addEventListener("scroll", upd, { passive: true });
        c.tabIndex = 0;
        c.addEventListener("keydown", (e) => {
            if (e.key === "ArrowRight") {
                e.preventDefault();
                go(1);
            }
            if (e.key === "ArrowLeft") {
                e.preventDefault();
                go(-1);
            }
        });
        upd();
    });
}

(function() {
    var NUM = "5547991046447";
    var MOB = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    window.waUrl = function(t) {
        return (
            (MOB ?
                "https://wa.me/" + NUM + "?text=" :
                "https://web.whatsapp.com/send?phone=" + NUM + "&text=") +
            encodeURIComponent(t || "")
        );
    };
    document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a) {
        var t = new URL(a.href).searchParams.get("text") || "";
        a.href = window.waUrl(t);
    });
})();