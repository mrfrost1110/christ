import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Initialize all animations
export function initAnimations() {
  initCursor();
  initScrollAnimations();
  initMagneticButtons();
  initCounterAnimations();
  initParallax();
}

// Custom cursor follower
function initCursor() {
  const cursor = document.querySelector('.cursor-follower');
  if (!cursor || window.innerWidth < 768) return;

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth cursor follow
  gsap.ticker.add(() => {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
  });

  // Hover effect on interactive elements
  document.querySelectorAll('[data-hover]').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
}

// Split text animation
function initSplitText() {
  document.querySelectorAll('[data-split]').forEach(el => {
    const text = el.textContent;
    el.innerHTML = '';

    // Create words and characters
    text.split(' ').forEach((word, wordIndex) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'word';

      word.split('').forEach(char => {
        const charSpan = document.createElement('span');
        charSpan.className = 'char';
        charSpan.textContent = char;
        wordSpan.appendChild(charSpan);
      });

      el.appendChild(wordSpan);

      // Add space between words
      if (wordIndex < text.split(' ').length - 1) {
        const space = document.createElement('span');
        space.innerHTML = '&nbsp;';
        el.appendChild(space);
      }
    });

    // Animate characters
    gsap.fromTo(el.querySelectorAll('.char'),
      {
        y: '100%',
        opacity: 0
      },
      {
        y: '0%',
        opacity: 1,
        duration: 0.8,
        stagger: 0.03,
        ease: 'power3.out',
        delay: 0.5
      }
    );
  });
}

// Scroll-triggered animations
function initScrollAnimations() {
  // Fade in animations
  gsap.utils.toArray('.fade-in').forEach(el => {
    gsap.fromTo(el,
      {
        y: 30,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Fade in from left
  gsap.utils.toArray('.fade-in-left').forEach(el => {
    gsap.fromTo(el,
      {
        x: -50,
        opacity: 0
      },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Fade in from right
  gsap.utils.toArray('.fade-in-right').forEach(el => {
    gsap.fromTo(el,
      {
        x: 50,
        opacity: 0
      },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Scale in animations
  gsap.utils.toArray('.scale-in').forEach(el => {
    gsap.fromTo(el,
      {
        scale: 0.8,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Staggered children
  gsap.utils.toArray('.stagger-children').forEach(container => {
    const children = container.children;
    gsap.fromTo(children,
      {
        y: 20,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Skill cards stagger
  const skillCards = document.querySelectorAll('.skill-card');
  if (skillCards.length) {
    gsap.fromTo(skillCards,
      {
        y: 50,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  // Project cards stagger
  const projectCards = document.querySelectorAll('.project-card');
  if (projectCards.length) {
    gsap.fromTo(projectCards,
      {
        y: 50,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }
}

// Magnetic button effect
function initMagneticButtons() {
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(btn, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)'
      });
    });
  });
}

// Counter animation for stats
function initCounterAnimations() {
  document.querySelectorAll('[data-counter]').forEach(el => {
    const target = parseInt(el.dataset.counter);

    gsap.to(el, {
      innerHTML: target,
      duration: 2,
      ease: 'power2.out',
      snap: { innerHTML: 1 },
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      onUpdate: function() {
        el.innerHTML = Math.round(parseFloat(el.innerHTML)) + '+';
      }
    });
  });
}

// Parallax effects
function initParallax() {
  // Hero shape parallax
  const heroShape = document.querySelector('.hero-shape');
  if (heroShape) {
    gsap.to(heroShape, {
      y: 100,
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }

  // About decoration parallax
  const decoration = document.querySelector('.about-decoration');
  if (decoration) {
    gsap.to(decoration, {
      y: -50,
      rotation: 10,
      scrollTrigger: {
        trigger: '#about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });
  }
}

// Hero entrance animation
export function heroEntrance() {
  const tl = gsap.timeline();

  tl.fromTo('.hero-subtitle',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
  )
  .fromTo('.hero-description',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
    '-=0.5'
  )
  .fromTo('.hero-buttons',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
    '-=0.5'
  )
  .fromTo('.scroll-indicator',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
    '-=0.3'
  );

  return tl;
}

// Page load animation
export function pageLoadAnimation() {
  const tl = gsap.timeline();

  tl.fromTo('body',
    { opacity: 0 },
    { opacity: 1, duration: 0.5 }
  )
  .fromTo('#navbar',
    { y: -100 },
    { y: 0, duration: 1, ease: 'power3.out' },
    '-=0.3'
  );

  return tl;
}
