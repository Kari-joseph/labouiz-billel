import './index.css';

// TypeScript DOM bindings
document.addEventListener('DOMContentLoaded', () => {

  // Initialize Lucide icons
  if (typeof (window as any).lucide !== 'undefined') {
    (window as any).lucide.createIcons();
  }

  // 1. Interactive Loader 3D BIOCARE
  const loader = document.getElementById('biocare-loader') as HTMLDivElement | null;
  const loaderProgress = document.getElementById('loader-progress') as HTMLDivElement | null;
  const loaderStatus = document.getElementById('loader-status') as HTMLDivElement | null;

  const statusMessages = [
    { threshold: 10, msg: "Initialisation du système..." },
    { threshold: 25, msg: "Vérification de la stérilité des conduits..." },
    { threshold: 45, msg: "Calibration des osmoseurs d'eau purifiée..." },
    { threshold: 65, msg: "Régulation de la pression d'air comprimé (6.2 bar)..." },
    { threshold: 85, msg: "Chargement du vecteur d'énergie de LABOUIZ Billel..." },
    { threshold: 100, msg: "Système intègre. Accès autorisé." }
  ];

  let currentPercent = 0;
  const loaderInterval = setInterval(() => {
    if (currentPercent < 100) {
      currentPercent += Math.floor(Math.random() * 8) + 2;
      if (currentPercent > 100) currentPercent = 100;

      if (loaderProgress) {
        loaderProgress.style.width = `${currentPercent}%`;
      }

      // Update status tag message
      const activeMsg = statusMessages.find(m => currentPercent <= m.threshold);
      if (activeMsg && loaderStatus) {
        loaderStatus.textContent = activeMsg.msg;
      }
    } else {
      clearInterval(loaderInterval);
      if (loader) {
        loader.classList.add('loaded');
        setTimeout(() => {
          loader.style.display = 'none';
        }, 800);
      }
    }
  }, 40);

  // 2. Biotech Custom Cursor System
  const cursorDot = document.getElementById('cursor-dot') as HTMLDivElement | null;
  const cursorFollower = document.getElementById('cursor-follower') as HTMLDivElement | null;

  let mouseX = 0;
  let mouseY = 0;
  let followX = 0;
  let followY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }
  });

  // Smooth secondary tracker loop
  function updateFollower() {
    followX += (mouseX - followX) * 0.15;
    followY += (mouseY - followY) * 0.15;

    if (cursorFollower) {
      cursorFollower.style.left = `${followX}px`;
      cursorFollower.style.top = `${followY}px`;
    }
    requestAnimationFrame(updateFollower);
  }
  requestAnimationFrame(updateFollower);

  // Growth effect on hover
  const interactives = document.querySelectorAll('.interactive, a, button, input, textarea');
  interactives.forEach(element => {
    element.addEventListener('mouseenter', () => {
      document.body.classList.add('hovering-interactive');
    });
    element.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovering-interactive');
    });
  });

  // 3. Floating Sterile Labs Particle Canvas (Bubbles + Water Networks)
  const canvas = document.getElementById('bg-canvas') as HTMLCanvasElement | null;
  if (canvas) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let particles: Array<{
        x: number;
        y: number;
        vx: number;
        vy: number;
        radius: number;
        type: 'bubble' | 'node';
        alpha: number;
        theta?: number;
        speedFactor?: number;
      }> = [];

      const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
      };

      const initParticles = () => {
        particles = [];
        const count = Math.min(60, Math.floor((canvas.width * canvas.height) / 25000));
        for (let i = 0; i < count; i++) {
          const type = Math.random() > 0.45 ? 'node' : 'bubble';
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.8,
            vy: type === 'bubble' ? -(Math.random() * 0.6 + 0.2) : (Math.random() - 0.5) * 0.4,
            radius: type === 'bubble' ? Math.random() * 5 + 2 : Math.random() * 3 + 1.5,
            type: type,
            alpha: Math.random() * 0.4 + 0.1,
            theta: Math.random() * Math.PI * 2,
            speedFactor: Math.random() * 0.02 + 0.01
          });
        }
      };

      const drawParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update and draw particles
        particles.forEach(p => {
          if (p.type === 'bubble') {
            // Sinusoidal motion representing water purification bubbling
            if (p.theta !== undefined && p.speedFactor !== undefined) {
              p.theta += p.speedFactor;
              p.x += Math.sin(p.theta) * 0.2;
            }
            p.y += p.vy;

            // Recycle if floats out of the top
            if (p.y < -10) {
              p.y = canvas.height + 10;
              p.x = Math.random() * canvas.width;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(0, 230, 118, ${p.alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Tiny sterile center
            ctx.beginPath();
            ctx.arc(p.x - p.radius * 0.3, p.y - p.radius * 0.3, p.radius * 0.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 230, 118, ${p.alpha * 1.5})`;
            ctx.fill();
          } else {
            // Standard chemical molecular node moving randomly
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 176, 255, ${p.alpha})`;
            ctx.fill();
          }
        });

        // Compute molecule/node couplings (drawing bonds between adjacent nodes)
        particles.forEach((p1, idx) => {
          if (p1.type === 'node') {
            for (let j = idx + 1; j < particles.length; j++) {
              const p2 = particles[j];
              if (p2.type === 'node') {
                const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
                if (dist < 120) {
                  const currentAlpha = (1 - dist / 120) * 0.15;
                  ctx.beginPath();
                  ctx.moveTo(p1.x, p1.y);
                  ctx.lineTo(p2.x, p2.y);
                  ctx.strokeStyle = `rgba(0, 176, 255, ${currentAlpha})`;
                  ctx.lineWidth = 0.5;
                  ctx.stroke();
                }
              }
            }
          }
        });

        requestAnimationFrame(drawParticles);
      };

      window.addEventListener('resize', resizeCanvas);
      resizeCanvas();
      requestAnimationFrame(drawParticles);
    }
  }

  // 4. Scroll Reveal Intersection Observers
  const revealCards = document.querySelectorAll('.reveal-on-scroll, .timeline-item');
  const observerConfig = {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerConfig);

  revealCards.forEach(card => {
    revealObserver.observe(card);
  });

  // 5. Active Slides Navigation Update (Intersection Observer)
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(item => {
          item.classList.remove('active');
          const link = item.querySelector('a');
          if (link && link.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(sec => {
    navObserver.observe(sec);
  });

  // 6. Mobile Side Menu Toggle Actions
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('mobile-open');
      const icon = mobileToggle.querySelector('.lucide');
      if (icon) {
        if (navMenu.classList.contains('mobile-open')) {
          icon.setAttribute('data-lucide', 'x');
        } else {
          icon.setAttribute('data-lucide', 'menu');
        }
        if ((window as any).lucide) (window as any).lucide.createIcons();
      }
    });

    // Close on click outside or click nav item
    document.addEventListener('click', () => {
      if (navMenu.classList.contains('mobile-open')) {
        navMenu.classList.remove('mobile-open');
        const icon = mobileToggle.querySelector('.lucide');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          if ((window as any).lucide) (window as any).lucide.createIcons();
        }
      }
    });
  }

  // 7. Interactive 3D Parallax Rotation of Hero Reactor
  const heroSculpture = document.getElementById('hero-sculpture');
  if (heroSculpture) {
    heroSculpture.addEventListener('mousemove', (e: Event) => {
      const mouseEvent = e as MouseEvent;
      const rect = heroSculpture.getBoundingClientRect();
      const x = mouseEvent.clientX - rect.left - rect.width / 2;
      const y = mouseEvent.clientY - rect.top - rect.height / 2;

      // Transform coordinate to rotation degrees
      const rotX = -y * 0.15;
      const rotY = x * 0.15;

      const reactor = heroSculpture.querySelector('.reactor-3d') as HTMLDivElement | null;
      if (reactor) {
        reactor.style.transform = `rotateX(${rotX + 15}deg) rotateY(${rotY + 20}deg) scale3d(1.05, 1.05, 1.05)`;
      }
    });

    heroSculpture.addEventListener('mouseleave', () => {
      const reactor = heroSculpture.querySelector('.reactor-3d') as HTMLDivElement | null;
      if (reactor) {
        reactor.style.transform = `rotateX(15deg) rotateY(20deg) scale3d(1, 1, 1)`;
      }
    });
  }

  // 8. 3D Hover tilt orientation effect for cards
  const cardsToTilt = document.querySelectorAll('.stat-card-3d, .visual-panel-card, .cert-card-3d, .lang-panel');
  cardsToTilt.forEach(card => {
    const cardEl = card as HTMLElement;
    cardEl.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = cardEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xc = rect.width / 2;
      const yc = rect.height / 2;
      const rotX = (yc - y) * 0.08;
      const rotY = (x - xc) * 0.08;

      cardEl.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    });

    cardEl.addEventListener('mouseleave', () => {
      cardEl.style.transform = `perspective(600px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
  });

  // 9. Interactive Motor Waves Oscillation Canvas (MSAP Command)
  const motorCanvas = document.getElementById('motor-canvas') as HTMLCanvasElement | null;
  const telemetryFlux = document.getElementById('telemetry-flux') as HTMLSpanElement | null;
  const telemetryTorque = document.getElementById('telemetry-torque') as HTMLSpanElement | null;
  const telemetrySpeed = document.getElementById('telemetry-speed') as HTMLSpanElement | null;

  if (motorCanvas) {
    const mCtx = motorCanvas.getContext('2d');
    if (mCtx) {
      let offset = 0;
      const drawWaves = () => {
        mCtx.clearRect(0, 0, motorCanvas.width, motorCanvas.height);
        
        const width = motorCanvas.width;
        const height = motorCanvas.height;
        const midY = height / 2;

        // Oscillate offset corresponding to rotation
        offset += 0.04;

        // Draw grids
        mCtx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        mCtx.lineWidth = 1;
        for (let i = 0; i < width; i += 20) {
          mCtx.beginPath();
          mCtx.moveTo(i, 0);
          mCtx.lineTo(i, height);
          mCtx.stroke();
        }
        for (let i = 0; i < height; i += 20) {
          mCtx.beginPath();
          mCtx.moveTo(0, i);
          mCtx.lineTo(width, i);
          mCtx.stroke();
        }

        // Draw 3 phase vectors
        // Phase A - BIOCARE primary green
        mCtx.beginPath();
        mCtx.strokeStyle = 'rgba(0, 230, 118, 0.85)';
        mCtx.lineWidth = 2;
        for (let x = 0; x < width; x++) {
          const y = midY + Math.sin(x * 0.02 + offset) * (height * 0.35);
          if (x === 0) mCtx.moveTo(x, y);
          else mCtx.lineTo(x, y);
        }
        mCtx.stroke();

        // Phase B - Blue
        mCtx.beginPath();
        mCtx.strokeStyle = 'rgba(0, 176, 255, 0.75)';
        mCtx.lineWidth = 1.5;
        for (let x = 0; x < width; x++) {
          const y = midY + Math.sin(x * 0.02 + offset + (Math.PI * 2 / 3)) * (height * 0.35);
          if (x === 0) mCtx.moveTo(x, y);
          else mCtx.lineTo(x, y);
        }
        mCtx.stroke();

        // Phase C - Neon purple/pink (Third element)
        mCtx.beginPath();
        mCtx.strokeStyle = 'rgba(168, 85, 247, 0.65)';
        mCtx.lineWidth = 1.5;
        for (let x = 0; x < width; x++) {
          const y = midY + Math.sin(x * 0.02 + offset + (Math.PI * 4 / 3)) * (height * 0.35);
          if (x === 0) mCtx.moveTo(x, y);
          else mCtx.lineTo(x, y);
        }
        mCtx.stroke();

        // Telemetry dynamics
        if (telemetryFlux) {
          telemetryFlux.textContent = (Math.sin(offset * 2) * 0.02).toFixed(3);
        }
        if (telemetryTorque) {
          telemetryTorque.textContent = (3.42 + Math.cos(offset) * 0.15).toFixed(2);
        }
        if (telemetrySpeed) {
          // Relate speed slightly to mouse cursor pointer proximity
          telemetrySpeed.textContent = (1480 + Math.floor(Math.sin(offset) * 20)).toString();
        }

        requestAnimationFrame(drawWaves);
      };

      const handleResize = () => {
        const rect = motorCanvas.parentElement?.getBoundingClientRect();
        if (rect) {
          motorCanvas.width = rect.width;
          motorCanvas.height = rect.height;
        }
      };

      window.addEventListener('resize', handleResize);
      handleResize();
      requestAnimationFrame(drawWaves);
    }
  }

  // 10. Pipeline dynamic scroll guide indicator
  const timelineNode = document.getElementById('timeline-pulse');
  window.addEventListener('scroll', () => {
    if (timelineNode) {
      const scrollPos = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const pct = (scrollPos / (docHeight - windowHeight)) * 100;
      timelineNode.style.top = `${pct}%`;
    }
  });

  // 11. Clipboard copy action mechanics
  const clipboardTriggers = [
    { triggerId: 'copy-phone', text: '0698101544', valId: 'phone-val', original: '0698.10.15.44' },
    { triggerId: 'copy-email', text: 'billellabouiz@yahoo.fr', valId: 'email-val', original: 'billellabouiz@yahoo.fr' },
    { triggerId: 'copy-address', text: "Rue bouhaoili el hadi Ben M'hidi W El Tarf", valId: 'address-val', original: "Ben M'hidi, W El Tarf, Algérie" }
  ];

  clipboardTriggers.forEach(item => {
    const trigger = document.getElementById(item.triggerId);
    const valueSpan = document.getElementById(item.valId);

    if (trigger && valueSpan) {
      trigger.addEventListener('click', () => {
        navigator.clipboard.writeText(item.text).then(() => {
          valueSpan.textContent = "Copié avec succès !";
          valueSpan.style.color = "var(--color-primary)";
          setTimeout(() => {
            valueSpan.textContent = item.original;
            valueSpan.style.color = "var(--text-primary)";
          }, 1500);
        });
      });
    }
  });

  // 12. Sterile Contact Form submissions simulation
  const submissionForm = document.getElementById('contact-form') as HTMLFormElement | null;
  const formToast = document.getElementById('form-toast') as HTMLDivElement | null;
  const submitBtn = document.getElementById('submit-btn') as HTMLButtonElement | null;

  if (submissionForm && formToast) {
    submissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i data-lucide="loader-2" class="spinning"></i> Transmission...';
        if ((window as any).lucide) (window as any).lucide.createIcons();
      }

      // Simulate secure sterile packet transmission
      setTimeout(() => {
        formToast.textContent = "MESSAGE SÉCURISÉ REÇU ! LABOUIZ BILLEL VOUS RÉPONDRA RAPIDEMENT.";
        formToast.className = "success";
        
        submissionForm.reset();

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i data-lucide="send"></i> Envoyer le Message';
          if ((window as any).lucide) (window as any).lucide.createIcons();
        }

        setTimeout(() => {
          formToast.className = "";
        }, 5000);

      }, 1500);
    });
  }

});
