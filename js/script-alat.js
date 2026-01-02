// 1. Cari elemen pembungkus (wadah) di HTML
const container = document.getElementById('daftar-perangkat-container');

// 2. Ambil data dari file JSON
fetch('perangkat.json')
    .then(response => response.json()) // Ubah text jadi data objek
    .then(data => {
        
        // Bersihkan tulisan "Sedang memuat..."
        container.innerHTML = '';

        // 3. Looping (Ulangi) untuk setiap alat yang ada di data
        data.forEach(alat => {
            
            // Buat kodingan HTML kartu secara dinamis
            // Perhatikan tanda petik miring (backtick) ` ` bukan ' '
            const cardHTML = `
                <div class="bg-white p-6 rounded-xl shadow-md border-l-8 border-${alat.warna}-500 hover:shadow-xl hover:scale-105 transition duration-300">
                    <div class="flex justify-between items-start">
                        <div>
                            <h2 class="text-2xl font-bold text-gray-800">${alat.nama}</h2>
                            <p class="text-gray-500 mt-1 text-sm">${alat.deskripsi}</p>
                        </div>
                        <i class="fa-solid ${alat.icon} text-4xl text-${alat.warna}-200"></i>
                    </div>
                    <div class="mt-4 border-t pt-4">
                        <p class="text-gray-700"><i class="fa-solid fa-microchip w-6"></i> <b>Spek:</b> ${alat.spek}</p>
                        <p class="text-${alat.warna}-600 mt-2 font-bold"><i class="fa-solid fa-box w-6"></i> Stok: ${alat.stok} Unit</p>
                    </div>
                </div>
            `;

            // Masukkan kartu ke dalam wadah
            container.innerHTML += cardHTML;
        });

    })
    .catch(error => {
        console.error('Gagal mengambil data:', error);
        container.innerHTML = '<p class="text-red-500 text-center">Gagal memuat data. Pastikan server nyala!</p>';
    });