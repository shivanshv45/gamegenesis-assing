"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const SERVICES = [
  {
    tag: 'Say It. We Build It.',
    title: 'Game Development',
    body: 'Need something built? We\'re in. GameGenesis delivers end-to-end game development services—full builds, specific systems, features, mechanics, or fixes. Mobile, PC, multiplayer, optimization—whatever your game needs, we build it clean and make sure it actually works before it ships.',
    img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=1400',
  },
  {
    tag: 'Level Up Your Visuals',
    title: 'Game Art',
    body: 'Good art isn\'t enough, it has to work inside a game. We create characters, environments, assets, VFX, and UI that look right, perform right, and feel like they belong. From concept art to production ready assets.',
    img: 'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&q=80&w=1400',
  },
  {
    tag: 'Rigged to Perform',
    title: 'Game Animation',
    body: 'From idle to full combat—every frame is a decision. We build animations that feel responsive, grounded, and made for real gameplay, not just demo reels. Bad animation breaks good games.',
    img: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&q=80&w=1400',
  },
];

const GENRES = ['Action', 'Adventure', 'Role-Playing', 'Casual', 'Puzzle', 'Simulation', 'Survival', 'Strategy', 'Sports', 'Arcade', 'Casino', 'Educational', 'Sandbox', 'Battle Royal'];

