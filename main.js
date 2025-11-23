// nav toggle
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-bars');
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
}

// Scroll Active Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (scrollY >= (sectionTop - 150)) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
  
  // Close mobile menu when scrolling
  navbar.classList.remove('active');
  menuIcon.classList.remove('fa-xmark');
});

// Scroll Reveal Animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .service-box, .project-card').forEach(el => {
  observer.observe(el);
});

// Typing Effect for home section
const typingText = document.querySelector('.home-content h3 span');
if (typingText) {
  const textContent = typingText.textContent;
  typingText.textContent = '';
  let i = 0;
  
  const typeWriter = () => {
    if (i < textContent.length) {
      typingText.textContent += textContent.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  };
  
  setTimeout(typeWriter, 500);
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Parallax Effect on Home Image
window.addEventListener('scroll', () => {
  const homeImg = document.querySelector('.home-img');
  if (homeImg) {
    const scrolled = window.scrollY;
    homeImg.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

// Service Box Hover Effect Enhancement
const serviceBoxes = document.querySelectorAll('.service-box');
serviceBoxes.forEach(box => {
  box.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-10px) scale(1.02)';
  });
  
  box.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// Project Card Hover Effect
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-15px)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});

// Social Icons Animation on Hover
const socialIcons = document.querySelectorAll('.social-icon a');
socialIcons.forEach(icon => {
  icon.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.2) rotate(360deg)';
  });
  
  icon.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1) rotate(0deg)';
  });
});

// Button Click Ripple Effect
const buttons = document.querySelectorAll('.btn, .gradient-btn');
buttons.forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// Counter Animation for Service Boxes
let countersAnimated = false;
const animateCounters = () => {
  if (countersAnimated) return;
  
  const serviceSection = document.querySelector('.service');
  const rect = serviceSection.getBoundingClientRect();
  
  if (rect.top < window.innerHeight * 0.75) {
    countersAnimated = true;
    // Add any counter animation logic here if needed
  }
};

window.addEventListener('scroll', animateCounters);

// Header Background on Scroll
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});