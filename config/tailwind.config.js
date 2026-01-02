/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. Agar warna-warni Javascript tetap aman
  safelist: [
    {
      pattern: /(bg|text|border)-(slate|blue|green|red|yellow)-(100|500|600|700)/,
    }
  ],

  // 2. Path file (Mundur satu langkah dengan ../)
  content: [
    "../src/**/*.{html,js}", 
    "../*.{html,js,php}",
    "../js/**/*.js"
  ],

  // 3. Aktifkan Dark Mode manual (biar bisa bikin tombol on/off nanti)
  darkMode: 'class', 

  theme: {
    // PENTING: Gunakan 'extend' agar warna bawaan Tailwind TIDAK HILANG
    extend: {
      // A. Menambah Warna Sendiri
      colors: {
        'biru-sekolah': '#004aad', // Biru khusus logo sekolah
        'emas-sekolah': '#FFD700', // Warna kuning emas
        'krem-lembut': '#fdfbf7',  // Warna background estetik
      },

      // B. Menambah Jenis Font
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        judul: ['Poppins', 'sans-serif'], // Font khusus untuk Heading
      },

      // C. Background Image Pintasan
      backgroundImage: {
        'pola-halus': "url('/assets/pattern.png')",
        'foto-sekolah': "url('/assets/gedung.jpg')",
      },

      // D. Ukuran Layar Tambahan
      screens: {
        'hp-kecil': '380px', // Untuk HP android kecil
        'monitor-lebar': '1440px', // Untuk layar PC besar
      }
    },
  },

  plugins: [],
}