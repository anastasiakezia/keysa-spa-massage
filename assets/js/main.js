/**
 * KEYSA SPA & MASSAGE BATAM - MAIN SCRIPT
 * Aesthetic: Editorial Japandi & Botanical Wellness (Inspired by Serenity)
 * Features: Bilingual Switcher (ID / EN), Dynamic WhatsApp Generator, FAQ Accordion, Mobile Menu
 */

const translations = {
  id: {
    // Top Announcement
    top_announcement: "✦ Layanan Pijat Panggilan Siap 24 Jam • Melayani Area Kota Batam & Medan",

    // Nav
    nav_home: "Beranda",
    nav_philosophy: "Filosofi",
    nav_services: "Menu Layanan",
    nav_testimonials: "Testimoni",
    nav_area: "Area Layanan",
    nav_faq: "FAQ",
    btn_book_now: "Reservasi WhatsApp",

    // Hero
    hero_eyebrow: "LAYANAN PIJAT PANGGILAN BATAM & MEDAN 24 JAM",
    hero_title: "Kembalikan kebugaran tubuh. Tenangkan pikiran Anda.",
    hero_desc: "Layanan spa dan massage panggilan terpercaya di Batam & Medan. Rasakan kenyamanan relaksasi standar resort bintang lima langsung di dalam ketenangan kamar atau hunian pribadi Anda.",
    btn_hero_cta: "Reservasi via WhatsApp",
    btn_explore: "Lihat Menu Layanan",
    hero_rating_count: "78+ Ulasan Google",
    hero_notice: "Siap antar 24 jam ke seluruh wilayah Kota Batam & Kota Medan",

    // Sanctuary Pillars (Trust)
    trust_1_title: "Terapis Tersertifikasi",
    trust_1_desc: "Terapis sopan, terlatih teknik anatomi tubuh, dan berpengalaman tinggi.",
    trust_2_title: "Minyak Esensial Alami",
    trust_2_desc: "Aromaterapi murni tanpa bahan kimia keras, menutrisi dan melembapkan kulit.",
    trust_3_title: "Privasi & Kenyamanan Penuh",
    trust_3_desc: "Terapis datang membawa perlengkapan higienis langsung ke kamar Anda.",

    // Philosophy
    philo_eyebrow: "FILOSOFI KAMI",
    philo_title: "Seni sederhana mengistirahatkan tubuh dan jiwa.",
    philo_lead: "Di Keysa Spa & Massage, kami meyakini bahwa relaksasi mendalam bukanlah kemewahan sesaat, melainkan kebutuhan esensial untuk memulihkan kesegaran hidup Anda.",
    philo_body: "Anda tidak perlu repot menembus kemacetan kota atau antre di ruang tunggu. Cukup tentukan jadwal yang Anda inginkan, terapis profesional kami segera hadir membawa atmosfer ketenangan, perlengkapan higienis, dan minyak aromaterapi pilihan langsung ke tempat Anda.",

    // Curated Services
    services_eyebrow: "PILIHAN LAYANAN",
    services_title: "Sentuhan Relaksasi Dari Kepala Hingga Ujung Kaki",
    btn_consult_all: "Konsultasi Paket WA",
    s1_title: "Traditional Body Massage",
    s1_desc: "Pijatan tradisional meredakan pegal linu dan melancarkan sirkulasi tubuh.",
    s1_tag: "Deep Pressure",
    s2_title: "Aromatherapy Massage",
    s2_desc: "Pijatan lembut minyak aromaterapi untuk meredakan stres dan insomnia.",
    s2_tag: "Gentle & Relaxing",
    s3_title: "Reflexology Foot & Body",
    s3_desc: "Stimulasi titik saraf kaki dan punggung untuk memulihkan stamina tubuh.",
    s3_tag: "Reflex & Legs",
    s4_title: "Body Scrub & Lulur Herbal",
    s4_desc: "Eksfoliasi lulur herbal untuk angkat sel kulit mati dan menghaluskan kulit.",
    s4_tag: "Skin Renewal",
    s5_title: "Combo Wellness Package",
    s5_desc: "Kombinasi body massage dan lulur herbal untuk kebugaran tubuh menyeluruh.",
    s5_tag: "Full Ritual",
    s6_title: "Pijat Akupresur (Totok Wajah)",
    s6_desc: "Totok titik wajah dan kepala untuk meredakan migrain dan segarkan aura wajah.",
    s6_tag: "Face & Vitality",
    s7_title: "Bekam Basah (Wet Cupping)",
    s7_desc: "Terapi kop tradisional higienis dan steril untuk membantu meredakan pegal berat.",
    s7_tag: "Detox & Therapy",
    s8_title: "Bekam Kering (Dry Cupping)",
    s8_desc: "Terapi kop vakum lembut untuk membantu mengurai otot kaku dan meredakan masuk angin.",
    s8_tag: "Pain Relief",

    // Split CTA Banner
    cta_split_title: "Beri waktu sejenak untuk tubuh dan pikiran Anda beristirahat.",
    cta_split_desc: "Pesan sesi pijat privat Anda hari ini. Terapis kami siap melayani panggilan 24 jam ke seluruh tempat tinggal dan apartemen di Batam dengan perlengkapan lengkap.",
    btn_view_faq: "Pelajari Cara Pesan",

    // How to Order
    how_eyebrow: "CARA PEMESANAN",
    how_title: "Pesan Mudah Dalam 3 Langkah Praktis",
    how_desc: "Tanpa antre dan tanpa proses rumit. Cukup dari ponsel Anda, terapis profesional kami segera datang ke lokasi Anda.",
    how_s1_title: "Pilih Layanan & Chat WA",
    how_s1_desc: "Pilih menu layanan yang Anda inginkan, lalu hubungi WhatsApp cabang Batam atau Medan untuk cek terapis yang siap berangkat.",
    how_s2_title: "Kirim Lokasi & Jadwal",
    how_s2_desc: "Bagikan lokasi hotel, apartemen, atau hunian Anda beserta jam kedatangan yang diinginkan secara fleksibel 24 jam.",
    how_s3_title: "Terapis Hadir ke Tempat Anda",
    how_s3_desc: "Terapis profesional kami datang tepat waktu membawa perlengkapan higienis dan minyak aromaterapi pilihan lengkap.",

    // Testimonials
    testi_eyebrow: "ULASAN TAMU",
    testi_title: "Cerita Ketenangan Dari Mereka yang Telah Memesan",
    testi_desc: "Pengalaman nyata para tamu yang menikmati relaksasi privat bersama terapis Keysa Spa & Massage.",
    google_rating_label: "Berdasarkan 78+ Ulasan Google",
    google_review_tag: "Ulasan Google",
    view_all_reviews: "Lihat Semua Ulasan di Google Maps",
    t1_quote: "\"Pijatnya enak terasa, badan lumayan ringan, durasi juga ontime, terapisnya ramah. Rekomen buat pijat di Batam.\"",
    t1_author: "Endang_bamba Plesiat",
    t2_quote: "\"Sebelumnya pesan pijat online kurang memuaskan, lalu coba order di Keysa karena ulasannya bagus dan hasilnya sangat memuaskan. Teknik pijatnya sangat bagus, badan yang sakit jadi membaik lagi. Terima kasih Keysa Massage.\"",
    t2_author: "Nico Dirta",
    t3_quote: "\"Tempat massage yang terbaik. Terapisnya ramah tamah dan sopan santun, pengerjaan profesional membuat kita nyaman dan pastinya sehat kembali.\"",
    t3_author: "Nurul Aini",
    t4_quote: "\"Badan sudah nggak sakit lagi setelah dipijat, angin pun semua keluar. Best lah, makasih terapinya.\"",
    t4_author: "Erwin Hetaria",

    // Coverage Area
    area_eyebrow: "JANGKAUAN LAYANAN",
    area_title: "Layanan Siap Antar ke Seluruh Area Batam & Medan",
    area_desc: "Terapis kami tersebar di berbagai titik strategis Kota Batam dan Medan, siap dipanggil ke hotel, apartemen, maupun hunian pribadi Anda.",
    open_maps_btn: "Buka Profil Google Maps",
    cov_badge: "STANDAR PROFESIONAL",
    cov_heading: "Batam & Medan Outcall",
    cov_desc: "Cukup infokan lokasi tempat Anda berada, terapis kami akan berangkat membawa seluruh perlengkapan spa higienis.",
    cov_f1: "Terapis tersertifikasi & berpengalaman",
    cov_f2: "Perlengkapan higienis, matras & kain bersih",
    cov_f3: "Minyak esensial relaksasi berkualitas",
    hours_label: "Jam Operasional:",
    hours_val: "24 Jam Setiap Hari",

    // FAQ
    faq_eyebrow: "INFORMASI PEMESANAN",
    faq_title: "Pertanyaan yang Sering Diajukan",
    faq_desc: "Semua hal yang perlu Anda ketahui tentang layanan pijat panggilan Keysa Spa di Batam & Medan.",
    faq_q1: "Apakah Keysa Spa melayani hotel dan apartemen?",
    faq_a1: "Ya, layanan dapat dipesan ke hotel, apartemen, atau tempat Anda di area layanan Keysa Spa.",
    faq_q2: "Apakah saya bisa memilih terapis?",
    faq_a2: "Tentu, Anda dapat menanyakan profil serta ketersediaan terapis yang sedang standby saat menghubungi WhatsApp kami.",
    faq_q3: "Area mana saja yang dijangkau di Batam & Medan?",
    faq_a3: "Kami menjangkau seluruh area utama Batam (Nagoya, Jodoh, Harbour Bay, Batam Center, Nongsa) serta seluruh area utama Kota Medan (Medan Pusat, Merdeka, Medan Baru, Polonia, Setia Budi, Ringroad, hingga Medan Johor).",
    faq_q4: "Bagaimana cara mengecek ketersediaan terapis?",
    faq_a4: "Anda cukup menekan tombol WhatsApp di website ini dan memilih kota Anda (Batam atau Medan) untuk terhubung langsung dengan admin kami yang siap melayani 24 jam.",
    faq_q5: "Bagaimana cara melakukan pemesanan?",
    faq_a5: "Hubungi Keysa Spa melalui WhatsApp cabang Batam atau Medan untuk mengecek ketersediaan terapis dan jadwal.",

    // Footer & Modal
    footer_desc: "Layanan jasa pijat panggilan terpercaya di Batam & Medan. Menghadirkan ketenangan dan kenyamanan relaksasi standar resort privat langsung ke tempat Anda.",
    footer_hours: "Jam Operasional: 24 Jam Setiap Hari",
    modal_eyebrow: "RESERVASI WHATSAPP 24 JAM",
    modal_title: "Pilih Kota Layanan Anda",
    modal_desc: "Silakan pilih lokasi kota Anda untuk terhubung langsung dengan admin WhatsApp cabang terkait."
  },
  en: {
    // Top Announcement
    top_announcement: "✦ 24/7 Outcall Massage Available • Serving Batam & Medan City Areas",

    // Nav
    nav_home: "Home",
    nav_philosophy: "Philosophy",
    nav_services: "Treatment Menu",
    nav_testimonials: "Reviews",
    nav_area: "Service Area",
    nav_faq: "FAQ",
    btn_book_now: "WhatsApp Booking",

    // Hero
    hero_eyebrow: "24-HOUR OUTCALL MASSAGE IN BATAM & MEDAN",
    hero_title: "Restore your body. Quiet your mind.",
    hero_desc: "Trusted in-room spa and massage service in Batam & Medan. Experience 5-star resort wellness delivered directly to the tranquility of your private room or residence.",
    btn_hero_cta: "Book via WhatsApp",
    btn_explore: "Explore Treatment Menu",
    hero_rating_count: "78+ Google Reviews",
    hero_notice: "Prompt 24/7 delivery across Batam City & Medan City",

    // Sanctuary Pillars (Trust)
    trust_1_title: "Certified Therapists",
    trust_1_desc: "Courteous practitioners trained in deep muscle anatomy with extensive experience.",
    trust_2_title: "Organic Essential Oils",
    trust_2_desc: "Pure aromatherapy botanical formulations that deeply nourish and hydrate skin.",
    trust_3_title: "Utmost Privacy & Hygiene",
    trust_3_desc: "Therapists arrive with fresh linens, sanitized mat, and full treatment essentials.",

    // Philosophy
    philo_eyebrow: "OUR PHILOSOPHY",
    philo_title: "The simple, forgotten art of slowing down.",
    philo_lead: "At Keysa Spa & Massage, we believe that deep relaxation is not a momentary luxury, but a vital necessity to restore your living energy.",
    philo_body: "Never worry about navigating city traffic or waiting in public lounges. Simply set your preferred time, and our certified therapist travels directly to your room with full hygienic setup and calming organic oils.",

    // Curated Services
    services_eyebrow: "CURATED EXPERIENCES",
    services_title: "Nourish Your Body from Head to Toe",
    btn_consult_all: "Consult on WhatsApp",
    s1_title: "Traditional Body Massage",
    s1_desc: "Authentic meridian pressure to ease muscle fatigue and restore circulation.",
    s1_tag: "Deep Pressure",
    s2_title: "Aromatherapy Massage",
    s2_desc: "Gentle massage with organic essential oils to ease stress and soothe mind.",
    s2_tag: "Gentle & Relaxing",
    s3_title: "Reflexology Foot & Body",
    s3_desc: "Targeted acupressure on feet and back to relieve fatigue and regain stamina.",
    s3_tag: "Reflex & Legs",
    s4_title: "Body Scrub & Herbal Lulur",
    s4_desc: "Gentle herbal exfoliation to remove dead skin cells and soften body texture.",
    s4_tag: "Skin Renewal",
    s5_title: "Combo Wellness Package",
    s5_desc: "Full body massage with herbal scrub for complete head-to-toe rejuvenation.",
    s5_tag: "Full Ritual",
    s6_title: "Acupressure & Facial Massage",
    s6_desc: "Facial acupoint stimulation to relieve headaches and refresh skin vitality.",
    s6_tag: "Face & Vitality",
    s7_title: "Wet Cupping Therapy (Hijama)",
    s7_desc: "Hygienic traditional cupping therapy to ease deep muscle tension and restore vitality.",
    s7_tag: "Detox & Therapy",
    s8_title: "Dry Cupping Therapy",
    s8_desc: "Gentle vacuum cupping therapy to release stiff muscles and restore comfort.",
    s8_tag: "Pain Relief",

    // Split CTA Banner
    cta_split_title: "Allow yourself a moment of pure stillness.",
    cta_split_desc: "Schedule your private wellness session today. Our therapists are on standby 24/7 across Batam residences and apartments with full equipment.",
    btn_view_faq: "How to Order",

    // How to Order
    how_eyebrow: "HOW TO ORDER",
    how_title: "Easy Booking in 3 Simple Steps",
    how_desc: "No waiting rooms and no hassle. Directly from your phone, our certified therapist arrives at your place.",
    how_s1_title: "Select Treatment & Chat WA",
    how_s1_desc: "Choose your preferred treatment and message our Batam or Medan WhatsApp concierge to check standby therapists.",
    how_s2_title: "Share Location & Schedule",
    how_s2_desc: "Send your hotel, apartment, or residence pin along with your preferred arrival time, available 24/7.",
    how_s3_title: "Therapist Arrives at Your Door",
    how_s3_desc: "Our professional therapist arrives promptly with full hygienic equipment and selected organic essential oils.",

    // Testimonials
    testi_eyebrow: "CLIENT STORIES",
    testi_title: "Voices From Our Sanctuary",
    testi_desc: "Genuine feedback from guests who enjoyed our in-room relaxation rituals in Batam & Medan.",
    google_rating_label: "Based on 78+ Google Reviews",
    google_review_tag: "Google Review",
    view_all_reviews: "View All Reviews on Google Maps",
    t1_quote: "\"The massage feels great, my body feels much lighter, duration is on time, and the therapist is friendly. Recommended for massage in Batam.\"",
    t1_author: "Endang_bamba Plesiat",
    t2_quote: "\"After a disappointing experience elsewhere, I tried Keysa based on its great reviews and was very satisfied. Great massage technique, my body aches felt much better. Thank you Keysa Massage.\"",
    t2_author: "Nico Dirta",
    t3_quote: "\"The best massage service. Very friendly and polite therapists with professional technique that makes you comfortable and feeling healthy again.\"",
    t3_author: "Nurul Aini",
    t4_quote: "\"My body aches are completely gone after the massage and all the stiffness is relieved. Simply the best, thank you for the therapy.\"",
    t4_author: "Erwin Hetaria",

    // Coverage Area
    area_eyebrow: "SERVICE COVERAGE",
    area_title: "Seamless In-Room Service Across Batam & Medan",
    area_desc: "Our therapists are strategically stationed throughout Batam and Medan, ready for immediate call to hotels, apartments, and private residences.",
    open_maps_btn: "Open Google Maps Profile",
    cov_badge: "PROFESSIONAL STANDARD",
    cov_heading: "Batam & Medan Outcall",
    cov_desc: "Simply share your address or room details in Batam or Medan; our therapist arrives equipped with full hygienic spa essentials.",
    cov_f1: "Certified & highly experienced therapists",
    cov_f2: "Hygienic setup, clean linen & fresh towels",
    cov_f3: "Premium organic relaxation essential oils",
    hours_label: "Operating Hours:",
    hours_val: "24 Hours Everyday",

    // FAQ
    faq_eyebrow: "BOOKING INFORMATION",
    faq_title: "Frequently Asked Questions",
    faq_desc: "Everything you need to know about Keysa Spa outcall wellness in Batam & Medan.",
    faq_q1: "Does Keysa Spa service hotels and apartments?",
    faq_a1: "Yes, our services can be ordered to hotels, apartments, or your private accommodation within Keysa Spa service areas.",
    faq_q2: "Can I choose my therapist?",
    faq_a2: "Yes, you can inquire about therapist profiles and availability when making your reservation via WhatsApp.",
    faq_q3: "Which areas in Batam & Medan are covered?",
    faq_a3: "We cover all major areas in Batam (Nagoya, Jodoh, Harbour Bay, Batam Center, Nongsa) and Medan (Central Medan, Merdeka, Medan Baru, Polonia, Setia Budi, Ringroad, and Medan Johor).",
    faq_q4: "How do I check therapist availability?",
    faq_a4: "Simply tap any WhatsApp button on this site and select your city (Batam or Medan) to connect immediately with our 24/7 concierge.",
    faq_q5: "How do I make a booking?",
    faq_a5: "Contact Keysa Spa via our Batam or Medan WhatsApp branch to check therapist availability and schedule.",

    // Footer & Modal
    footer_desc: "Trusted 24-hour outcall massage and spa service in Batam & Medan. Bringing 5-star private retreat comfort directly to your doorstep.",
    footer_hours: "Operating Hours: 24/7 Everyday",
    modal_eyebrow: "24/7 WHATSAPP RESERVATION",
    modal_title: "Select Your Service City",
    modal_desc: "Choose your city below to connect directly with our Batam or Medan WhatsApp branch."
  }
};

