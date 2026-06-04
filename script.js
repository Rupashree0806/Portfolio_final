// Preloader
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('preloader').classList.add('hide'), 600);
});

// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  scrollTopBtn.classList.toggle('show', window.scrollY > 400);
});

// Hamburger
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const bars = hamburger.querySelectorAll('span');
  const isOpen = mobileMenu.classList.contains('open');
  bars[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
  bars[1].style.opacity = isOpen ? '0' : '1';
  bars[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
});
document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
}));

// Active nav on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
});

// Typed effect
const roles = ['AI & ML Engineer', 'Full Stack Developer', 'Problem Solver', 'MERN Stack Developer'];
let ri = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed');
function type() {
  const word = roles[ri];
  typedEl.textContent = deleting ? word.substring(0, ci--) : word.substring(0, ci++);
  if (!deleting && ci === word.length + 1) { deleting = true; setTimeout(type, 1500); return; }
  if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  setTimeout(type, deleting ? 60 : 100);
}
type();

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('revealed'); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.proj-card, .skill-block, .ach-card, .cert-card, .edu-card, .platform-card, .exp-card, .clink').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = `opacity 0.55s ease ${i * 0.06}s, transform 0.55s ease ${i * 0.06}s`;
  revealObserver.observe(el);
});
document.addEventListener('animationend', () => {}, true);
const style = document.createElement('style');
style.textContent = '.revealed { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);

// Scroll to top
const scrollTopBtn = document.createElement('button');
scrollTopBtn.className = 'scroll-top';
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
document.body.appendChild(scrollTopBtn);

// Contact form
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
  btn.style.background = '#10b981';
  setTimeout(() => {
    btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
    btn.style.background = '';
    e.target.reset();
  }, 3500);
});

// Project modal data
const projects = {
  shopaholic: {
    icon: '<i class="fas fa-shopping-bag"></i>', num: '01',
    title: "Shopaholic's Heaven", year: '2024',
    desc: "A fully responsive fashion e-commerce platform engineered with HTML, CSS, and JavaScript — built to deliver a premium, conversion-focused online shopping experience.",
    highlights: [
      'Mobile-first responsive design optimised for all screen sizes and devices',
      'Dynamic product catalog with category-based filtering and smooth navigation',
      'Interactive shopping cart with real-time add/remove and quantity controls',
      'Customer engagement UI patterns: featured products, promotions, and banners',
      'Inventory management layouts and data-driven marketing strategy sections'
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI/UX']
  },
  aitutor: {
    icon: '<i class="fas fa-robot"></i>', num: '02',
    title: 'AI Tutor – Socratic Learning Platform', year: '2025',
    desc: "An AI-powered tutoring system built on the Socratic method — designed to guide students toward answers through intelligent questioning rather than directly providing solutions.",
    highlights: [
      'NLP-driven interactive dialogue engine that scaffolds student understanding step-by-step',
      'Adaptive questioning engine that adjusts difficulty based on real-time student responses',
      'Personalised STEM learning pathways tailored to individual learning pace',
      'Promotes critical thinking, deep reasoning, and independent problem-solving skills',
      'Designed to improve long-term retention and measurable learning outcomes'
    ],
    tags: ['Python', 'NLP', 'AI/ML', 'Socratic Method', 'STEM Education']
  },
  chatbot: {
    icon: '<i class="fas fa-comments-dollar"></i>', num: '03',
    title: 'Advanced Personal Finance Chatbot', year: '2025',
    desc: "An intelligent AI-powered chatbot that empowers users to make smarter financial decisions through natural conversation — covering budgeting, expenses, and savings goals.",
    highlights: [
      'NLP-driven conversational logic to accurately understand natural language financial queries',
      'Smart budgeting assistant that provides personalised financial planning advice',
      'Expense tracking system with category breakdowns and spending insights',
      'Savings goal planning with milestone tracking and motivational prompts',
      'Intuitive UX with guided decision flows to improve financial literacy and engagement'
    ],
    tags: ['Python', 'NLP', 'Chatbot AI', 'Finance', 'Conversational UI']
  }
};

const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('click', () => {
    const p = projects[card.dataset.project];
    document.getElementById('modalIcon').innerHTML = p.icon;
    document.getElementById('modalNum').textContent = `Project ${p.num}`;
    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalYear').textContent = p.year;
    document.getElementById('modalDesc').textContent = p.desc;
    document.getElementById('modalHighlights').innerHTML = p.highlights.map(h => `<li>${h}</li>`).join('');
    document.getElementById('modalTags').innerHTML = p.tags.map(t => `<span>${t}</span>`).join('');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function closeModal() { modal.classList.remove('active'); document.body.style.overflow = ''; }
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
