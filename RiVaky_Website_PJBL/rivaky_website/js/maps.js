// js/maps.js
// Vite akan membaca variabel dari file .env yang berawalan VITE_
const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

if (!apiKey) {
    console.error("API Key Google Maps tidak ditemukan! Pastikan sudah ada di file .env dan server Vite di-restart.");
} else {
    // Membuat tag script secara dinamis
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
}

// Fungsi initMap harus berada di window (global) agar bisa dibaca oleh Google Maps
window.initMap = function() {
    // GANTI KOORDINAT INI dengan lokasi asli toko Anda
    // Cara cari: Buka Google Maps -> Klik kanan di lokasi toko -> Klik angka koordinatnya untuk copy
    const lokasiToko = { lat: 1.0616747, lng: 104.2230108 }; // Koordinat sementara (Tanjung Uban)
    
    const map = new google.maps.Map(document.getElementById("map"), {
        zoom: 15,
        center: lokasiToko,
    });

    // Menambahkan pin/marker di lokasi
    new google.maps.Marker({
        position: lokasiToko,
        map: map,
        title: "RiVaky - Premium Cake & Cookies",
    });
};