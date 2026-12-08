document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================
  // THEME TOGGLE (DARK / LIGHT)
  // ==========================================
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio_v2_theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('portfolio_v2_theme', next);
    });
  }

  // ==========================================
  // MOBILE MENU & ACTIVE LINK HIGHLIGHTING
  // ==========================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksWrap = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navLinksWrap) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinksWrap.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinksWrap.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 140;
    let activeId = 'top';

    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        activeId = sec.getAttribute('id');
      }
    });

    if (window.scrollY < 120) {
      activeId = 'top';
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // ==========================================
  // TERMINAL TYPING ANIMATION
  // ==========================================
  const typedRoleEl = document.getElementById('typed-role');
  const roles = [
    'AI & Data Science Engineer',
    'Applied Machine Learning Developer',
    'Full-Stack Python & React Builder',
    'Problem Solver & Event Anchor'
  ];

  let rIdx = 0;
  let cIdx = 0;
  let deleting = false;

  const tickTyping = () => {
    if (!typedRoleEl) return;
    const currentWord = roles[rIdx];

    if (!deleting) {
      cIdx++;
      typedRoleEl.textContent = currentWord.slice(0, cIdx);
      if (cIdx === currentWord.length) {
        deleting = true;
        setTimeout(tickTyping, 1800);
        return;
      }
      setTimeout(tickTyping, 75);
    } else {
      cIdx--;
      typedRoleEl.textContent = currentWord.slice(0, cIdx);
      if (cIdx === 0) {
        deleting = false;
        rIdx = (rIdx + 1) % roles.length;
        setTimeout(tickTyping, 250);
        return;
      }
      setTimeout(tickTyping, 40);
    }
  };
  if (typedRoleEl) {
    setTimeout(tickTyping, 400);
  }

  // ==========================================
  // PROJECT FILTERING
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-pill');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        const match = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('visible');
        }
      });
    });
  });

  // ==========================================
  // SCROLL REVEAL OBSERVER
  // ==========================================
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // ==========================================
  // CONTACT FORM (WEB3FORMS)
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const formError = document.getElementById('form-error');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalHtml = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      formSuccess.style.display = 'none';
      formError.style.display = 'none';

      const formData = new FormData(contactForm);
      const ACCESS_KEY = '877a4c50-56d0-4bbe-96dc-e39cfe8cf1d8';
      formData.append('access_key', ACCESS_KEY);

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
        .then(async (res) => {
          const data = await res.json();
          if (res.status === 200 || data.success) {
            formSuccess.style.display = 'flex';
            contactForm.reset();
          } else {
            formError.style.display = 'flex';
          }
        })
        .catch(() => {
          formError.style.display = 'flex';
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
          if (typeof lucide !== 'undefined') lucide.createIcons();
        });
    });
  }
});
