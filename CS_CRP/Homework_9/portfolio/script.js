/* ============================================
   THE UNFINISHED CASE FILE — Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Navigation Toggle ---
  const toggle = document.querySelector('.mobile-toggle');
  const navTabs = document.querySelector('.nav-tabs');

  if (toggle && navTabs) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      navTabs.classList.toggle('open');
      toggle.textContent = toggle.classList.contains('open') ? '✕' : '📁';
    });
  }

  // --- Project Folder Toggles ---
  document.querySelectorAll('.folder-header').forEach(header => {
    header.addEventListener('click', () => {
      const folder = header.closest('.project-folder');
      folder.classList.toggle('open');
    });
  });

  // --- Scroll Reveal ---
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // --- Stagger Stamps ---
  document.querySelectorAll('.stamp').forEach((stamp, i) => {
    stamp.style.animationDelay = `${0.3 + i * 0.2}s`;
  });

  // --- Typewriter Effect ---
  document.querySelectorAll('[data-typewriter]').forEach(el => {
    const text = el.textContent;
    el.textContent = '';
    el.style.visibility = 'visible';
    let i = 0;
    const speed = parseInt(el.dataset.typewriter) || 40;

    function type() {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }

    // Start when element is in view
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setTimeout(type, 500);
        observer.disconnect();
      }
    });
    observer.observe(el);
  });

  // --- Hover tilt on evidence links ---
  document.querySelectorAll('.evidence-link').forEach(link => {
    link.addEventListener('mousemove', (e) => {
      const rect = link.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      link.style.transform = `translateY(-6px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });

    link.addEventListener('mouseleave', () => {
      link.style.transform = '';
    });
  });

  // --- Page transition fade-in ---
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease-in';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

});
