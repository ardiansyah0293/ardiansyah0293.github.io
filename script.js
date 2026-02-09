document.addEventListener('DOMContentLoaded', () => {
    // Inisialisasi Ikon Lucide
    lucide.createIcons();

    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const closeBtn = document.querySelector('.close-modal');

    // Data Detail Project (Dampak & Deskripsi Mendalam)
    const projectDetails = {
        "TPP Daily": "Sistem ini menciptakan transparansi total antara pimpinan dan staf. Dengan fitur posting mirip media sosial, kedisiplinan pegawai meningkat hingga 40% karena setiap pekerjaan terdokumentasi secara visual dan waktu nyata (real-time).",
        "Tajuk Tani": "Berhasil meminimalisir penyebaran hoaks pertanian di tingkat desa. Informasi yang tervalidasi oleh penyuluh kini menjangkau petani lebih cepat, meningkatkan efektivitas pola tanam berdasarkan kalender akademik pertanian.",
        "Crop": "Transformasi digital dalam penanganan hama. Waktu respon petugas lapangan menjadi 2x lebih cepat sejak laporan dikirimkan. Hal ini berhasil menyelamatkan puluhan hektar lahan dari potensi gagal panen total.",
        "Digisip": "Efisiensi operasional meningkat signifikan dengan pengurangan penggunaan kertas (paperless) hingga 60%. Pencarian dokumen yang dulunya memakan waktu jam, kini dapat diselesaikan dalam hitungan detik.",
        "Innovation page builder": "Memangkas waktu pengembangan landing page inovasi dari hitungan hari menjadi hanya beberapa menit. Memberikan standarisasi tampilan bagi seluruh inovasi daerah agar terlihat lebih kredibel.",
        "AI Detection": "Memberikan pertolongan pertama pada tanaman. Petani tidak perlu menunggu petugas datang untuk mengetahui jenis hama, sehingga tindakan preventif bisa langsung dilakukan di hari yang sama.",
        "Sartani": "Membuka gerbang digitalisasi bagi UMKM lokal. Beberapa kelompok wanita tani melaporkan peningkatan jangkauan pasar hingga ke luar daerah berkat katalog online yang mudah diakses dan dibagikan."
    };

    // Handle Project Card Click
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').innerText;
            const problem = card.querySelector('.problem').innerHTML;
            const solution = card.querySelector('.solution').innerText;
            const badge = card.querySelector('.badge').innerText;
            const images = Array.from(card.querySelectorAll('img')).map(img => img.src);
            const specificImpact = projectDetails[title] || "Proyek ini memberikan dampak positif signifikan bagi efisiensi sistem.";

            modalBody.innerHTML = `
                <div class="modal-img-grid">
                    <img src="${images[0]}" style="width:100%; object-fit:cover; border-radius:15px; grid-column: span 2;">
                    <img src="${images[1]}" style="width:100%; height:180px; object-fit:cover; border-radius:12px;">
                    <img src="${images[2]}" style="width:100%; height:180px; object-fit:cover; border-radius:12px;">
                </div>
                
                <div style="padding: 10px 0;">
                    <h2 style="color:var(--accent); font-size:1.8rem; margin-bottom:5px;">${title}</h2>
                    <span class="badge" style="background: rgba(56, 189, 248, 0.2); border: 1px solid var(--accent);">${badge}</span>
                    
                    <div style="margin-top: 25px; display: grid; gap: 20px;">
                        <div>
                            <h4 style="color: #fff; margin-bottom: 5px; display: flex; align-items: center; gap: 8px;">
                                <i data-lucide="alert-circle" size="18"></i> Tantangan
                            </h4>
                            <p style="color: var(--text-secondary);">${problem.replace('<strong>Masalah:</strong>', '')}</p>
                        </div>
                        
                        <div>
                            <h4 style="color: #fff; margin-bottom: 5px; display: flex; align-items: center; gap: 8px;">
                                <i data-lucide="check-circle" size="18"></i> Solusi Digital
                            </h4>
                            <p style="color: var(--text-secondary);">${solution}</p>
                        </div>

                        <div style="background: rgba(255,255,255,0.03); padding: 20px; border-radius: 12px; border-left: 4px solid var(--accent);">
                            <h4 style="color: var(--accent); margin-bottom: 8px; display: flex; align-items: center; gap: 8px;">
                                <i data-lucide="trending-up" size="18"></i> Dampak Nyata
                            </h4>
                            <p style="color: #e2e8f0; font-style: italic; line-height: 1.6;">"${specificImpact}"</p>
                        </div>
                    </div>
                </div>
            `;
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            lucide.createIcons(); // Re-render icons for new content
        });
    });

    // Close Modal Logic
    const closeModal = () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    closeBtn.onclick = closeModal;
    window.onclick = (e) => { if (e.target == modal) closeModal(); };
});