/* ============================================
   Reveree — Header & Footer Partials
   ============================================ */

function getReveereHeader() {
return `
<header class="site-header">
  <div class="container nav-bar">
    <a href="index.html" class="logo">
      <span class="logo-mark">${REVEREE_ICONS["location-pin"]}</span>
      Reveree
    </a>

    <nav class="nav-links">
      <div class="nav-item">
        <button class="nav-link">Explore Services
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="dropdown">
          <a href="service.html?cat=personal-training">${reveereIcon("dumbbell","sm")}<span class="dropdown-text">Remote Personal Training<small>Train from anywhere</small></span></a>
          <a href="service.html?cat=creative-writing">${reveereIcon("pen","sm")}<span class="dropdown-text">Creative Writing<small>Learn creative writing</small></span></a>
          <a href="service.html?cat=language-tutors">${reveereIcon("chat","sm")}<span class="dropdown-text">Language Tutors<small>Hindi, Japanese & more</small></span></a>
          <a href="service.html?cat=coding-development">${reveereIcon("code","sm")}<span class="dropdown-text">Coding & Development<small>Build, deploy, learn & ship</small></span></a>
          <a href="service.html?cat=design-branding">${reveereIcon("palette","sm")}<span class="dropdown-text">Design & Branding<small>Logos, UI, visual identity</small></span></a>
          <a href="service.html?cat=photography-video">${reveereIcon("camera","sm")}<span class="dropdown-text">Photography & Video<small>Shoot, edit, produce</small></span></a>
          <div class="dropdown-divider"></div>
          <a href="services.html">View all categories →</a>
        </div>
      </div>

      <div class="nav-item">
        <button class="nav-link">Become a Creator
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="dropdown">
          <a href="signup.html?role=creator">Create your profile<small>Set up your services & rates</small></a>
          <a href="how-it-works.html#creators">How payouts work<small>Get paid securely</small></a>
          <a href="creators.html">Browse top creators<small>See what others offer</small></a>
          <a href="how-it-works.html">Creator success guide<small>Tips to win more clients</small></a>
        </div>
      </div>

      <div class="nav-item">
        <button class="nav-link">How It Works
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="dropdown">
          <a href="how-it-works.html#clients">For clients<small>Post a request & hire</small></a>
          <a href="how-it-works.html#creators">For creators<small>Offer your services</small></a>
          <a href="how-it-works.html#trust">Trust & safety<small>Payments and disputes</small></a>
          <a href="how-it-works.html#faq">FAQs<small>Common questions</small></a>
        </div>
      </div>

      <div class="nav-item">
        <button class="nav-link">Log In
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="dropdown">
          <a href="login.html?role=client">Log in as a client<small>Hire freelancers</small></a>
          <a href="login.html?role=creator">Log in as a creator<small>Manage your services</small></a>
          <div class="dropdown-divider"></div>
          <a href="signup.html">Create an account<small>New to Reveree?</small></a>
        </div>
      </div>
    </nav>

    <div class="nav-cta">
      <a href="post-request.html" class="btn btn-primary">Post a Request</a>
      <button class="mobile-toggle" aria-label="Open menu">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
    </div>
  </div>

  <div class="container">
    <nav class="mobile-menu">
      <div class="nav-item">
        <button class="nav-link">Explore Services
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="dropdown">
          <a href="service.html?cat=personal-training">${reveereIcon("dumbbell","sm")}<span class="dropdown-text">Remote Personal Training</span></a>
          <a href="service.html?cat=creative-writing">${reveereIcon("pen","sm")}<span class="dropdown-text">Creative Writing</span></a>
          <a href="service.html?cat=language-tutors">${reveereIcon("chat","sm")}<span class="dropdown-text">Language Tutors</span></a>
          <a href="service.html?cat=coding-development">${reveereIcon("code","sm")}<span class="dropdown-text">Coding & Development</span></a>
          <a href="service.html?cat=design-branding">${reveereIcon("palette","sm")}<span class="dropdown-text">Design & Branding</span></a>
          <a href="service.html?cat=photography-video">${reveereIcon("camera","sm")}<span class="dropdown-text">Photography & Video</span></a>
          <a href="services.html">View all categories →</a>
        </div>
      </div>
      <div class="nav-item">
        <button class="nav-link">Become a Creator
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="dropdown">
          <a href="signup.html?role=creator">Create your profile</a>
          <a href="how-it-works.html#creators">How payouts work</a>
          <a href="creators.html">Browse top creators</a>
        </div>
      </div>
      <div class="nav-item">
        <button class="nav-link">How It Works
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="dropdown">
          <a href="how-it-works.html#clients">For clients</a>
          <a href="how-it-works.html#creators">For creators</a>
          <a href="how-it-works.html#trust">Trust & safety</a>
          <a href="how-it-works.html#faq">FAQs</a>
        </div>
      </div>
      <div class="nav-item">
        <button class="nav-link">Log In
          <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="dropdown">
          <a href="login.html?role=client">Log in as a client</a>
          <a href="login.html?role=creator">Log in as a creator</a>
          <a href="signup.html">Create an account</a>
        </div>
      </div>
      <a href="post-request.html" class="btn btn-primary btn-block">Post a Request</a>
    </nav>
  </div>
</header>
`;
}

function getReveereFooter() {
return `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <a href="index.html" class="footer-logo">${REVEREE_ICONS["location-pin"]} Reveree</a>
        <p>The freelance marketplace connecting clients with skilled creators worldwide — for virtual sessions, in-person work, and everything in between.</p>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a href="service.html?cat=personal-training">Personal Training</a></li>
          <li><a href="service.html?cat=creative-writing">Creative Writing</a></li>
          <li><a href="service.html?cat=language-tutors">Language Tutors</a></li>
          <li><a href="service.html?cat=coding-development">Coding & Development</a></li>
          <li><a href="service.html?cat=design-branding">Design & Branding</a></li>
          <li><a href="service.html?cat=photography-video">Photography & Video</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="how-it-works.html">How It Works</a></li>
          <li><a href="creators.html">Browse Creators</a></li>
          <li><a href="signup.html?role=creator">Become a Creator</a></li>
          <li><a href="post-request.html">Post a Request</a></li>
          <li><a href="how-it-works.html#trust">Trust & Safety</a></li>
          <li><a href="how-it-works.html#faq">FAQs</a></li>
        </ul>
      </div>
      <div>
        <h4>Newsletter</h4>
        <p>Get the latest creator spotlights and platform updates, straight to your inbox.</p>
        <form class="newsletter-form" id="newsletter-form">
          <input type="email" placeholder="Enter your email" required />
          <button type="submit" class="btn btn-primary btn-sm">Subscribe</button>
        </form>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Reveree LLC. All rights reserved.</span>
      <span>Designed for freelancers & clients everywhere</span>
    </div>
  </div>
</footer>
`;
}

function injectPartials() {
  const headerSlot = document.getElementById("site-header");
  const footerSlot = document.getElementById("site-footer");
  if (headerSlot) headerSlot.innerHTML = getReveereHeader();
  if (footerSlot) footerSlot.innerHTML = getReveereFooter();

  // Newsletter handler
  const form = document.getElementById("newsletter-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.reset();
      if (window.reveereToast) window.reveereToast("Subscribed! Welcome to the Reveree newsletter.");
    });
  }

  // Highlight active nav link based on current page
  highlightActiveNav();
}

function highlightActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(a => {
    const href = a.getAttribute("href").split("?")[0].split("#")[0];
    if (href === path) {
      a.style.color = "var(--teal-dark)";
    }
  });
}

document.addEventListener("DOMContentLoaded", injectPartials);
