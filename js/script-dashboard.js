// ==========================================
// 1. KONFIGURASI & SELEKTOR
// ==========================================
const modal = document.getElementById('modalTambah');
const btnTambah = document.getElementById('btnTambah');
const btnExport = document.getElementById('btnExport');
const searchInput = document.getElementById('searchInput');
const formSiswa = document.getElementById('formSiswa');
const btnBatal = document.getElementById('btnBatal');
const btnCloseIcon = document.getElementById('btnCloseIcon');
const overlay = document.getElementById('modalOverlay');

// ==========================================
// 2. LOGIKA MODAL (POPUP)
// ==========================================

// Buka Modal
btnTambah.addEventListener('click', () => {
    modal.classList.remove('hidden');
});

// Tutup Modal (Fungsi reusable)
function tutupModal() {
    modal.classList.add('hidden');
}

// Event Listener untuk menutup modal
btnBatal.addEventListener('click', tutupModal);
btnCloseIcon.addEventListener('click', tutupModal);
overlay.addEventListener('click', tutupModal);

// ==========================================
// 3. LOGIKA PENCARIAN (SEARCH)
// ==========================================
searchInput.addEventListener('keyup', (e) => {
    const term = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#tabelSiswa tbody tr');

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(term) ? '' : 'none';
    });
});

// ==========================================
// 4. LOGIKA TAMBAH SISWA (DOM MANIPULATION)
// ==========================================
formSiswa.addEventListener('submit', (e) => {
    e.preventDefault(); // Mencegah reload halaman
    
    // Ambil value dari input
    const nama = document.getElementById('inputNama').value;
    const kelas = document.getElementById('inputKelas').value;
    const status = document.getElementById('inputStatus').value;
    
    // Tentukan warna badge berdasarkan status
    let statusClass = 'bg-green-100 text-green-700 border-green-200';
    if(status === 'Izin') statusClass = 'bg-yellow-100 text-yellow-700 border-yellow-200';
    if(status === 'Sakit') statusClass = 'bg-blue-100 text-blue-700 border-blue-200';
    if(status === 'Alpha') statusClass = 'bg-red-100 text-red-700 border-red-200';

    // Template HTML untuk baris baru
    const tbody = document.querySelector('#tabelSiswa tbody');
    const newRow = `
        <tr class="hover:bg-blue-50/50 transition duration-150 group animate-fade-in bg-blue-50">
            <td class="p-4 pl-6 font-medium text-slate-700 flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-bold shadow-md">
                    ${nama.charAt(0).toUpperCase()}
                </div>
                ${nama} <span class="text-xs text-blue-600 font-bold bg-blue-100 px-1 rounded ml-2">Baru</span>
            </td>
            <td class="p-4 text-slate-600">${kelas}</td>
            <td class="p-4">
                <span class="bg-blue-100 text-blue-700 py-1 px-3 rounded-full text-xs font-bold border border-blue-200">RPL</span>
            </td>
            <td class="p-4 text-center">
                <span class="${statusClass} py-1 px-2 rounded text-xs font-medium border">${status}</span>
            </td>
            <td class="p-4 text-center text-slate-400">
                <button class="hover:text-blue-600 transition"><i class="fa-solid fa-pen-to-square"></i></button>
            </td>
        </tr>
    `;

    // Masukkan baris baru di paling atas
    tbody.insertAdjacentHTML('afterbegin', newRow);
    
    // Update Angka Total Siswa
    const totalEl = document.getElementById('totalSiswa');
    totalEl.innerText = parseInt(totalEl.innerText) + 1;

    // Reset Form & Tutup Modal
    formSiswa.reset();
    tutupModal();
});

// ==========================================
// 5. LOGIKA EXPORT DATA (CSV)
// ==========================================
btnExport.addEventListener('click', () => {
    let csv = [];
    const rows = document.querySelectorAll("#tabelSiswa tr");
    
    for (let i = 0; i < rows.length; i++) {
        let row = [], cols = rows[i].querySelectorAll("td, th");
        // Loop kolom (kecuali kolom terakhir/aksi)
        for (let j = 0; j < cols.length - 1; j++) {
            // Bersihkan teks dari enter/spasi berlebih
            let data = cols[j].innerText.replace(/(\r\n|\n|\r)/gm, " ").trim(); 
            row.push('"' + data + '"');
        }
        csv.push(row.join(","));        
    }

    // Buat file blob dan download
    const csvFile = new Blob([csv.join("\n")], {type: "text/csv"});
    const downloadLink = document.createElement("a");
    downloadLink.download = "Data_Siswa_RPL_" + new Date().toISOString().slice(0,10) + ".csv";
    downloadLink.href = window.URL.createObjectURL(csvFile);
    downloadLink.style.display = "none";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
});