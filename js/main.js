'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const toast = document.getElementById('toast');

  // ------------------------------------------------------------------------
  // 1. Mobile Navigation Toggle
  // ------------------------------------------------------------------------
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 2. Sticky Navbar Scroll State
  // ------------------------------------------------------------------------
  const handleScroll = () => {
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ------------------------------------------------------------------------
  // 3. Active Section Scroll-Spy
  // ------------------------------------------------------------------------
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', isMatch);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  // ------------------------------------------------------------------------
  // 4. Scroll Reveal & Skill Progress Animation
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');

        const progressBars = entry.target.querySelectorAll('.progress-fill');
        progressBars.forEach((bar) => {
          const targetWidth = bar.getAttribute('data-width');
          if (targetWidth) {
            bar.style.width = targetWidth;
          }
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ------------------------------------------------------------------------
  // 5. Hero Typing Effect
  // ------------------------------------------------------------------------
  const typingEl = document.getElementById('typing-text');
  const roles = [
    'Full-Stack Developer',
    'C++ & Systems Enthusiast',
    'React UI Engineer',
    'Problem Solver'
  ];

  if (typingEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = true;

    const tick = () => {
      const currentRole = roles[roleIdx];
      if (isDeleting) {
        charIdx--;
        typingEl.textContent = currentRole.slice(0, charIdx);
      } else {
        charIdx++;
        typingEl.textContent = currentRole.slice(0, charIdx);
      }

      let delay = isDeleting ? 45 : 85;
      if (!isDeleting && charIdx === currentRole.length) {
        isDeleting = true;
        delay = 1800;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 350;
      }
      setTimeout(tick, delay);
    };

    setTimeout(tick, 1800);
  }

  // ------------------------------------------------------------------------
  // 6. Toast Helper
  // ------------------------------------------------------------------------
  let toastTimer = null;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  };

  // ------------------------------------------------------------------------
  // 7. Project Details Modal
  // ------------------------------------------------------------------------
  const projectData = {
    algoviz: {
      type: 'Web App',
      title: 'AlgoViz Studio',
      desc: 'An interactive algorithm and data structure visualizer designed to help Computer Science students build intuition for graph traversal, sorting, and balanced trees.',
      highlights: [
        'Supports Dijkstra, A*, BFS/DFS, Merge Sort, Quick Sort, and AVL tree rotations.',
        'Real-time step-by-step playback controls with variable speed and custom grid walls.',
        'Built with modular React hooks and zero external visualization libraries.'
      ],
      tags: ['React', 'JavaScript', 'CSS3', 'HTML5']
    },
    codepulse: {
      type: 'Systems Tool',
      title: 'CodePulse Benchmarker',
      desc: 'A lightweight benchmarking suite for comparing C++ and Python algorithm implementations across escalating input sizes.',
      highlights: [
        'Automated test-case runner measuring wall-clock runtime and peak RSS memory.',
        'Python runner script exports JSON telemetry consumed by a clean vanilla JS dashboard.',
        'Helps identify O(n^2) vs O(n log n) bottlenecks before submitting competitive solutions.'
      ],
      tags: ['C++', 'Python', 'JavaScript', 'CSS3']
    },
    devtrack: {
      type: 'Productivity',
      title: 'DevTrack Workspace',
      desc: 'A keyboard-friendly Kanban board and sprint planner tailored for student project teams and hackathon sprints.',
      highlights: [
        'Drag-and-drop task columns (Backlog, In Progress, Review, Done) with instant filtering.',
        'Integrated Pomodoro timer and localStorage persistence with zero backend setup.',
        'Accessible semantic HTML5 markup and responsive mobile-first CSS Grid layout.'
      ],
      tags: ['React', 'HTML5', 'CSS3', 'JavaScript']
    }
  };

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalType = document.getElementById('modal-type');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalList = document.getElementById('modal-list');
  const modalTags = document.getElementById('modal-tags');

  const openModal = (key) => {
    const data = projectData[key];
    if (!data || !modal) return;

    modalType.textContent = data.type;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalList.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalList.appendChild(li);
    });

    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.project-link-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-project'));
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  // ------------------------------------------------------------------------
  // 8. Copy Email & Contact Form
  // ------------------------------------------------------------------------
  const copyBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('email-text');

  if (copyBtn && emailText) {
    copyBtn.addEventListener('click', async () => {
      const email = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied to clipboard!');
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !message) {
        showToast('Please fill in all fields before sending.');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address.');
        return;
      }

      showToast(`Thanks ${name}! Your message has been recorded.`);
      contactForm.reset();
    });
  }

  // ------------------------------------------------------------------------
  // 9. Footer Year
  // ------------------------------------------------------------------------
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
