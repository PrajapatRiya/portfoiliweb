/* ==========================================================================
   Samir.dev - Web Developer Portfolio Main Script
   Handles Interactive Canvas, Typing Effect, Filters, Modals, Forms & Toasts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. Ambient Particle Canvas Background
     -------------------------------------------------------------------------- */
  const initCanvas = () => {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 20), 60);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2
      });
    }

    let mouse = { x: null, y: null };
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw particle nodes & links
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 242, 254, ${p1.alpha})`;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 242, 254, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(render);
    };

    render();
  };

  initCanvas();

  /* --------------------------------------------------------------------------
     2. Dynamic Typing Text Effect in Hero
     -------------------------------------------------------------------------- */
  const initTypingEffect = () => {
    const typingTextElem = document.getElementById('typing-text');
    if (!typingTextElem) return;

    const roles = [
      'Full-Stack Web Developer',
      'React & React Native Engineer',
      'Tailwind CSS Craftsman',
      'Database Specialist (SQL & Mongo)'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 80;
    const deleteSpeed = 40;
    const pauseDelay = 1800;

    const type = () => {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typingTextElem.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingTextElem.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(type, pauseDelay);
        return;
      }

      if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }

      setTimeout(type, isDeleting ? deleteSpeed : typeSpeed);
    };

    type();
  };

  initTypingEffect();

  /* --------------------------------------------------------------------------
     3. Navbar Scroll & Active Section Highlighting
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section.section');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  /* --------------------------------------------------------------------------
     4. Mobile Navigation Drawer Toggle
     -------------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksContainer = document.getElementById('nav-links');

  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navLinksContainer.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close menu when link clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. Skill Progress Bars Animation on Scroll
     -------------------------------------------------------------------------- */
  const skillsSection = document.getElementById('skills');
  const progressFills = document.querySelectorAll('.skill-progress-fill');

  if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          progressFills.forEach(fill => {
            const targetWidth = fill.getAttribute('data-progress');
            fill.style.width = `${targetWidth}%`;
          });
          skillsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    skillsObserver.observe(skillsSection);
  }

  /* --------------------------------------------------------------------------
     6. Skill Category Filter Tabs
     -------------------------------------------------------------------------- */
  const skillFilterBtns = document.querySelectorAll('.skills-filter .filter-btn[data-filter]');
  const skillCards = document.querySelectorAll('.skill-card');

  skillFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      skillFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterVal === 'all' || category === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => { card.style.display = 'none'; }, 200);
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     7. Project Category Filter Tabs
     -------------------------------------------------------------------------- */
  const projFilterBtns = document.querySelectorAll('[data-project-filter]');
  const projectCards = document.querySelectorAll('.project-card');

  projFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      projFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-project-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-project-category');
        if (filterVal === 'all' || category === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => { card.style.display = 'none'; }, 200);
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     8. Project Modal Preview System
     -------------------------------------------------------------------------- */
  const projectData = {
    '1': {
      title: 'DevPulse Store & Analytics Dashboard',
      category: 'Full-Stack E-Commerce Platform',
      image: 'assets/project_ecommerce.png',
      description: 'DevPulse is an end-to-end full-stack e-commerce web solution built for high performance, dynamic product catalog searching, user cart checkout, and real-time sales reporting.',
      features: [
        'Responsive UI built with React & styled cleanly with Tailwind CSS.',
        'Relational database architecture built in SQL for order processing and inventory control.',
        'MongoDB document storage for user activity logs and product analytics.',
        'RESTful API communication with fast JSON payloads.'
      ],
      live: '#',
      github: 'https://github.com'
    },
    '2': {
      title: 'FitTrack Native Tracker App',
      category: 'React Native Mobile Application',
      image: 'assets/project_mobile_fitness.png',
      description: 'FitTrack is a cross-platform mobile application developed with React Native for iOS and Android devices, allowing users to track daily workouts, steps, calorie burn, and health goals.',
      features: [
        'Native iOS & Android compilation using React Native framework.',
        'Dark mode aesthetic with smooth fluid charts & step counters.',
        'SQL backend database for secure user progress metrics storage.',
        'Offline data persistence and background activity sync.'
      ],
      live: '#',
      github: 'https://github.com'
    },
    '3': {
      title: 'Nexus Realtime Task Workspace',
      category: 'Web Collaborative Workspace',
      image: 'assets/project_task_nexus.png',
      description: 'Nexus is a sleek, modern project management and Kanban workspace app built for agile teams. It allows real-time task drag-and-drop, deadline tagging, and team member assignments.',
      features: [
        'Modern glassmorphic interface designed with Tailwind CSS & custom keyframes.',
        'MongoDB backend for flexible, scalable task board document schema.',
        'React state management with instant UI feedback.',
        'Interactive team comments and file attachment previewing.'
      ]
    }
  };

  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalDescription = document.getElementById('modal-description');
  const modalFeatures = document.getElementById('modal-features');

  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = btn.getAttribute('data-project-id');
      const data = projectData[projId];
      if (!data) return;

      modalImg.src = data.image;
      modalTitle.textContent = data.title;
      modalCategory.textContent = data.category;
      modalDescription.textContent = data.description;

      modalFeatures.innerHTML = '';
      data.features.forEach(feat => {
        const li = document.createElement('li');
        li.textContent = feat;
        modalFeatures.appendChild(li);
      });

      projectModal.classList.add('active');
      projectModal.setAttribute('aria-hidden', 'false');
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      projectModal.classList.remove('active');
      projectModal.setAttribute('aria-hidden', 'true');
    });
  }

  // Close modal on overlay click
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      projectModal.classList.remove('active');
      projectModal.setAttribute('aria-hidden', 'true');
    }
  });

  /* --------------------------------------------------------------------------
     9. Toast Notification Helper
     -------------------------------------------------------------------------- */
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  const showToast = (message, duration = 3500) => {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  };

  /* --------------------------------------------------------------------------
     10. Contact Form Validation & Submission
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const message = document.getElementById('message')?.value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      // Simulate sending
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
      }

      setTimeout(() => {
        showToast(`Thank you, ${name}! Your message has been sent to Samir.`);
        contactForm.reset();

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>`;
        }
      }, 1200);
    });
  }

  /* --------------------------------------------------------------------------
     11. Copy to Clipboard Feature
     -------------------------------------------------------------------------- */
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied to clipboard: ${textToCopy}`);
      }).catch(() => {
        showToast('Failed to copy. Please copy manually.');
      });
    });
  });

  /* --------------------------------------------------------------------------
     12. Back to Top Floating Button
     -------------------------------------------------------------------------- */
  const backToTopBtn = document.getElementById('back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
