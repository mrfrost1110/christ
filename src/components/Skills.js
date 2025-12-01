const skills = [
  {
    icon: '💻',
    title: 'Full Stack Development',
    description: 'Building end-to-end web and mobile applications with modern frameworks, focusing on performance and scalability.',
    tags: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'Go', 'Ruby']
  },
  {
    icon: '⚛️',
    title: 'Frontend Frameworks',
    description: 'Creating responsive, interactive user interfaces with component-based architectures and state management.',
    tags: ['React.js', 'Vue.js', 'Next.js', 'Flutter', 'HTML5', 'CSS3']
  },
  {
    icon: '🎙️',
    title: 'AI Voice & Calling',
    description: 'Building AI-powered voice agents for inbound/outbound calling, real-time speech recognition, and voice synthesis.',
    tags: ['Voice AI', 'STT/TTS', 'Outbound Calling', 'Twilio', 'WebRTC', 'Real-time Audio']
  },
  {
    icon: '🤖',
    title: 'AI & LLM Integration',
    description: 'Integrating AI features, building prompts, and automating workflows with cutting-edge AI technologies.',
    tags: ['OpenAI API', 'OpenRouter', 'LangChain', 'LlamaIndex', 'Claude API', 'Prompt Engineering']
  },
  {
    icon: '⚡',
    title: 'AI Automation',
    description: 'Creating intelligent automation systems for business processes, e-commerce, and customer engagement.',
    tags: ['Shopee Automation', 'Workflow Automation', 'Bot Development', 'RPA', 'Scraping', 'API Integration']
  },
  {
    icon: '🧠',
    title: 'Machine Learning',
    description: 'Implementing ML models for data analysis, predictions, and intelligent automation in production systems.',
    tags: ['TensorFlow', 'PyTorch', 'scikit-learn', 'NLP', 'Computer Vision', 'Data Analysis']
  },
  {
    icon: '☁️',
    title: 'Cloud & Deployment',
    description: 'Deploying and managing applications in cloud environments with automated CI/CD pipelines and infrastructure.',
    tags: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Nginx']
  },
  {
    icon: '🗄️',
    title: 'Database & Backend',
    description: 'Designing efficient database schemas and building robust APIs for data-intensive applications.',
    tags: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Node.js', 'REST API', 'GraphQL']
  },
  {
    icon: '🤝',
    title: 'Communication & Collaboration',
    description: 'Experienced working with enterprise clients and cross-functional teams to deliver projects on time.',
    tags: ['Client Relations', 'Team Leadership', 'Agile', 'Scrum', 'Documentation']
  },
  {
    icon: '🌐',
    title: 'Languages',
    description: 'Fluent communication in multiple languages for effective collaboration with international teams.',
    tags: ['Indonesian (Native)', 'English (Professional)']
  }
];

export function Skills() {
  const skillCards = skills.map((skill, index) => `
    <div class="skill-card fade-in" style="--delay: ${index * 0.1}s">
      <div class="skill-icon">${skill.icon}</div>
      <h3 class="skill-title">${skill.title}</h3>
      <p class="skill-description">${skill.description}</p>
      <div class="skill-tags">
        ${skill.tags.map(tag => `<span class="skill-tag">${tag}</span>`).join('')}
      </div>
    </div>
  `).join('');

  return `
    <div class="container">
      <div class="skills-header">
        <span class="skills-label fade-in">What I Do</span>
        <h2 class="heading-lg fade-in">
          My <span class="text-gradient">Expertise</span>
        </h2>
      </div>
      <div class="skills-grid">
        ${skillCards}
      </div>
    </div>
  `;
}
