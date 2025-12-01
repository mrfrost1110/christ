export function About() {
  return `
    <div class="container">
      <div class="about-grid">
        <div class="about-image-wrapper fade-in-left">
          <div class="about-image">
            <img src="/profile.jpg" alt="Christian Budiono" />
          </div>
          <div class="about-decoration floating"></div>
        </div>
        <div class="about-content">
          <span class="about-label fade-in">About Me</span>
          <h2 class="heading-lg fade-in">
            Full Stack Developer & <span class="text-gradient">AI Engineer</span>
          </h2>
          <p class="about-text fade-in">
            I'm a full-stack developer based in Jakarta, Indonesia with expertise in building
            modern web applications and integrating AI solutions. I specialize in creating
            clear, simple interfaces paired with robust back-end systems.
          </p>
          <p class="about-text fade-in">
            Currently at HERA, I develop agentic AI systems from the ground up, integrating
            AI features to enhance customer experiences and automate workflows. I've worked
            with enterprise clients and cross-functional teams to deliver scalable solutions.
          </p>
          <div class="about-experience fade-in">
            <div class="experience-item">
              <span class="experience-year">2024 - Present</span>
              <span class="experience-role">Full Stack Developer</span>
              <span class="experience-company">HERA</span>
            </div>
            <div class="experience-item">
              <span class="experience-year">2023 - 2024</span>
              <span class="experience-role">Full Stack Developer</span>
              <span class="experience-company">Frontier</span>
            </div>
            <div class="experience-item">
              <span class="experience-year">2021 - 2022</span>
              <span class="experience-role">Full Stack Developer</span>
              <span class="experience-company">ERA Kita</span>
            </div>
          </div>
          <div class="about-stats">
            <div class="stat-item fade-in">
              <div class="stat-number" data-counter="3">0</div>
              <div class="stat-label">Years Experience</div>
            </div>
            <div class="stat-item fade-in">
              <div class="stat-number" data-counter="12">0</div>
              <div class="stat-label">Projects Completed</div>
            </div>
            <div class="stat-item fade-in">
              <div class="stat-number" data-counter="3">0</div>
              <div class="stat-label">Companies</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