let currentLang = "id";
let selectedCity = null;

const WA_PHONES = {
  batam: "6282274139972",
  medan: "6285658282519"
};

function buildWhatsAppUrl(city, serviceName) {
  const phone = WA_PHONES[city] || WA_PHONES.batam;
  const cityLabel = city === "medan" ? "Medan" : "Batam";
  const isEn = currentLang === "en";
  let msg;

  if (serviceName) {
    msg = isEn
      ? `Hello Keysa Spa ${cityLabel}, I want to book the ${serviceName} treatment. Please let me know the soonest therapist arrival time.`
      : `Halo Keysa Spa ${cityLabel}, saya ingin pesan layanan ${serviceName}. Mohon info terapis yang siap berangkat.`;
  } else {
    msg = isEn
      ? `Hello Keysa Spa ${cityLabel}, I would like to book an in-room massage to my address. Please share available therapist info.`
      : `Halo Keysa Spa ${cityLabel}, saya ingin booking pijat panggilan ke lokasi saya. Mohon info terapis yang standby.`;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

function setCity(city, syncTab = true) {
  if (city !== "batam" && city !== "medan") return;
  selectedCity = city;

  document.querySelectorAll(".city-btn").forEach(btn => {
    const isActive = btn.dataset.city === city;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  if (syncTab) {
    switchCoverageTab(city);
  }

  updateWhatsAppLinks();
}

function switchCoverageTab(city) {
  document.querySelectorAll(".city-tab-btn").forEach(tab => {
    const isActive = tab.dataset.cityTab === city;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  const batamPanel = document.getElementById("panel-area-batam");
  const medanPanel = document.getElementById("panel-area-medan");
  if (batamPanel && medanPanel) {
    batamPanel.classList.toggle("active", city === "batam");
    medanPanel.classList.toggle("active", city === "medan");
  }
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem("keysa_lang", lang);

  document.querySelectorAll(".lang-btn").forEach(btn => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  updateWhatsAppLinks();
}

function updateWhatsAppLinks() {
  const activeCity = selectedCity || "batam";

  document.querySelectorAll(".wa-trigger-btn").forEach(btn => {
    btn.href = buildWhatsAppUrl(activeCity, null);
  });

  const branchBatam = document.getElementById("branch-wa-batam");
  if (branchBatam) branchBatam.href = buildWhatsAppUrl("batam", null);

  const branchMedan = document.getElementById("branch-wa-medan");
  if (branchMedan) branchMedan.href = buildWhatsAppUrl("medan", null);

  document.querySelectorAll(".service-book-btn").forEach(btn => {
    const serviceName = btn.getAttribute("data-service-name") || "Massage";
    btn.href = buildWhatsAppUrl(activeCity, serviceName);
  });
}

function openCityModal(serviceName) {
  const modal = document.getElementById("wa-city-modal");
  const btnBatam = document.getElementById("modal-wa-batam");
  const btnMedan = document.getElementById("modal-wa-medan");
  const descEl = document.getElementById("wa-modal-desc");
  if (!modal || !btnBatam || !btnMedan) return;

  btnBatam.href = buildWhatsAppUrl("batam", serviceName);
  btnMedan.href = buildWhatsAppUrl("medan", serviceName);

  if (descEl) {
    if (serviceName) {
      descEl.textContent = currentLang === "en"
        ? `Choose your city to book ${serviceName} via WhatsApp:`
        : `Pilih kota Anda untuk memesan layanan ${serviceName} via WhatsApp:`;
    } else {
      descEl.textContent = translations[currentLang].modal_desc;
    }
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeCityModal() {
  const modal = document.getElementById("wa-city-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function initCityRouting() {
  const params = new URLSearchParams(window.location.search);
  const urlCity = (params.get("kota") || params.get("city") || "").toLowerCase();
  if (urlCity === "batam" || urlCity === "medan") {
    setCity(urlCity, true);
  }

  document.querySelectorAll(".city-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.city) {
        setCity(btn.dataset.city, true);
      }
    });
  });

  document.querySelectorAll(".city-tab-btn").forEach(tab => {
    tab.addEventListener("click", () => {
      if (tab.dataset.cityTab) {
        switchCoverageTab(tab.dataset.cityTab);
      }
    });
  });

  document.querySelectorAll(".wa-trigger-btn, .service-book-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      if (!selectedCity) {
        e.preventDefault();
        const serviceName = btn.getAttribute("data-service-name") || null;
        openCityModal(serviceName);
      }
    });
  });

  const modal = document.getElementById("wa-city-modal");
  const closeBtn = document.getElementById("wa-modal-close");
  if (closeBtn) closeBtn.addEventListener("click", closeCityModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCityModal();
    });
    modal.querySelectorAll(".wa-modal-btn").forEach(a => {
      a.addEventListener("click", () => setTimeout(closeCityModal, 150));
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCityModal();
  });
}

function initFAQ() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const questionBtn = item.querySelector(".faq-question");
    if (questionBtn) {
      questionBtn.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        // Close other items
        faqItems.forEach(i => i.classList.remove("active"));
        // Toggle current item
        if (!isActive) {
          item.classList.add("active");
        }
      });
    }
  });
}

