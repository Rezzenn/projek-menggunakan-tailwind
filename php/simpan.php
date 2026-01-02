<?php
// Izinkan akses dari mana saja (CORS)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// 1. Ambil data JSON yang dikirim oleh Javascript
$input = file_get_contents("php://input");
$dataBaru = json_decode($input, true);

// Pastikan data tidak kosong
if (!empty($dataBaru['nama']) && !empty($dataBaru['email'])) {
    
    // 2. Baca file database.json yang sudah ada
    $file = '../database.json';
    
    if (file_exists($file)) {
        $dataLama = json_decode(file_get_contents($file), true);
    } else {
        $dataLama = [];
    }

    // 3. Tambahkan data baru ke antrian data lama
    $dataLama[] = $dataBaru;

    // 4. Simpan kembali ke file JSON
    // JSON_PRETTY_PRINT agar isinya rapi dan mudah dibaca manusia
    if (file_put_contents($file, json_encode($dataLama, JSON_PRETTY_PRINT))) {
        echo json_encode(["status" => "sukses", "pesan" => "Data berhasil disimpan"]);
    } else {
        echo json_encode(["status" => "gagal", "pesan" => "Gagal menulis file"]);
    }
} else {
    echo json_encode(["status" => "error", "pesan" => "Data tidak lengkap"]);
}
?>