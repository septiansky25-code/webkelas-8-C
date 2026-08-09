// DATA GURU MATA PELAJARAN
const guruData = [
  { mapel: "Pendidikan Agama Protestan", nama: "Susy Simanjuntak, S.Th", nip: "NIP. 19830103 201101 2 013" },
  { mapel: "Pendidikan Agama Katolik", nama: "Siskayana Sitanggang, S.Ag", nip: "NIP. 19910108 202221 2 006" },
  { mapel: "PPKn", nama: "Sahata Oberlin Hasugian, S.Pd", nip: "NIP. 19811216 200904 1 002" },
  { mapel: "Bahasa Indonesia", nama: "Indah Junitha P. Naibaho", nip: "NIP. 19830630 201101 2 006" },
  { mapel: "Bahasa Inggris", nama: "Elsa Nopalina Naibaho, S.Pd", nip: "NIP. 19901217 202321 2 029" },
  { mapel: "Matematika", nama: "Serli Naibaho, S.Pd", nip: "NIP. 19661027 200604 2 001" },
  { mapel: "IPA", nama: "Madonna K. Manalu, S.Pd", nip: "NIP. 19751119 200502 2 001" },
  { mapel: "IPS", nama: "Leski Lamberka Limbong, S.Pd", nip: "NIP. 19740622 200801 2  001" },
  { mapel: "Seni Budaya", nama: "Sabrina, S.Pd" },
  { mapel: "Informatika", nama: "Rospenda Situmorang, S.T", nip: "NIP. 19820731 202521 2 035" },
  { mapel: "Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)", nama: "Sunario Simbolon, S.Ag", nip: "NIP. 19771023 200604 1 005" },
  { mapel: "Mulok", nama: "Piter Sihombing, S.Ag", nip: "NIP. 19880916 202321 1 012" },
  { mapel: "KKA", nama: "Eyxzaprilia Pratiwi Simanjuntak, S.Pd" }
];

