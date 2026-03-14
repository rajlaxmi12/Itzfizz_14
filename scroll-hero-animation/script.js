gsap.registerPlugin(ScrollTrigger);

/* ===== progress bar ===== */
gsap.to(".progress-bar", {
  width: "100%",
  ease: "none",
  scrollTrigger: {
    trigger: document.documentElement,
    start: "top top",
    end: "bottom bottom",
    scrub: true
  }
});

/* ===== base floating loop for the car ===== */
gsap.to(".hero-car", {
  y: "+=14",
  rotate: 0.8,
  duration: 3.2,
  ease: "sine.inOut",
  repeat: -1,
  yoyo: true
});

/* subtle glow motion loop */
gsap.to(".hero-glow", {
  xPercent: 2,
  yPercent: 3,
  scale: 1.04,
  duration: 4,
  ease: "sine.inOut",
  repeat: -1,
  yoyo: true
});

/* particles drift */
gsap.utils.toArray(".particle").forEach((particle, i) => {
  gsap.to(particle, {
    y: i % 2 === 0 ? -22 : 22,
    x: i % 2 === 0 ? 10 : -10,
    opacity: 0.12 + (i % 3) * 0.05,
    duration: 2.8 + i * 0.18,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });
});

/* ===== intro timeline ===== */
const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

introTl
  .from(".hero-bg", {
    scale: 1.16,
    opacity: 0.7,
    duration: 1.6
  })
  .from(".hero-overlay", {
    opacity: 0,
    duration: 1.2
  }, 0)
  .from(".hero-glow", {
    opacity: 0,
    scale: 0.9,
    duration: 1.4
  }, 0.15)
  .from(".hero-car", {
    opacity: 0,
    y: 80,
    scale: 0.88,
    duration: 1.5
  }, 0.15)
  .to(".headline span", {
    opacity: 1,
    y: 0,
    stagger: 0.035,
    duration: 0.9,
    ease: "power3.out"
  }, 0.35)
  .to(".hero-subtitle", {
    opacity: 1,
    y: 0,
    duration: 0.9
  }, 0.8)
  .to(".stat-card", {
    opacity: 1,
    y: 0,
    stagger: 0.12,
    duration: 0.8,
    ease: "power3.out"
  }, 1.05);

/* ===== cinematic scroll timeline ===== */
const heroScrollTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});

/* tunnel motion / forward depth */
heroScrollTl
  .to(".hero-bg", {
    scale: 1.22,
    yPercent: -4,
    backgroundPosition: "50% 58%",
    ease: "none"
  }, 0)
  .to(".hero-overlay", {
    opacity: 0.78,
    ease: "none"
  }, 0)
  .to(".hero-glow", {
    yPercent: -10,
    xPercent: 4,
    scale: 1.1,
    opacity: 1,
    ease: "none"
  }, 0)
  .to(".hero-particles", {
    yPercent: -12,
    ease: "none"
  }, 0)
  .to(".hero-car", {
    yPercent: -5,
    scale: 1.03,
    rotate: -1.2,
    ease: "none"
  }, 0)
  .to(".hero-content", {
    yPercent: -10,
    ease: "none"
  }, 0)
  .to(".headline", {
    opacity: 0.72,
    yPercent: -10,
    ease: "none"
  }, 0)
  .to(".hero-subtitle", {
    opacity: 0.55,
    yPercent: -14,
    ease: "none"
  }, 0)
  .to(".stats", {
    yPercent: -18,
    ease: "none"
  }, 0);

/* stat cards subtle independent parallax */
gsap.utils.toArray(".stat-card").forEach((card, i) => {
  gsap.to(card, {
    y: -20 - i * 5,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });
});

/* optional count-up once visible */
gsap.utils.toArray(".stat-card h3").forEach((el) => {
  const raw = el.textContent.trim();

  if (/^\d+$/.test(raw)) {
    const endValue = parseInt(raw, 10);
    const obj = { val: 0 };

    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: endValue,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.round(obj.val);
          }
        });
      }
    });
  } else if (/^\d+%$/.test(raw)) {
    const endValue = parseInt(raw, 10);
    const obj = { val: 0 };

    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: endValue,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}%`;
          }
        });
      }
    });
  }
});