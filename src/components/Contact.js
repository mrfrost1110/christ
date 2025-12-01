export function Contact() {
  return `
    <div class="container">
      <div class="contact-wrapper">
        <div class="contact-content">
          <span class="contact-label fade-in">Get In Touch</span>
          <h2 class="heading-lg fade-in">
            Let's work <span class="text-gradient">together</span>
          </h2>
          <p class="contact-text fade-in">
            Have a project in mind? I'd love to hear about it.
            Let's discuss how we can bring your ideas to life.
          </p>
          <div class="contact-links">
            <a href="mailto:christian.budiono11@gmail.com" class="contact-link fade-in-left" data-hover>
              <div class="contact-link-icon">✉️</div>
              <div class="contact-link-text">
                <span class="contact-link-label">Email</span>
                <span class="contact-link-value">christian.budiono11@gmail.com</span>
              </div>
            </a>
            <a href="tel:+6285155014889" class="contact-link fade-in-left" data-hover>
              <div class="contact-link-icon">📱</div>
              <div class="contact-link-text">
                <span class="contact-link-label">Phone</span>
                <span class="contact-link-value">+62 851-5501-4889</span>
              </div>
            </a>
            <a href="https://christ-ai.tech" target="_blank" class="contact-link fade-in-left" data-hover>
              <div class="contact-link-icon">🌐</div>
              <div class="contact-link-text">
                <span class="contact-link-label">Website</span>
                <span class="contact-link-value">christ-ai.tech</span>
              </div>
            </a>
            <a href="#" class="contact-link fade-in-left" data-hover>
              <div class="contact-link-icon">📍</div>
              <div class="contact-link-text">
                <span class="contact-link-label">Location</span>
                <span class="contact-link-value">Menteng, Jakarta Pusat, Indonesia</span>
              </div>
            </a>
            <a href="https://github.com/mrfrost1110" target="_blank" class="contact-link fade-in-left" data-hover>
              <div class="contact-link-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
              <div class="contact-link-text">
                <span class="contact-link-label">GitHub</span>
                <span class="contact-link-value">github.com/mrfrost1110</span>
              </div>
            </a>
            <a href="https://id.linkedin.com/in/christian-budiono-963ba2166" target="_blank" class="contact-link fade-in-left" data-hover>
              <div class="contact-link-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <div class="contact-link-text">
                <span class="contact-link-label">LinkedIn</span>
                <span class="contact-link-value">LinkedIn Profile</span>
              </div>
            </a>
          </div>
        </div>
        <form class="contact-form fade-in-right" id="contact-form">
          <div class="form-group">
            <label class="form-label" for="name">Your Name</label>
            <input type="text" id="name" class="form-input" placeholder="John Doe" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="email">Your Email</label>
            <input type="email" id="email" class="form-input" placeholder="john@example.com" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="message">Your Message</label>
            <textarea id="message" class="form-textarea" placeholder="Tell me about your project..." required></textarea>
          </div>
          <button type="submit" class="btn btn-primary form-submit magnetic-btn" data-hover>
            Send Message
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>
          </button>
        </form>
      </div>
    </div>
  `;
}

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your message! I will get back to you soon.');
      form.reset();
    });
  }
}
