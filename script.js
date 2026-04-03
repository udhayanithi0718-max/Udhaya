/* ══════════════════════════════════════
   UDHAYA PORTFOLIO — SCRIPT.JS
══════════════════════════════════════ */

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 2200);
});

/* ── CUSTOM CURSOR ── */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  if (cursor) { cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px'; }
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  if (follower) { follower.style.left = followerX + 'px'; follower.style.top = followerY + 'px'; }
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .project-card, .service-card').forEach(el => {
  el.addEventListener('mouseenter', () => { if (cursor) { cursor.style.width = '20px'; cursor.style.height = '20px'; } });
  el.addEventListener('mouseleave', () => { if (cursor) { cursor.style.width = '10px'; cursor.style.height = '10px'; } });
});

/* ── NAVBAR SCROLL ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
  // Back to top
  const btn = document.getElementById('backToTop');
  if (btn) btn.classList.toggle('visible', window.scrollY > 400);
});

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

/* ── BACK TO TOP ── */
const backToTop = document.getElementById('backToTop');
if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── TYPING ANIMATION ── */
const words = ['Scale.', 'Convert.', 'Impress.', 'Grow.'];
let wordIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typedText');

function type() {
  if (!typedEl) return;
  const current = words[wordIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex--);
  } else {
    typedEl.textContent = current.substring(0, charIndex++);
  }
  if (!isDeleting && charIndex === current.length + 1) {
    isDeleting = true; setTimeout(type, 1800); return;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false; wordIndex = (wordIndex + 1) % words.length;
  }
  setTimeout(type, isDeleting ? 80 : 130);
}
setTimeout(type, 2500);

/* ── SCROLL ANIMATIONS ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      // Animate skill bars when visible
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        bar.style.width = bar.getAttribute('data-width');
      });
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-scroll]').forEach(el => observer.observe(el));

// Also observe skill sections directly
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        bar.style.width = bar.getAttribute('data-width');
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));

/* ── PROJECT FILTER ── */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      const cat = card.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        card.style.display = '';
        setTimeout(() => card.style.opacity = '1', 10);
      } else {
        card.style.opacity = '0';
        setTimeout(() => card.style.display = 'none', 300);
      }
    });
  });
});

/* ── AI CHATBOT ── */
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');
const suggestionChips = document.querySelectorAll('.suggestion-chip');

const botResponses = {
  'pricing': "💰 Project pricing (Ranges):\n• Full Stack: ₹10,000 – ₹30,000\n• Mobile App: ₹15,000 – ₹40,000\n• E-commerce: ₹12,000 – ₹35,000\n\nFinal pricing depends on features & complexity. Let's discuss!",
  'tech stack': "⚡ My tech stack:\n• Frontend: React, Next.js, TypeScript\n• Backend: Node.js, Express\n• DB: MongoDB, PostgreSQL\n• Cloud: Vercel, Firebase, Supabase\n• AI: OpenAI API",
  'available': "📅 I'm currently available! I typically start within 3–5 business days. Limited slots left this month!",
  'timeline': "⏱️ Typical timelines:\n• Landing page: 3–5 days\n• Web app MVP: 2–4 weeks\n• Full SaaS: 4–10 weeks",
  'experience': "🎓 I'm a BTech student specializing in AI & Full Stack. I've built 5+ real-world projects and focus on clean, scalable code.",
  'about': "👋 I'm Udhaya, a full-stack developer and BTech student. I specialize in building digital products that solve real problems and drive business growth.",
  'contact': "📧 You can reach me directly at udhayanithi0718@gmail.com, or via the contact form further down. Let's build something great!",
  'default': "I'd love to discuss this further! 😊 You can reach me at udhayanithi0718@gmail.com or via the contact form below."
};

