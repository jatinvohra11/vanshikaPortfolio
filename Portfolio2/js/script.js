/* =============================================
   VANSHIKA BABRAL — PORTFOLIO JS v2
   ============================================= */

// ===== CUSTOM CURSOR =====
const cursorDot = document.querySelector('.cursor-dot');
let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});


// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const savedTheme = localStorage.getItem('vb-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('vb-theme', next);
  // Refresh particles colour
  initParticles();
});


// ===== NAV SCROLL =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});


// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
  document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => {
  hamburger.classList.remove('open');
  mobileNav.classList.remove('open');
  document.body.style.overflow = '';
}));


// ===== HERO LINE ANIM =====
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .line').forEach((line, i) => {
    line.style.animation = `heroSlide 0.9s cubic-bezier(0.4,0,0.2,1) ${i * 0.18}s both`;
  });
  const s = document.createElement('style');
  s.textContent = `@keyframes heroSlide{from{transform:translateY(100%);opacity:0}to{transform:translateY(0);opacity:1}}`;
  document.head.appendChild(s);
});


// ===== TYPING EFFECT =====
const phrases = [
  'build full-stack web apps.',
  'love clean UI design.',
  'write performance-first code.',
  'craft real-time experiences.',
  'architect scalable backends.',
  'turn ideas into products.',
];
let phraseIdx = 0, charIdx = 0, deleting = false;
const typingEl = document.getElementById('typingText');

function typeLoop() {
  const current = phrases[phraseIdx];
  if (!deleting) {
    typingEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
    setTimeout(typeLoop, 55);
  } else {
    typingEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 28);
  }
}
setTimeout(typeLoop, 1200);


// ===== PARTICLE CANVAS =====
const canvas = document.getElementById('particlesCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function initParticles() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  particles = Array.from({ length: 50 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.4,
    dx: (Math.random() - 0.5) * 0.4,
    dy: (Math.random() - 0.5) * 0.4,
    o: Math.random() * 0.5 + 0.1,
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const colour = isDark ? '201,149,106' : '176,120,70';
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${colour},${p.o})`;
    ctx.fill();
    p.x += p.dx; p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  requestAnimationFrame(drawParticles);
}

window.addEventListener('resize', initParticles);
initParticles();
drawParticles();


// ===== SCROLL REVEAL =====
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
    const idx = siblings.indexOf(entry.target);
    setTimeout(() => entry.target.classList.add('visible'), idx * 70);
    revealObs.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));


// ===== ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const secObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.style.color = '');
      const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (a) a.style.color = 'var(--accent)';
    }
  });
}, { threshold: 0.35 });
sections.forEach(s => secObs.observe(s));


// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' }); }
  });
});


// ===== STATS COUNT-UP =====
function countUp(el, target, dec = 0, suf = '') {
  const dur = 1800, start = performance.now();
  (function upd(now) {
    const p = Math.min((now - start) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = (e * target).toFixed(dec) + suf;
    if (p < 1) requestAnimationFrame(upd);
  })(start);
}
const statsEl = document.querySelector('.about-stats');
if (statsEl) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      statsEl.querySelectorAll('.stat-num').forEach(el => {
        const t = el.textContent.trim();
        if (t.includes('%')) countUp(el, parseFloat(t), 1, '%');
        else if (t.includes('+')) countUp(el, parseFloat(t), 0, '+');
        else countUp(el, parseFloat(t), 2);
      });
    }
  }, { threshold: 0.5 }).observe(statsEl);
}


// ===== PROJECT CARD TILT =====
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(800px) rotateX(${-y * 1.5}deg) rotateY(${x * 1.5}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


// ===== CERTIFICATE FILTER =====
const filters = document.querySelectorAll('.cert-filter');
filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.cert-card').forEach(c => {
      const show = f === 'all' || c.dataset.cat === f;
      c.style.display = show ? '' : 'none';
      // re-trigger animation
      if (show) { c.classList.remove('visible'); setTimeout(() => c.classList.add('visible'), 50); }
    });
  });
});


// ===== AI CHATBOT =====
const launcher = document.getElementById('chatLauncher');
const chatWindow = document.getElementById('chatWindow');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatChips = document.getElementById('chatChips');

launcher.addEventListener('click', () => {
  launcher.classList.toggle('open');
  chatWindow.classList.toggle('open');
});

// Knowledge base
const kb = {
  skills: `Vanshika's tech stack:\n🐍 Languages: Python, JavaScript, Java, PHP\n⚛️ Frameworks: React, Django, Flask, Node.js, Tailwind CSS, Bootstrap\n🗄️ Databases: MySQL, MongoDB, PostgreSQL\n🔧 Tools: Git, GitHub, VS Code`,
  projects: `Vanshika's projects:\n\n1️⃣ Matrix – Store Management System (Django + React, JWT auth, RBAC, REST API)\n2️⃣ EduBoard – Virtual Whiteboard (MERN stack, real-time collaboration)\n3️⃣ Hansini – NGO Website (Flask + React, women empowerment)`,
  certificates: `Vanshika has 12 certificates:\n📜 NPTEL: Cloud Computing\n🎓 Cipher Schools: DSA in Java, Git & GitHub\n🌐 Coursera: Computer Communications (Specialization), Digital Systems, Hardware & OS, TCP/IP, Bits & Bytes of Networking, Packet Switching, P2P Protocols, Network Fundamentals, Communication Skills\n\nSee the Certificates section on this page!`,
  internship: `Yes! Vanshika is actively looking for internship opportunities in Full-Stack Development, Web Development, or related fields. You can reach her at:\n📧 vanshikababral@gmail.com\n💼 linkedin.com/in/vanshika-babral`,
  education: `Vanshika is pursuing B.Tech in Computer Science & Engineering at Lovely Professional University (LPU) with a CGPA of 7.29. She scored 92.6% in Class XII from Army Public School, Pathankot.`,
  contact: `You can reach Vanshika at:\n📧 Email: vanshikababral@gmail.com\n📱 Phone: +91 96465 21479\n💼 LinkedIn: linkedin.com/in/vanshika-babral\n💻 GitHub: github.com/Vanshikababral`,
  experience: `Vanshika has worked as an Online Exam Proctor at LPU (Dec 2025–Present), ensuring academic integrity using proctoring software. She's also an Event Manager at E-Cell LPU and an active member of Hansini Women-Led NGO.`,
};

