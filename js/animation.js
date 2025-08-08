const menuButton = document.getElementById('menu-button');
const dropdownMenu = document.getElementById('nav-menu');
const sectionLabel = document.getElementById('current-section');
const navLinks = document.querySelectorAll('.dropdown-menu a');

// Open/close menu
menuButton.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevent click from bubbling to the document
  dropdownMenu.classList.toggle('show');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  const isClickInsideMenu = dropdownMenu.contains(e.target);
  const isClickOnMenuButton = menuButton.contains(e.target);

  if (!isClickInsideMenu && !isClickOnMenuButton) {
    dropdownMenu.classList.remove('show');
  }
});

// Close menu when link clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    dropdownMenu.classList.remove('show');
  });
});

// Update section label on scroll
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 100;

  navLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (
      section.offsetTop <= scrollPos &&
      section.offsetTop + section.offsetHeight > scrollPos
    ) {
      sectionLabel.textContent = link.textContent;
    }
  });
});


//project carousel
document.addEventListener("DOMContentLoaded", () => {
  new Swiper(".project-swiper", {
    loop: false,
    slidesPerView: 1,
    spaceBetween: 30,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    }
  });
});


const swiper = new Swiper('.project-swiper', {
  slidesPerView: 1,
  spaceBetween: 0,
  loop: false,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
  },
});

