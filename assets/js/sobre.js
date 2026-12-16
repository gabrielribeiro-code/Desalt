{}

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