function getBotReply(msg) {
  const m = msg.toLowerCase();
  if (m.match(/skill|tech|stack|language|framework|tool|know|database/)) return kb.skills;
  if (m.match(/project|work|built|made|mern|react|django|matrix|eduboard|hansini/)) return kb.projects;
  if (m.match(/certif|course|nptel|coursera|cipher|achieve/)) return kb.certificates;
  if (m.match(/intern|job|hire|available|opportun|work with/)) return kb.internship;
  if (m.match(/educat|cgpa|grade|lpu|university|college|school/)) return kb.education;
  if (m.match(/contact|reach|email|phone|linkedin|github|connect/)) return kb.contact;
  if (m.match(/experience|work|job|proctor|ecell|ngo|hansini/)) return kb.experience;
  if (m.match(/hi|hello|hey|hola|namaste/)) return `Hi there! 👋 I'm Vanshika's AI assistant. I can tell you about her skills, projects, certifications, or how to get in touch. What would you like to know?`;
  if (m.match(/who|about|tell me|vanshika/)) return `Vanshika Babral is a Full-Stack Developer and CSE student at LPU. She builds scalable web apps using React, Django, Flask & more. She's also passionate about women empowerment and entrepreneurship. Ask me anything specific!`;
  return `That's a great question! I'm best at answering about Vanshika's skills, projects, certifications, education, and contact info. Try asking something like "What are her skills?" or "Tell me about her projects!"`;
}