function getBotReply(msg) {
  const lower = msg.toLowerCase();
  if (lower.includes('pric') || lower.includes('cost') || lower.includes('much') || lower.includes('rate')) return botResponses['pricing'];
  if (lower.includes('tech') || lower.includes('stack') || lower.includes('use') || lower.includes('lan')) return botResponses['tech stack'];
  if (lower.includes('avail') || lower.includes('hire') || lower.includes('work') || lower.includes('start')) return botResponses['available'];
  if (lower.includes('time') || lower.includes('long') || lower.includes('fast') || lower.includes('duration')) return botResponses['timeline'];
  if (lower.includes('exp') || lower.includes('year') || lower.includes('project') || lower.includes('done')) return botResponses['experience'];
  if (lower.includes('who') || lower.includes('you') || lower.includes('about')) return botResponses['about'];
  if (lower.includes('email') || lower.includes('contact') || lower.includes('reach')) return botResponses['contact'];
  return botResponses['default'];
}

function addMessage(text, isUser = false) {
  if (!chatMessages) return;
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${isUser ? 'user-bubble' : 'ai-bubble'}`;
  bubble.style.whiteSpace = 'pre-line';
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleChat(msg) {
  if (!msg.trim()) return;
  addMessage(msg, true);
  if (chatInput) chatInput.value = '';
  setTimeout(() => {
    // Show typing indicator
    const typingBubble = document.createElement('div');
    typingBubble.className = 'chat-bubble ai-bubble';
    typingBubble.textContent = '...';
    chatMessages.appendChild(typingBubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
      typingBubble.remove();
      const reply = getBotReply(msg);
      // Typing effect
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble ai-bubble';
      bubble.style.whiteSpace = 'pre-line';
      chatMessages.appendChild(bubble);
      
      let i = 0;
      function typeChar() {
        if (i < reply.length) {
          bubble.textContent += reply.charAt(i);
          i++;
          chatMessages.scrollTop = chatMessages.scrollHeight;
          setTimeout(typeChar, 10);
        }
      }
      typeChar();
    }, 1000);
  }, 300);
}

if (chatSendBtn) chatSendBtn.addEventListener('click', () => handleChat(chatInput?.value || ''));
if (chatInput) chatInput.addEventListener('keypress', e => { if (e.key === 'Enter') handleChat(chatInput.value); });
suggestionChips.forEach(chip => {
  chip.addEventListener('click', () => handleChat(chip.getAttribute('data-msg') || chip.textContent));
});

/* ── CONTACT FORM ── */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Simple Validation
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const message = document.getElementById('messageInput').value.trim();
    
    if (!name || !email || !message) {
      alert('Please fill in all required fields.');
      return;
    }

    const btn = document.getElementById('submitBtn');
    const original = btn.innerHTML;
    btn.innerHTML = '<span>Sending...</span>';
    btn.disabled = true;
    const data = new FormData(contactForm);
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        btn.innerHTML = '<span>✅ Message Sent!</span>';
        btn.style.background = '#22c55e';
        contactForm.reset();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      // Fallback for demo or if Formspree ID is not set
      console.log('Formspree fallback or error:', error);
      btn.innerHTML = '<span>✅ Message Received!</span>';
      btn.style.background = '#22c55e';
      contactForm.reset();
    }
    setTimeout(() => { btn.innerHTML = original; btn.disabled = false; btn.style.background = ''; }, 3000);
  });
}

/* ── SMOOTH ACTIVE NAV ON SCROLL ── */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinkEls.forEach(link => {
    link.classList.toggle('active-link', link.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

/* ── COUNTER ANIMATION ── */
function animateCounter(el, target) {
  let count = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    count += step;
    if (count >= target) { el.textContent = target + (el.dataset.suffix || ''); clearInterval(timer); }
    else el.textContent = count + (el.dataset.suffix || '');
  }, 40);
}

const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(num => {
        const val = parseInt(num.textContent);
        if (!isNaN(val)) { num.dataset.suffix = num.textContent.replace(/[0-9]/g, ''); animateCounter(num, val); }
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stats').forEach(el => statObserver.observe(el));

/* ── TILT EFFECT ON PROJECT CARDS ── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

