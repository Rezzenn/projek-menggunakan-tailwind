const form = document.getElementById('loginForm');
const resultDiv = document.getElementById('result');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const btn = form.querySelector('button');
    const originalText = btn.innerHTML; // Simpan teks asli tombol

    // 1. Validasi Kosong
    if (nama === "" || email === "") {
        resultDiv.innerHTML = `
            <div class="mt-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded shadow-md">
                <p class="font-bold">Gagal!</p>
                <p>Harap isi semua data.</p>
            </div>
        `;
        return;
    }

    // 2. Ubah tombol jadi loading
    btn.innerHTML = "Menyimpan...";
    btn.classList.add("animate-pulse", "bg-blue-800");

    // 3. KIRIM DATA KE PHP (Fetch API)
    fetch('php/simpan.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            nama: nama,
            email: email,
            waktu: new Date().toLocaleString() // Tambahan info waktu
        })
    })
    .then(response => response.json())
    .then(data => {
        // 4. Jika Sukses Disimpan
        if (data.status === "sukses") {
            resultDiv.innerHTML = `
                <div class="mt-4 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 rounded shadow-md">
                    <p class="font-bold">Berhasil Disimpan!</p>
                    <p>Data ${nama} sudah masuk database.json.</p>
                </div>
            `;
            
            // Redirect setelah 1.5 detik
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);

        } else {
            throw new Error('Gagal menyimpan');
        }
    })
    .catch(error => {
        // Jika Error (misal PHP mati)
        btn.innerHTML = originalText;
        btn.classList.remove("animate-pulse", "bg-blue-800");
        alert("Terjadi kesalahan sistem: " + error);
    });
});