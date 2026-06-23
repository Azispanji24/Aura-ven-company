document.addEventListener('DOMContentLoaded', () => {
    // Current language state ('en' or 'id')
    let currentLanguage = 'en';

    // Translation Dictionary
    const translations = {
        en: {
            "nav-about": "About Us",
            "nav-thesis": "Investment Thesis",
            "nav-portfolio": "Portfolio",
            "nav-news": "News",
            "nav-contact": "Contact",
            "nav-pitch": "Pitch to Us",
            "hero-established": "ESTABLISHED 2018",
            "hero-title": "Empowering Future Giants Through Strategic Capital",
            "hero-desc": "We partner with visionary founders to scale industrial-grade innovation. Aura Ventures provides more than liquidity—we deliver institutional stability and global strategic networks.",
            "hero-explore": "Explore Portfolio",
            "hero-strategy": "Our Strategy",
            "thesis-title": "Investment Thesis",
            "thesis-desc": "We invest in the backbone of the digital economy, focusing on industries where deep capital meets structural necessity.",
            "thesis-t1": "Fintech Synergy",
            "thesis-d1": "Bridging legacy banking infrastructure with next-generation decentralized liquidity. We focus on B2B settlement layers and cross-border regulatory tech.",
            "thesis-t2": "Enterprise SaaS",
            "thesis-d2": "High-moat software solutions that solve non-discretionary enterprise problems. We target vertical AI and mission-critical cloud security.",
            "thesis-t3": "Logistics Infrastructure",
            "thesis-d3": "Smart supply chain resilience through IoT and autonomous robotics. Investing in the physical-digital intersection of global commerce.",
            "port-title": "The Portfolio",
            "port-filter-all": "All Sectors",
            "port-filter-seed": "Seed Stage",
            "port-filter-growth": "Growth Stage",
            "port-c1": "NEXT-GEN PHOTONICS",
            "port-c2": "CYBER SECURITY",
            "port-c3": "BLOCKCHAIN INFRA",
            "port-c4": "CORE COMPUTING",
            "lead-steward": "STEWARDSHIP",
            "lead-title": "Executive Leadership",
            "lead-p1": "MANAGING PARTNER",
            "lead-p2": "CHIEF INVESTMENT OFFICER",
            "lead-p3": "HEAD OF VENTURE GROWTH",
            "lead-p4": "DIRECTOR OF STRATEGY",
            "news-title": "Newsroom",
            "news-view-all": "View All Articles",
            "news-read": "Read Article",
            "news-t1": "Aura Ventures Lead $250M Series C for Lumina Optics",
            "news-d1": "Securing the future of high-speed data transmission through innovative photonic solutions.",
            "news-t2": "Institutional Adoption of Decentralized Infrastructure",
            "news-d2": "A deep dive into how Aura Ventures is shaping the next decade of digital asset storage.",
            "news-t3": "Strategic Partnership: Aura x Global Logistics Forum",
            "news-d3": "Announcing a cross-border initiative to streamline autonomous port operations across Asia.",
            "conn-title": "Connect",
            "conn-desc": "Visit our global headquarters or reach out for institutional partnership opportunities.",
            "conn-hq": "HEADQUARTERS",
            "conn-inq": "GENERAL INQUIRIES",
            "form-title": "Partnership Inquiry",
            "form-name": "FULL NAME",
            "form-org": "ORGANIZATION",
            "form-email": "EMAIL ADDRESS",
            "form-msg": "MESSAGE",
            "form-submit": "Submit Inquiry",
            "form-placeholder-name": "Enter your name",
            "form-placeholder-org": "Company Name",
            "form-placeholder-email": "name@company.com",
            "form-placeholder-msg": "Describe your inquiry...",
            "foot-desc": "Global capital for institutions of the next century. Shaping structural innovation since 2018.",
            "foot-nav": "NAVIGATION",
            "foot-compliance": "COMPLIANCE",
            "foot-privacy": "Privacy Policy",
            "foot-terms": "Terms of Service",
            "foot-sitemap": "Sitemap",
            "foot-login": "Investor Login",
            "foot-leadership": "Our Leadership",
            "foot-press": "Press Room",
            "foot-copyright": "© 2024 Aura Ventures. All rights reserved.",
            "toast-success": "Inquiry submitted successfully! We will contact you soon.",
            "toast-error": "Please fill in all fields with valid information.",
            "submitting": "Submitting..."
        },
        id: {
            "nav-about": "Tentang Kami",
            "nav-thesis": "Tesis Investasi",
            "nav-portfolio": "Portofolio",
            "nav-news": "Berita",
            "nav-contact": "Kontak",
            "nav-pitch": "Ajukan Pitch",
            "hero-established": "DIDIRIKAN 2018",
            "hero-title": "Memberdayakan Raksasa Masa Depan Melalui Modal Strategis",
            "hero-desc": "Kami bermitra dengan para pendiri visioner untuk meningkatkan inovasi kelas industri. Aura Ventures memberikan lebih dari sekadar likuiditas—kami menghadirkan stabilitas institusional dan jaringan strategis global.",
            "hero-explore": "Jelajahi Portofolio",
            "hero-strategy": "Strategi Kami",
            "thesis-title": "Tesis Investasi",
            "thesis-desc": "Kami berinvestasi pada tulang punggung ekonomi digital, berfokus pada industri tempat bertemunya modal besar dan kebutuhan struktural.",
            "thesis-t1": "Sinergi Fintech",
            "thesis-d1": "Menjembatani infrastruktur perbankan warisan dengan likuiditas terdesentralisasi generasi berikutnya. Kami fokus pada lapisan penyelesaian B2B dan teknologi regulasi lintas batas.",
            "thesis-t2": "SaaS Perusahaan",
            "thesis-d2": "Solusi perangkat lunak dengan parit pertahanan tinggi (high-moat) untuk menyelesaikan masalah perusahaan non-diskresioner. Kami menargetkan AI vertikal dan keamanan cloud yang kritis.",
            "thesis-t3": "Infrastruktur Logistik",
            "thesis-d3": "Ketahanan rantai pasok pintar melalui IoT dan robotika otonom. Berinvestasi di persimpangan fisik-digital perdagangan global.",
            "port-title": "Portofolio Kami",
            "port-filter-all": "Semua Sektor",
            "port-filter-seed": "Tahap Awal (Seed)",
            "port-filter-growth": "Tahap Pertumbuhan (Growth)",
            "port-c1": "FOTONIKA GENERASI BERIKUTNYA",
            "port-c2": "KEAMANAN SIBER",
            "port-c3": "INFRASTRUKTUR BLOCKCHAIN",
            "port-c4": "KOMPUTASI INTI",
            "lead-steward": "PENGELOLAAN",
            "lead-title": "Kepemimpinan Eksekutif",
            "lead-p1": "MITRA PENGELOLA",
            "lead-p2": "DIREKTUR UTAMA INVESTASI",
            "lead-p3": "KEPALA PERTUMBUHAN VENTURA",
            "lead-p4": "DIREKTUR STRATEGI",
            "news-title": "Ruang Berita",
            "news-view-all": "Lihat Semua Artikel",
            "news-read": "Baca Artikel",
            "news-t1": "Aura Ventures Memimpin Pendanaan Seri C Senilai $250 Juta untuk Lumina Optics",
            "news-d1": "Mengamankan masa depan transmisi data berkecepatan tinggi melalui solusi fotonik inovatif.",
            "news-t2": "Adopsi Institusional terhadap Infrastruktur Terdesentralisasi",
            "news-d2": "Analisis mendalam tentang bagaimana Aura Ventures membentuk dekade berikutnya dari penyimpanan aset digital.",
            "news-t3": "Kemitraan Strategis: Aura x Forum Logistik Global",
            "news-d3": "Mengumumkan inisiatif lintas batas untuk merampingkan operasi pelabuhan otonom di Asia.",
            "conn-title": "Hubungi Kami",
            "conn-desc": "Kunjungi kantor pusat global kami atau hubungi kami untuk peluang kemitraan institusional.",
            "conn-hq": "KANTOR PUSAT",
            "conn-inq": "PERTANYAAN UMUM",
            "form-title": "Pertanyaan Kemitraan",
            "form-name": "NAMA LENGKAP",
            "form-org": "ORGANISASI",
            "form-email": "ALAMAT EMAIL",
            "form-msg": "PESAN",
            "form-submit": "Kirim Pertanyaan",
            "form-placeholder-name": "Masukkan nama Anda",
            "form-placeholder-org": "Nama Perusahaan",
            "form-placeholder-email": "nama@perusahaan.com",
            "form-placeholder-msg": "Jelaskan pertanyaan Anda...",
            "foot-desc": "Modal global untuk institusi abad berikutnya. Membentuk inovasi struktural sejak 2018.",
            "foot-nav": "NAVIGASI",
            "foot-compliance": "KEPATUHAN",
            "foot-privacy": "Kebijakan Privasi",
            "foot-terms": "Ketentuan Layanan",
            "foot-sitemap": "Peta Situs",
            "foot-login": "Login Investor",
            "foot-leadership": "Kepemimpinan Kami",
            "foot-press": "Ruang Pers",
            "foot-copyright": "© 2024 Aura Ventures. Hak cipta dilindungi undang-undang.",
            "toast-success": "Pertanyaan berhasil dikirim! Kami akan segera menghubungi Anda.",
            "toast-error": "Harap isi semua kolom dengan informasi yang valid.",
            "submitting": "Mengirim..."
        }
    };

    // --- SMOOTH SCROLL FOR ANCHORS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navOffset = 80; // height of the navbar
                const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - navOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Update active state immediately on click
                setActiveNavLink(targetId);
            }
        });
    });

    // Handle "Pitch to Us" button scroll
    const pitchButton = document.querySelector('button.bg-primary');
    if (pitchButton) {
        pitchButton.addEventListener('click', () => {
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                const navOffset = 80;
                const elementPosition = contactSection.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - navOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                const nameInput = contactSection.querySelector('input[type="text"]');
                if (nameInput) {
                    setTimeout(() => nameInput.focus(), 800);
                }
            }
        });
    }

    // Handle Hero Section Buttons
    const explorePortfolioBtn = document.querySelector('section button.border-primary');
    if (explorePortfolioBtn) {
        explorePortfolioBtn.addEventListener('click', () => {
            const portfolioSection = document.querySelector('#portfolio');
            if (portfolioSection) {
                window.scrollTo({
                    top: portfolioSection.getBoundingClientRect().top + window.scrollY - 80,
                    behavior: 'smooth'
                });
            }
        });
    }

    const ourStrategyBtn = document.querySelector('section button.group');
    if (ourStrategyBtn) {
        ourStrategyBtn.addEventListener('click', () => {
            const thesisSection = document.querySelector('#thesis');
            if (thesisSection) {
                window.scrollTo({
                    top: thesisSection.getBoundingClientRect().top + window.scrollY - 80,
                    behavior: 'smooth'
                });
            }
        });
    }

    // --- ACTIVE NAV LINK HIGHLIGHT ---
    const sections = document.querySelectorAll('section, main');
    const navLinks = document.querySelectorAll('nav a');

    function setActiveNavLink(targetId) {
        navLinks.forEach(link => {
            if (link.getAttribute('href') === targetId) {
                link.classList.add('nav-active');
                link.classList.remove('text-on-surface-variant', 'hover:text-primary');
            } else {
                link.classList.remove('nav-active');
                link.classList.add('text-on-surface-variant', 'hover:text-primary');
            }
        });
    }

    // Simple scroll active indicator
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // offset

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                if (section.id) {
                    currentSectionId = '#' + section.id;
                }
            }
        });

        if (currentSectionId) {
            setActiveNavLink(currentSectionId);
        }
    });

    // --- INTERSECTION OBSERVER FOR FADE-RISE ANIMATION ---
    const observerOptions = {
        threshold: 0.1
    };

    const animObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-rise');
                entry.target.style.opacity = '1';
                animObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply fade-rise animation classes
    document.querySelectorAll('section > div').forEach(div => {
        div.style.opacity = '0';
        animObserver.observe(div);
    });

    // --- PORTFOLIO FILTERING ---
    const filterButtons = document.querySelectorAll('#portfolio-filters button');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    if (filterButtons.length && portfolioCards.length) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function () {
                // Remove active classes
                filterButtons.forEach(btn => {
                    btn.classList.remove('text-primary', 'border-b-2', 'border-primary');
                    btn.classList.add('text-on-surface-variant', 'hover:text-primary');
                });

                // Add active class to clicked button
                this.classList.add('text-primary', 'border-b-2', 'border-primary');
                this.classList.remove('text-on-surface-variant', 'hover:text-primary');

                const filterValue = this.getAttribute('data-filter');

                portfolioCards.forEach(card => {
                    card.classList.remove('portfolio-visible', 'portfolio-hidden');
                    const cardStage = card.getAttribute('data-stage');

                    if (filterValue === 'all' || cardStage === filterValue) {
                        card.classList.add('portfolio-visible');
                    } else {
                        card.classList.add('portfolio-hidden');
                    }
                });
            });
        });
    }

    // --- LANGUAGE SWITCHER (EN/ID) ---
    const langToggle = document.getElementById('lang-toggle');
    
    function setLanguage(lang) {
        currentLanguage = lang;
        if (langToggle) {
            langToggle.textContent = lang === 'en' ? 'EN/ID' : 'ID/EN';
        }

        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (translations[lang] && translations[lang][key]) {
                // If it is an input or textarea placeholder
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.setAttribute('placeholder', translations[lang][key]);
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });
    }

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const nextLang = currentLanguage === 'en' ? 'id' : 'en';
            setLanguage(nextLang);
        });
    }

    // --- PARTNERSHIP INQUIRY FORM SUBMISSION & VALIDATION ---
    const contactForm = document.querySelector('#contact form');
    
    // Create Toast elements dynamically
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    document.body.appendChild(toast);

    function showToast(message, isError = false) {
        toast.textContent = message;
        if (isError) {
            toast.style.backgroundColor = '#ba1a1a'; // Tailwind error color
        } else {
            toast.style.backgroundColor = '#0d1c32'; // Tailwind primary container color
        }
        
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = contactForm.querySelector('input[type="text"]:nth-of-type(1)');
            const orgInput = contactForm.querySelector('input[type="text"]:nth-of-type(2)');
            const emailInput = contactForm.querySelector('input[type="email"]');
            const msgInput = contactForm.querySelector('textarea');
            const submitBtn = contactForm.querySelector('button');

            const nameVal = nameInput ? nameInput.value.trim() : '';
            const orgVal = orgInput ? orgInput.value.trim() : '';
            const emailVal = emailInput ? emailInput.value.trim() : '';
            const msgVal = msgInput ? msgInput.value.trim() : '';

            // Simple validation
            let isValid = true;
            
            [nameInput, orgInput, emailInput, msgInput].forEach(input => {
                if (input) {
                    if (!input.value.trim()) {
                        input.classList.add('border-error');
                        isValid = false;
                    } else {
                        input.classList.remove('border-error');
                    }
                }
            });

            // Email check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput && emailVal && !emailRegex.test(emailVal)) {
                emailInput.classList.add('border-error');
                isValid = false;
            }

            if (!isValid) {
                showToast(translations[currentLanguage]['toast-error'], true);
                return;
            }

            // Mock submission
            if (submitBtn) {
                const originalBtnText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.textContent = translations[currentLanguage]['submitting'];
                
                setTimeout(() => {
                    showToast(translations[currentLanguage]['toast-success'], false);
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }, 1500);
            }
        });
    }
});