function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (!menuToggle || !mobileNav) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.contains("open");
    menuToggle.classList.toggle("active", !isOpen);
    mobileNav.classList.toggle("open", !isOpen);
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileNav.setAttribute("aria-hidden", String(isOpen));
  });

  // Close when clicking any link
  mobileNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      mobileNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.setAttribute("aria-hidden", "true");
    });
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!mobileNav.contains(e.target) && !menuToggle.contains(e.target)) {
      menuToggle.classList.remove("active");
      mobileNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.setAttribute("aria-hidden", "true");
    }
  });
}

function initStickyHeader() {
  const header = document.getElementById("header");
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initAnalyticsTracking() {
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || typeof window.gtag !== "function") return;
    const link = e.target.closest("a[href]");
    if (!link) return;

    const href = link.href || "";
    if (href.includes("wa.me/6282274139972")) {
      window.gtag("event", "klik_wa_batam", { send_to: "G-YW8EH7ELD8" });
    } else if (href.includes("wa.me/6285658282519")) {
      window.gtag("event", "klik_wa_medan", { send_to: "G-YW8EH7ELD8" });
    } else if (href.includes("maps.app.goo.gl")) {
      window.gtag("event", "klik_google_maps", { send_to: "G-YW8EH7ELD8" });
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Set initial language from storage or default to id
  const savedLang = localStorage.getItem("keysa_lang") || "id";
  setLanguage(savedLang);

  // Initialize Multi-City Routing (Batam & Medan)
  initCityRouting();

  // Initialize Sticky Header Shrink
  initStickyHeader();

  // Initialize GA4 Outbound Click Tracking
  initAnalyticsTracking();

  // Initialize FAQ Accordion
  initFAQ();

  // Initialize Mobile Hamburger Menu
  initMobileMenu();

  // Language button clicks
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang) {
        setLanguage(btn.dataset.lang);
      }
    });
  });

  // Dynamic Year in Footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
