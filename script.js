// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');

function toggleTheme() {
  const isDarkMode = document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  updateThemeIcon();
}

function updateThemeIcon() {
  const isDarkMode = document.body.classList.contains('dark-mode');
  themeToggle.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

themeToggle.addEventListener('click', toggleTheme);

// Load saved theme from localStorage
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }
  updateThemeIcon();
});

// ===== CARD CLICK ANIMATION =====
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', function(e) {
    // Don't trigger animation for button clicks
    if (e.target.closest('.btn') || e.target.closest('a') || e.target.closest('input')) {
      return;
    }
    this.classList.add('active');
    setTimeout(() => {
      this.classList.remove('active');
    }, 200);
  });
});

// ===== ANIMASI MEMBESAR UNTUK DAFTAR SEKOLAH =====
const sekolahRows = document.querySelectorAll('#daftar-sekolah tbody tr');
sekolahRows.forEach(row => {
  row.addEventListener('click', function() {
    this.classList.add('grow-anim');
    setTimeout(() => {
      this.classList.remove('grow-anim');
    }, 400);
  });
});

// ===== ANIMASI MEMBESAR UNTUK PROFIL PEMBUAT =====
const infoItems = document.querySelectorAll('.info-item');
infoItems.forEach(item => {
  item.addEventListener('click', function() {
    this.classList.add('grow-anim');
    setTimeout(() => {
      this.classList.remove('grow-anim');
    }, 400);
  });
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeIn 0.6s ease forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.card').forEach(card => {
  observer.observe(card);
});