document.addEventListener("DOMContentLoaded", () => {
  // 1. GENERATE GURU CARDS
  const guruGrid = document.getElementById("guru-grid-container");
  if (guruGrid) {
    guruData.forEach((guru, idx) => {
      const card = document.createElement("div");
      card.className = "glass-card guru-card tilt-card reveal";
      card.style.transitionDelay = `${idx * 0.05}s`;
      card.innerHTML = `
        <div class="guru-subject">${guru.mapel}</div>
        <div class="guru-info">
          <div class="guru-name">${guru.nama}</div>
          ${guru.nip ? `<div class="struktur-nip">${guru.nip}</div>` : ''}
        </div>
      `;
      guruGrid.appendChild(card);
    });
  }

  // 2. CARD SLIDER LOGIC
  const track = document.getElementById('cardTrack');
  const slides = document.querySelectorAll('.card-slide');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const dotsContainer = document.getElementById('dotsContainer');
  const sliderWrapper = document.querySelector(".card-slider-wrapper");

  if (track && slides.length > 0) {
    let currentIndex = 0;
    let autoSlideTimer = null;

    dotsContainer.innerHTML = "";
    slides.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetAutoSlide();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateSlider() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentIndex);
      });
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
      });
    }

    function goToSlide(index) {
      if (index < 0) {
        currentIndex = slides.length - 1;
      } else if (index >= slides.length) {
        currentIndex = 0;
      } else {
        currentIndex = index;
      }
      updateSlider();
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        resetAutoSlide();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        resetAutoSlide();
      });
    }

    function startAutoSlide() {
      autoSlideTimer = setInterval(() => {
        goToSlide(currentIndex + 1);
      }, 5000);
    }

    function resetAutoSlide() {
      clearInterval(autoSlideTimer);
      startAutoSlide();
    }

    if (sliderWrapper) {
      sliderWrapper.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
      sliderWrapper.addEventListener('mouseleave', () => startAutoSlide());
    }

    startAutoSlide();
  }

  // 3. LOADING SCREEN
  const progress = document.getElementById("loader-progress");
  const loader = document.getElementById("loading-screen");
  let width = 0;
  const interval = setInterval(() => {
    if (width >= 100) {
      clearInterval(interval);
      if (loader) {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
      }
      reveal();
    } else {
      width += Math.floor(Math.random() * 15) + 10;
      if (width > 100) width = 100;
      if (progress) progress.style.width = width + '%';
    }
  }, 80);

  // 4. CURSOR & GLOW TRAIL
  const cursorDot = document.getElementById("cursor-dot");
  const cursorRing = document.getElementById("cursor-ring");
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }
  });

  function animateRing() {
    const speed = 0.15;
    ringX += (mouseX - ringX) * speed;
    ringY += (mouseY - ringY) * speed;
    if (cursorRing) {
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
    }
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverables = document.querySelectorAll("a, button, .nav-link, .tilt-card, .btn-premium, .nav-arrow, .dot");
  hoverables.forEach(el => {
    el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });

  // 5. PARTICLE CANVAS SYSTEM
  const canvas = document.getElementById("particle-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let particlesArray = [];

    function setCanvasSize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener("resize", () => {
      setCanvasSize();
      initParticles();
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() * 0.4 - 0.2);
        this.speedY = (Math.random() * 0.4 - 0.2);
        this.color = Math.random() > 0.5 ? 'rgba(30, 64, 175, 0.08)' : 'rgba(245, 158, 11, 0.08)';
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      const count = Math.min(Math.floor(canvas.width / 18), 70);
      for (let i = 0; i < count; i++) {
        particlesArray.push(new Particle());
      }
    }
    initParticles();

    function handleParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();

        for (let j = i; j < particlesArray.length; j++) {
          const dx = particlesArray[i].x - particlesArray[j].x;
          const dy = particlesArray[i].y - particlesArray[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(30, 64, 175, ${0.03 - (distance / 110) * 0.03})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
            ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(handleParticles);
    }
    handleParticles();
  }

  // 6. MAGNETIC EFFECT
  const magneticElements = document.querySelectorAll(".magnetic");
  magneticElements.forEach(elem => {
    elem.addEventListener("mousemove", function(e) {
      const bound = this.getBoundingClientRect();
      const x = e.clientX - bound.left - (bound.width / 2);
      const y = e.clientY - bound.top - (bound.height / 2);
      this.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
      this.style.transition = 'transform 0.1s linear';
    });
    
    elem.addEventListener("mouseleave", function() {
      this.style.transform = 'translate(0px, 0px)';
      this.style.transition = 'transform 0.5s var(--transition-fluid)';
    });
  });

  // 7. 3D TILT EFFECT
  const tiltCards = document.querySelectorAll(".tilt-card");
  tiltCards.forEach(card => {
    card.addEventListener("mousemove", function(e) {
      const bound = this.getBoundingClientRect();
      const x = e.clientX - bound.left - (bound.width / 2);
      const y = e.clientY - bound.top - (bound.height / 2);
      
      const maxRotation = 10;
      const rotX = -(y / (bound.height / 2)) * maxRotation;
      const rotY = (x / (bound.width / 2)) * maxRotation;
      
      this.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-5px)`;
      this.style.transition = 'transform 0.1s linear, box-shadow 0.3s';
      this.style.boxShadow = '0 30px 60px rgba(30, 64, 175, 0.12)';
    });

    card.addEventListener("mouseleave", function() {
      this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      this.style.transition = 'transform 0.8s var(--transition-fluid), box-shadow 0.8s';
      this.style.boxShadow = 'var(--shadow-premium)';
    });
  });

  // 8. RIPPLE EFFECT
  document.addEventListener("mousedown", (e) => {
    const target = e.target.closest("a, button, .btn-premium");
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    
    target.appendChild(ripple);
    
    ripple.addEventListener("animationend", () => ripple.remove());
  });

  // 9. TYPING EFFECT
  const textToType = "Website Resmi Kelas VIII C";
  let textIndex = 0;
  const typeSpan = document.getElementById("typing-text");

  function typeEffect() {
    if (typeSpan && textIndex < textToType.length) {
      typeSpan.textContent += textToType.charAt(textIndex);
      textIndex++;
      setTimeout(typeEffect, 100);
    } else if (typeSpan) {
      typeSpan.style.borderRight = 'none';
    }
  }
  setTimeout(typeEffect, 1200);

  // 10. SCROLL REVEAL & HEADER STICKY
  const header = document.getElementById("main-header");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const reveals = document.querySelectorAll(".reveal");

  function reveal() {
    const triggerBottom = window.innerHeight * 0.85;
    
    reveals.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      if (elementTop < triggerBottom) {
        element.classList.add("active");
      }
    });

    if (window.scrollY > 50) {
      if (header) header.classList.add("scrolled");
      if (backToTopBtn) backToTopBtn.classList.add("show");
    } else {
      if (header) header.classList.remove("scrolled");
      if (backToTopBtn) backToTopBtn.classList.remove("show");
    }

    const sections = document.querySelectorAll("section");
    sections.forEach(section => {
      const top = section.offsetTop - 150;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (window.scrollY >= top && window.scrollY < top + height) {
        document.querySelectorAll(".nav-link").forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", reveal);

  // 11. MOBILE MENU TOGGLE
  const burger = document.getElementById("menu-burger");
  const navMenu = document.getElementById("nav-menu");

  if (burger && navMenu) {
    burger.addEventListener("click", () => {
      burger.classList.toggle("open");
      navMenu.classList.toggle("open");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        burger.classList.remove("open");
        navMenu.classList.remove("open");
      });
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // DATA 32 SISWA SESUAI DENAH GAMBAR (16 MEJA)
  const daftarSiswa = [
    // Kolom 1 (Biru Muda)
    "Darmanto", "Valentino",   // Meja 1
    "Sapril", "Jokowi",       // Meja 2
    "Baydya", "Farhan",       // Meja 3
    "Leonardo", "Arifin",     // Meja 4

    // Kolom 2 (Hijau Muda)
    "Zefanya", "Monica",      // Meja 5
    "Pricila", "Amelia",      // Meja 6
    "Rian", "Remico",         // Meja 7
    "Ferdy", "Hezericco",     // Meja 8

    // Kolom 3 (Oranye)
    "Benevan", "Josua",       // Meja 9
    "Wulan", "Adriyanta",     // Meja 10
    "Layla", "Natasya",       // Meja 11
    "Handiko", "Suryani",     // Meja 12

    // Kolom 4 (Ungu)
    "Amos", "Gabriella",      // Meja 13
    "Kasih", "Silvi",         // Meja 14
    "Hottua", "Rendiko",      // Meja 15
    "Fodly", "Frans"          // Meja 16
  ];

  const seatingContainer = document.getElementById("siswa-seating-container");
  if (seatingContainer) {
    seatingContainer.innerHTML = ""; // Bersihkan kontainer
    
    // Render 16 meja
    for (let i = 0; i < 16; i++) {
      const siswa1 = daftarSiswa[i * 2] || "-";
      const siswa2 = daftarSiswa[i * 2 + 1] || "-";

      const deskCard = document.createElement("div");
      deskCard.className = "glass-card desk-card tilt-card active";
      deskCard.innerHTML = `
        <div class="desk-header">
          <i class="fa-solid fa-chair"></i> Meja ${i + 1}
        </div>
        <div class="desk-students">
          <div class="student-item">
            <i class="fa-solid fa-user-graduate"></i> ${siswa1}
          </div>
          <div class="student-item">
            <i class="fa-solid fa-user-graduate"></i> ${siswa2}
          </div>
        </div>
      `;
      seatingContainer.appendChild(deskCard);
    }
  }
});

// ==========================================================================
// SCROLL REVEAL ANIMATION LOGIC
// ==========================================================================
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Animasi aktif saat 15% elemen masuk layar
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve jika ingin animasi hanya berjalan sekali saat di-scroll
        // observer.unobserve(entry.target); 
      }
    });
  }, observerOptions);

  reveals.forEach(el => observer.observe(el));
}

// Jalankan fungsi animasi setelah dokumen selesai dimuat
document.addEventListener('DOMContentLoaded', initScrollReveal);