const PROJECTS = [
  { name: 'Battle Arena X', desc: 'A fast-paced multiplayer action game built for smooth performance and competitive gameplay.', tags: ['Game Dev', 'Game Art', 'UI/UX'], img: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&q=80&w=1200' },
  { name: 'Mystic Quest', desc: 'A story-driven RPG with rich environments, stylized visuals, and scalable quest systems.', tags: ['Game Dev', 'Game Art', 'UI/UX'], img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1200' },
  { name: 'Racing Rivals', desc: 'A high-speed racing game focused on responsive controls, leaderboard competition, and replay value.', tags: ['Game Dev', 'Game Art', 'UI/UX'], img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1200' },
  { name: 'Zombie Survival VR', desc: 'An intense VR experience built with realistic interactions, immersive environments, and survival systems.', tags: ['Game Dev', 'Game Art', 'UI/UX'], img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200' },
  { name: 'Fantasy World Builder', desc: 'A sandbox-style game featuring deep world creation, modular systems, and large-scale performance optimization.', tags: ['Game Dev', 'Game Art', 'UI/UX'], img: 'https://images.unsplash.com/photo-1540829016269-e05670f88adb?auto=format&fit=crop&q=80&w=1200' },
];

const ABOUT_TEXT = "GameGenesis is an independent game development studio crafting meaningful gameplay experiences through strategy, design, and technology. We work best with indie developers who actually give a damn about what they're building.";

const DEVLOG_ITEMS = [
  'Boss fight or side quest, if it\'s your game, we\'re your Player 2.',
  'We hate lag, so we keep things smooth and on time.',
  'AI is our XP boost, not a shortcut for real work.',
  'Skip the endless briefs, let\'s get into build mode.',
  'We started from zero too, so we respect every budget.',
];

const MARQUEE_ITEMS = ['Game Concept Art', '3D Game Assets', 'Environment Art', 'Character Concept', 'Visual Game Design', 'Game Visuals', 'Storyboarding', 'UI/UX for Games'];

export default function Home() {
  const cursorRef = useRef(null);
  const videoRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredMenuIndex, setHoveredMenuIndex] = useState(null);

  const menuImages = [
    'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=60&w=1000', // Games Builds: Action/Gameplay
    'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&q=60&w=1000', // Studio Lore: Creative Desk
    'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=60&w=1000', // Dev Services: Code/Programming
    'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=60&w=1000'  // Start Co-Op: Controllers
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Lenis
    const lenis = new Lenis({ duration: 1.4, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // Cap video at 50s
    const vid = videoRef.current;
    if (vid) {
      const onTime = () => { if (vid.currentTime >= 50) vid.currentTime = 0; };
      vid.addEventListener('timeupdate', onTime);
    }

    // Custom Cursor
    const cursor = cursorRef.current;
    const moveCursor = (e) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.5, ease: 'power3.out' });
    };
    window.addEventListener('mousemove', moveCursor);

    const interactives = document.querySelectorAll('a, button, .genre-cell, .nav-link, .menu-btn, .ptag, .footer-btn, .char');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('active'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });

    // Hero entrance
    const heroTl = gsap.timeline({ delay: 0.3 });
    heroTl
      .to('.hero-title .line .char', { y: 0, duration: 1, stagger: 0.03, ease: 'power4.out' })
      .to('.hero-sub span', { y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .to('.hero-cta', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .to('.hero-scroll', { opacity: 1, duration: 0.6 }, '-=0.4');

    // Hero parallax
    gsap.to('.hero-bg-wrap img, .hero-bg-wrap video', {
      yPercent: 25, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    // About text reveal (trionn style)
    const words = document.querySelectorAll('.reveal-text .word');
    if (words.length > 0) {
      ScrollTrigger.create({
        trigger: '.about',
        start: 'top 70%',
        end: 'bottom 30%',
        onUpdate: (self) => {
          const progress = self.progress;
          words.forEach((word, i) => {
            const wordProgress = i / words.length;
            if (wordProgress < progress) {
              word.classList.add('active');
            } else {
              word.classList.remove('active');
            }
          });
        }
      });
    }

    // Fade-ups
    gsap.utils.toArray('.fade-up').forEach(el => {
      gsap.fromTo(el, { y: 50, opacity: 0 }, {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        y: 0, opacity: 1, duration: 0.9, ease: 'power3.out'
      });
    });

    // Horizontal scroll
    const track = document.querySelector('.hscroll-track');
    const panels = gsap.utils.toArray('.hscroll-panel');
    if (track && panels.length > 0) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.hscroll-wrapper',
          start: 'top top',
          end: '+=4000', // Scroll for 4000px total
          scrub: 1.5, // Increased lag for buttery smooth scroll
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });

      // Horizontal slide takes up 75% of the total scroll
      tl.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: 'none',
        duration: 3
      });

      // Pause at the end takes up 25% of the total scroll
      tl.to({}, { duration: 1 });
    }

    // Project image reveals
    gsap.utils.toArray('.img-reveal').forEach(mask => {
      gsap.to(mask, {
        scaleX: 0,
        ease: 'power4.inOut',
        duration: 1.2,
        scrollTrigger: { trigger: mask, start: 'top 75%' }
      });
    });

    // Stats counter
    gsap.utils.toArray('.stat-num').forEach(el => {
      const target = parseInt(el.getAttribute('data-val'));
      gsap.fromTo(el, { textContent: 0 }, {
        textContent: target,
        duration: 2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        scrollTrigger: { trigger: el, start: 'top 85%' },
        onUpdate: function () {
          el.textContent = Math.ceil(parseFloat(el.textContent)) + '+';
        }
      });
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  const aboutWords = ABOUT_TEXT.split(' ');

  return (
    <>
      <div className="cursor" ref={cursorRef}></div>

      <nav className="nav">
        <div className="nav-logo">GameGenesis</div>
        <div className="nav-right">
          <div className="menu-btn" onClick={() => setIsMenuOpen(true)}>
            Menu
            <div className="menu-lines"><span></span><span></span></div>
          </div>
        </div>
      </nav>

      {/* Full Screen Menu */}
      <div className={`full-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="menu-backdrop">
          {menuImages.map((src, i) => (
            <img
              key={i}
              src={src}
              className={`menu-hover-img ${hoveredMenuIndex === i ? 'visible' : ''}`}
              alt=""
            />
          ))}
        </div>
        <div className="menu-close" onClick={() => setIsMenuOpen(false)}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </div>
        <div className="menu-content">
          <div className="menu-grid">
            <a href="#portfolio" className="menu-square"
              onMouseEnter={() => setHoveredMenuIndex(0)} onMouseLeave={() => setHoveredMenuIndex(null)} onClick={() => setIsMenuOpen(false)}>
              <span className="sq-no">01</span>
              <span className="sq-text">Games<br />Builds</span>
              <div className="sq-bg"></div>
            </a>
            <a href="#about" className="menu-square"
              onMouseEnter={() => setHoveredMenuIndex(1)} onMouseLeave={() => setHoveredMenuIndex(null)} onClick={() => setIsMenuOpen(false)}>
              <span className="sq-no">02</span>
              <span className="sq-text">Studio<br />Lore</span>
              <div className="sq-bg"></div>
            </a>
            <a href="#services" className="menu-square"
              onMouseEnter={() => setHoveredMenuIndex(2)} onMouseLeave={() => setHoveredMenuIndex(null)} onClick={() => setIsMenuOpen(false)}>
              <span className="sq-no">03</span>
              <span className="sq-text">Dev<br />Services</span>
              <div className="sq-bg"></div>
            </a>
            <a href="#contact" className="menu-square"
              onMouseEnter={() => setHoveredMenuIndex(3)} onMouseLeave={() => setHoveredMenuIndex(null)} onClick={() => setIsMenuOpen(false)}>
              <span className="sq-no">04</span>
              <span className="sq-text">Start<br />Co-Op</span>
              <div className="sq-bg"></div>
            </a>
          </div>
        </div>
      </div>

      <main>

        {/* Hero */}
        <section className="hero">
          <div className="hero-bg-wrap">
            <video
              ref={videoRef}
              src="/videobg.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              disablePictureInPicture
              disableRemotePlayback
            />
          </div>
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <div className="hero-left">
              <h1 className="hero-title">
                <div className="line">
                  <span className="word">
                    {'Build'.split('').map((char, i) => <span key={i} className="char">{char}</span>)}
                  </span>
                </div>
                <div className="line">
                  <span className="word">
                    {'Better'.split('').map((char, i) => <span key={i} className="char">{char}</span>)}
                  </span>
                </div>
                <div className="line">
                  <span className="word">
                    {'Games.'.split('').map((char, i) => <span key={i} className="char">{char}</span>)}
                  </span>
                </div>
              </h1>
              <p className="hero-sub"><span>Custom Game Development Studio for Gen-Z</span></p>
            </div>
            <div className="hero-right">
              <a href="#portfolio" className="hero-cta">
                Start a Project
                <span className="arrow">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7v10" /></svg>
                </span>
              </a>
            </div>
          </div>

        </section>

        {/* About - scroll-reveal text */}
        <section className="about">
          <div className="about-label">About</div>
          <div className="about-text">
            <p className="reveal-text">
              {aboutWords.map((word, i) => (
                <span className="word" key={i}>{word}&nbsp;</span>
              ))}
            </p>
          </div>
        </section>

        {/* Marquee */}
        <section className="marquee-wrap">
          <div className="marquee-track">
            <div className="marquee-inner">
              {MARQUEE_ITEMS.map((item, i) => (
                <span key={`a-${i}`}>
                  <span className="marquee-item">{item}</span>
                  <span className="marquee-sep">+</span>
                </span>
              ))}
            </div>
            <div className="marquee-inner">
              {MARQUEE_ITEMS.map((item, i) => (
                <span key={`b-${i}`}>
                  <span className="marquee-item">{item}</span>
                  <span className="marquee-sep">+</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Dev Log */}
        <section className="devlog">
          <div className="devlog-container">
            <div className="devlog-left fade-up">
              <h2>Dev Log:<br />Built by Developers,<br />Not Talkers.</h2>
              <div className="devlog-body">
                <p>GameGenesis didn&apos;t start in a fancy office. It started with Parth Prajapati on a secondhand laptop building games, breaking things, and figuring it out the hard way.</p>
                <p>We build games clean, playable, and ready to ship. If you&apos;re tired of messy freelancers, missed deadlines, and half finished work, you&apos;ll feel right at home.</p>
              </div>
            </div>
            <div className="devlog-right fade-up">
              <ul className="devlog-list">
                {DEVLOG_ITEMS.map((item, i) => (
                  <li key={i}>
                    <span className="list-marker">0{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Stats */}
        <div className="stats-strip">
          <div className="stat fade-up">
            <div className="stat-num" data-val="18">0+</div>
            <div className="stat-label">Squad Members</div>
          </div>
          <div className="stat fade-up">
            <div className="stat-num" data-val="5">0+</div>
            <div className="stat-label">Years Played</div>
          </div>
          <div className="stat fade-up">
            <div className="stat-num" data-val="110">0+</div>
            <div className="stat-label">Projects Delivered</div>
          </div>
          <div className="stat fade-up">
            <div className="stat-num" data-val="90">0+</div>
            <div className="stat-label">Clients & Partners</div>
          </div>
        </div>

        {/* Horizontal Services */}
        <section className="hscroll-wrapper">
          <div className="hscroll-sticky">
            <div className="hscroll-track">
              <div className="hscroll-panel intro-panel">
                <div className="intro-massive">Services</div>
                <p className="intro-tagline">Done Waiting on the Wrong Team? Let&apos;s Fix That.</p>
              </div>
              {SERVICES.map((s, i) => (
                <div className="hscroll-panel" key={i}>
                  <div className="panel-left">
                    <div className="panel-tag">{s.tag}</div>
                    <h3 className="panel-heading">{s.title}</h3>
                    <p className="panel-body">{s.body}</p>
                  </div>
                  <div className="panel-visual">
                    <img src={s.img} alt={s.title} />
                  </div>
                </div>
              ))}

              <div className="hscroll-panel outro-panel">
                <div className="outro-bg">
                  <img src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=2000" alt="" />
                </div>
                <div className="outro-overlay"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Genres */}
        <section className="genres" style={{ marginTop: '-180vh', position: 'relative', zIndex: 10 }}>
          <div className="genres-header fade-up">
            <h2>Built for Every Kind of Game</h2>
            <p>These are the exact game types we build, optimize, and push to production. Pick your genre.</p>
          </div>
          <div className="genre-grid fade-up">
            {GENRES.map(g => (
              <div className="genre-cell" key={g}><span>{g}</span></div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="projects" id="portfolio">
          <div className="projects-header fade-up">
            <h2>Project Breakdowns</h2>
          </div>
          {PROJECTS.map((p, i) => (
            <div className="project-card fade-up" key={i}>
              <div className="project-card-info">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map(t => <span className="ptag" key={t}>{t}</span>)}
                </div>
              </div>
              <div className="project-card-img">
                <div className="img-reveal"></div>
                <img src={p.img} alt={p.name} />
              </div>
            </div>
          ))}
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-top">
            <h2 className="footer-title">Unwind<br />Studios</h2>
            <div className="footer-cta-col">
              <p>Ready to build something bold?</p>
              <a href="mailto:contact@unwindstudios.com" className="footer-btn">
                Start a Project
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7v10" /></svg>
              </a>
            </div>
          </div>
          <div className="footer-bottom">

            <div className="footer-links">
              <a href="#">LinkedIn</a>

              <a href="#">Twitter</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