function addMsg(text, type) {
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  div.appendChild(bubble);
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  if (type === 'bot') {
    // Typing indicator
    div.classList.add('typing');
    bubble.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
    setTimeout(() => {
      div.classList.remove('typing');
      bubble.innerHTML = '';
      // Render with line breaks
      text.split('\n').forEach(line => {
        const p = document.createElement('span');
        p.style.display = 'block';
        p.textContent = line;
        bubble.appendChild(p);
      });
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 900 + Math.random() * 400);
  } else {
    bubble.textContent = text;
  }
}

function sendMessage(msg) {
  if (!msg.trim()) return;
  chatChips.style.display = 'none';
  addMsg(msg, 'user');
  chatInput.value = '';
  const reply = getBotReply(msg);
  setTimeout(() => addMsg(reply, 'bot'), 300);
}

chatSend.addEventListener('click', () => sendMessage(chatInput.value));
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(chatInput.value); });
chatChips.querySelectorAll('.chat-chip').forEach(chip => {
  chip.addEventListener('click', () => sendMessage(chip.textContent));
});


// ===== CERTIFICATE MODAL WITH PDF.js =====
// Wait for PDF.js to load
function waitForPDFLib(callback) {
  if (typeof pdfjsLib !== 'undefined') {
    callback();
  } else {
    setTimeout(() => waitForPDFLib(callback), 100);
  }
}

waitForPDFLib(() => {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  const certModal = document.getElementById('certModal');
  const certModalOverlay = document.getElementById('certModalOverlay');
  const certModalClose = document.getElementById('certModalClose');
  const certPdfCanvas = document.getElementById('certPdfCanvas');
  const certPageNum = document.getElementById('certPageNum');
  const certPrevPage = document.getElementById('certPrevPage');
  const certNextPage = document.getElementById('certNextPage');
  const certModalTitle = document.getElementById('certModalTitle');

  let pdfDoc = null;
  let pageNum = 1;
  let pageRendering = false;
  let pageNumPending = null;

  function renderPage(num) {
    if (!pdfDoc) return;
    pageRendering = true;

    pdfDoc.getPage(num).then(page => {
      const viewport = page.getViewport({ scale: 2 });
      certPdfCanvas.width = viewport.width;
      certPdfCanvas.height = viewport.height;

      const ctx = certPdfCanvas.getContext('2d');
      if (!ctx) {
        console.error('Canvas context not available');
        return;
      }

      const renderContext = {
        canvasContext: ctx,
        viewport: viewport
      };

      page.render(renderContext).promise.then(() => {
        pageRendering = false;
        if (pageNumPending !== null) {
          renderPage(pageNumPending);
          pageNumPending = null;
        }
      }).catch(err => console.error('Error rendering page:', err));
    }).catch(err => console.error('Error getting page:', err));

    certPageNum.textContent = `Page ${num} of ${pdfDoc.numPages}`;
    certPrevPage.disabled = num <= 1;
    certNextPage.disabled = num >= pdfDoc.numPages;
  }

  function queuePageRender(num) {
    if (!pdfDoc || num < 1 || num > pdfDoc.numPages) return;
    if (pageRendering) {
      pageNumPending = num;
    } else {
      pageNum = num;
      renderPage(num);
    }
  }

  certPrevPage.addEventListener('click', () => queuePageRender(pageNum - 1));
  certNextPage.addEventListener('click', () => queuePageRender(pageNum + 1));

  function openCertModal(pdfUrl, title) {
    if (!pdfUrl) {
      console.error('No PDF URL provided');
      return;
    }

    certModalTitle.textContent = title || 'Certificate';
    pageNum = 1;
    pdfDoc = null;

    console.log('Loading PDF from:', pdfUrl);

    pdfjsLib.getDocument(pdfUrl).promise
      .then(doc => {
        pdfDoc = doc;
        console.log('PDF loaded, pages:', doc.numPages);
        renderPage(pageNum);
      })
      .catch(err => {
        console.error('Error loading PDF:', err);
        alert('Error loading certificate. Please check if the PDF file exists.');
      });

    certModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCertModal() {
    certModal.classList.remove('open');
    document.body.style.overflow = '';
    pdfDoc = null;
  }

  certModalClose.addEventListener('click', closeCertModal);
  certModalOverlay.addEventListener('click', closeCertModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && certModal.classList.contains('open')) closeCertModal();
  });

  // Certificate card click handlers
  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', e => {
      const link = card.querySelector('.cert-btn');
      if (link && link.href) {
        e.preventDefault();
        const title = card.querySelector('h3').textContent;
        openCertModal(link.href, title);
      }
    });
  });
});
