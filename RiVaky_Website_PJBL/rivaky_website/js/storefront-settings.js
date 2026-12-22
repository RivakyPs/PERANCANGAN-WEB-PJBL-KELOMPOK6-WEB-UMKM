(function () {
  const KEY = "rivaky-store-settings";

  const defaults = {
    name: "RiVaky",
    description: "Usaha homemade premium cake & cookies yang dibuat dengan sepenuh hati.",
    address: "Jalan Imam Bonjol Gang Melda No. 17, RT.2/RW.2, Tanjung Uban, BINTAN UTARA, KAB. BINTAN, KEPULAUAN RIAU,",
    whatsapp: "6283184499222",
    hours: "Senin – Sabtu • 09.00 – 17.00",
    production: "Pemesanan minimal H-2 (2 hari sebelum tanggal ambil/antar)."
  };

  let settings;
  try {
    settings = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    settings = defaults;
  }

  window.RiVakySettings = {
    get: () => ({ ...settings }),
    save(next) {
      settings = { ...settings, ...next };
      localStorage.setItem(KEY, JSON.stringify(settings));
      window.dispatchEvent(new Event("rivaky-settings-updated"));
    }
  };

  function paint() {
    const s = window.RiVakySettings.get();

    document.querySelectorAll("[data-store-name]").forEach((e) => {
      e.textContent = s.name;
    });
    document.querySelectorAll("[data-store-description]").forEach((e) => {
      e.textContent = s.description;
    });
    document.querySelectorAll("[data-store-address]").forEach((e) => {
      e.textContent = s.address;
    });
    document.querySelectorAll("[data-store-hours]").forEach((e) => {
      e.textContent = s.hours;
    });
    document.querySelectorAll("[data-store-production]").forEach((e) => {
      e.textContent = s.production;
    });

    const phone = String(s.whatsapp || "").replace(/\\D/g, "");
    const localPhone = phone.startsWith("62") ? phone.slice(2) : phone.replace(/^0/, "");

    document.querySelectorAll("[data-store-whatsapp-display]").forEach((e) => {
      e.textContent = localPhone;
    });

    document.querySelectorAll("a[data-store-whatsapp]").forEach((e) => {
      e.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent("Halo Admin " + s.name + ", saya ingin bertanya tentang produk.");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", paint);
  } else {
    paint();
  }

  window.addEventListener("storage", (e) => {
    if (e.key === KEY) location.reload();
  });

  window.addEventListener("rivaky-settings-updated", paint);
})();