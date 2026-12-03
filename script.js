document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = navMenu.querySelectorAll('a');
  const btnUnduhCV = document.getElementById('btnUnduhCV');
  const cvStatus = document.getElementById('cvStatus');
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    navMenu.classList.toggle('active');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  btnUnduhCV.addEventListener('click', () => {
    const isiCV = [
      'CURRICULUM VITAE (RINGKASAN)',
      '=============================================',
      'Nama Lengkap   : Raisha Alleyna Zufly',
      'Nama Panggilan : Raisha',
      'Sekolah        : SMAIT Istiqamah YPAITB (Kelas XII)',
      'Surel          : raishaalleyna06@gmail.com',
      'Instagram      : @rshaalleyna_',
      '',
      'KEAHLIAN:',
      '- Video Editing & Desain Poster Kreatif',
      '- HTML5 Semantik, CSS3 Responsif, JavaScript Dasar',
      '- Prompt Engineering AI secara Kritis & Bertanggung Jawab',
      '',
      'PORTOFOLIO KARYA:',
      '1. Website Toko Online Pempek (Web UMKM)',
      '2. Aplikasi Kalkulator Interaktif (Aplikasi Web)',
      '3. Desain Poster & Video Promosi Acara Sekolah'
    ].join('\n');

    const blob = new Blob([isiCV], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CV_Ringkas_Raisha_Alleyna_Zufly.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    cvStatus.textContent = 'Berkas CV_Ringkas_Raisha_Alleyna_Zufly.txt berhasil diunduh.';
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nama = document.getElementById('namaPengirim').value.trim();
    const email = document.getElementById('emailPengirim').value.trim();
    const pesan = document.getElementById('pesanPengirim').value.trim();

    if (!nama || !email || !pesan) {
      formFeedback.textContent = 'Mohon lengkapi nama, alamat surel, dan isi pesan terlebih dahulu.';
      return;
    }

    formFeedback.textContent = `Terima kasih, ${nama}! Pesan untuk Raisha telah dicatat dan akan segera dibalas melalui surel ${email}.`;
    contactForm.reset();
  });
});
