// Scroll-driven animation for browsers without native support
document.addEventListener('DOMContentLoaded', () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe all scroll-animation elements
  document.querySelectorAll('.scroll-scale, .scroll-fade, .scroll-stretch').forEach((el) => {
    observer.observe(el);
  });

  // Advanced scroll-driven transform effect
  let scrollProgress = 0;
  const scrollElements = document.querySelectorAll('[data-scroll-effect]');

  window.addEventListener('scroll', () => {
    scrollProgress = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;

    scrollElements.forEach((el) => {
      const effect = el.getAttribute('data-scroll-effect');
      const intensity = parseFloat(el.getAttribute('data-intensity') || '1');

      if (effect === 'stretch') {
        // Stretch/expand effect
        const scaleY = 0.5 + (scrollProgress / 100) * 0.5 * intensity;
        const clipStart = Math.max(0, 50 - (scrollProgress / 2) * intensity);
        const clipEnd = Math.max(0, 50 - (scrollProgress / 2) * intensity);
        el.style.transform = `scaleY(${scaleY})`;
        el.style.clipPath = `inset(${clipStart}% 0 ${clipEnd}% 0)`;
      } else if (effect === 'flow') {
        // Flow/stream effect
        const offsetX = (scrollProgress / 100) * 100 * intensity;
        el.style.backgroundPosition = `${offsetX}% 0`;
      } else if (effect === 'rotate') {
        // Rotation effect
        const rotation = (scrollProgress / 100) * 360 * intensity;
        el.style.transform = `rotate(${rotation}deg)`;
      } else if (effect === 'parallax') {
        // Parallax effect
        const offset = (scrollProgress / 100) * 50 * intensity;
        el.style.transform = `translateY(${offset}px)`;
      }
    });
  });

  // Animate lines on scroll
  const animateLines = () => {
    const lines = document.querySelectorAll('.animated-line');
    lines.forEach((line) => {
      const rect = line.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

      if (isVisible) {
        const progress = 1 - rect.top / window.innerHeight;
        line.style.strokeDashoffset = Math.max(0, 1000 - progress * 1000);
      }
    });
  };

  window.addEventListener('scroll', animateLines);
  animateLines();

  // Particle effect on scroll
  const createParticles = () => {
    const particleContainer = document.getElementById('particles');
    if (!particleContainer) return;

    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;

    if (scrollPercent % 10 < 5) {
      const particle = document.createElement('div');
      particle.style.position = 'fixed';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.width = Math.random() * 4 + 2 + 'px';
      particle.style.height = particle.style.width;
      particle.style.background = Math.random() > 0.5 ? '#00d9ff' : '#ffd700';
      particle.style.borderRadius = '50%';
      particle.style.pointerEvents = 'none';
      particle.style.zIndex = '1';
      particle.style.opacity = '0.6';
      particle.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px currentColor`;

      particleContainer.appendChild(particle);

      setTimeout(() => particle.remove(), 2000);
    }
  };

  window.addEventListener('scroll', createParticles);
});

// Mouse tracking effect
document.addEventListener('mousemove', (e) => {
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;

  const elements = document.querySelectorAll('[data-mouse-track]');
  elements.forEach((el) => {
    const intensity = parseFloat(el.getAttribute('data-mouse-intensity') || '5');
    const moveX = (mouseX - 0.5) * intensity;
    const moveY = (mouseY - 0.5) * intensity;
    el.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
});
