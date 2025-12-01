const projects = [
  {
    category: 'Enterprise AI',
    title: 'HERA - Enterprise AI Agent Platform',
    description: 'Developed agentic AI from the ground up with AI voice capabilities, real-time speech recognition, and automated customer workflows.',
    tech: ['Node.js', 'Python', 'OpenAI', 'LangChain', 'WebSocket', 'Voice AI'],
    color: 'linear-gradient(135deg, #6366f1, #8b5cf6)'
  },
  {
    category: 'AI Voice',
    title: 'AI Outbound Calling System',
    description: 'Intelligent voice AI system for automated outbound calls with natural conversation, lead qualification, and CRM integration.',
    tech: ['Twilio', 'OpenAI', 'STT/TTS', 'Node.js', 'WebRTC', 'Redis'],
    color: 'linear-gradient(135deg, #8b5cf6, #a855f7)'
  },
  {
    category: 'Analytics Platform',
    title: 'HEMA - Customer Experience Analytics',
    description: 'AI-powered analytics platform for monitoring and improving customer interactions with voice and text analysis.',
    tech: ['React', 'Python', 'TensorFlow', 'PostgreSQL', 'AWS'],
    color: 'linear-gradient(135deg, #a855f7, #c084fc)'
  },
  {
    category: 'E-Commerce Automation',
    title: 'Shopee Automation Suite',
    description: 'Complete automation system for Shopee sellers including chat bot, order processing, inventory sync, and price monitoring.',
    tech: ['Node.js', 'Puppeteer', 'OpenAI API', 'MongoDB', 'Redis', 'Docker'],
    color: 'linear-gradient(135deg, #f97316, #ef4444)'
  },
  {
    category: 'AI Chatbot',
    title: 'AI-Powered Shopee Chat Assistant',
    description: 'Intelligent chatbot for e-commerce customer support with automated responses, product recommendations, and order tracking.',
    tech: ['Node.js', 'OpenAI API', 'MongoDB', 'Redis', 'Docker'],
    color: 'linear-gradient(135deg, #ef4444, #f43f5e)'
  },
  {
    category: 'Marketplace',
    title: 'Digital Property Rental Hub',
    description: 'Full-stack marketplace platform for property rentals with search, booking, and payment integration.',
    tech: ['Next.js', 'Node.js', 'MySQL', 'Stripe', 'AWS'],
    color: 'linear-gradient(135deg, #10b981, #06b6d4)'
  },
  {
    category: 'Marketplace',
    title: 'Creative Design Marketplace',
    description: 'Platform connecting designers with clients for creative services and digital asset trading.',
    tech: ['Vue.js', 'Node.js', 'PostgreSQL', 'Cloudinary', 'Stripe'],
    color: 'linear-gradient(135deg, #ec4899, #f43f5e)'
  },
  {
    category: 'Service Platform',
    title: 'AC Service Booking Platform',
    description: 'On-demand service booking platform with real-time scheduling and technician management.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Google Maps'],
    color: 'linear-gradient(135deg, #06b6d4, #3b82f6)'
  },
  {
    category: 'Finance App',
    title: 'Smart UMKM Financial Management',
    description: 'Financial management system for small businesses with invoicing, expense tracking, and reporting.',
    tech: ['Vue.js', 'Laravel', 'MySQL', 'Chart.js', 'PDF Export'],
    color: 'linear-gradient(135deg, #f59e0b, #f97316)'
  },
  {
    category: 'Mobile App',
    title: 'Real-time Mobile Messenger',
    description: 'Cross-platform messaging application with real-time chat, media sharing, and push notifications.',
    tech: ['React Native', 'Firebase', 'Socket.io', 'Redux', 'FCM'],
    color: 'linear-gradient(135deg, #3b82f6, #6366f1)'
  },
  {
    category: 'Social Platform',
    title: 'Social Network Mobile Platform',
    description: 'Feature-rich social networking app with posts, stories, and community engagement features.',
    tech: ['Flutter', 'Node.js', 'MongoDB', 'Redis', 'AWS S3'],
    color: 'linear-gradient(135deg, #a855f7, #ec4899)'
  },
  {
    category: 'Management System',
    title: 'Smart Warehouse Management System',
    description: 'Inventory and warehouse management with barcode scanning, stock tracking, and reporting.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    color: 'linear-gradient(135deg, #14b8a6, #10b981)'
  },
  {
    category: 'POS System',
    title: 'Digital Food Ordering System',
    description: 'Restaurant ordering system with menu management, order processing, and kitchen display.',
    tech: ['Vue.js', 'Node.js', 'MySQL', 'Socket.io', 'Thermal Print'],
    color: 'linear-gradient(135deg, #ef4444, #f97316)'
  },
  {
    category: 'Game',
    title: 'Interactive Aquarium Game Simulation',
    description: 'Educational game simulation featuring interactive aquarium ecosystem with fish behavior AI.',
    tech: ['Unity', 'C#', 'AI Behavior', '3D Graphics', 'Physics'],
    color: 'linear-gradient(135deg, #0ea5e9, #06b6d4)'
  }
];

export function Projects() {
  const projectCards = projects.map((project, index) => `
    <div class="project-card fade-in" style="--delay: ${index * 0.1}s">
      <div class="project-image" style="background: ${project.color}">
        <div class="project-overlay"></div>
        <div class="project-icon">${getProjectIcon(project.category)}</div>
      </div>
      <div class="project-content">
        <span class="project-category">${project.category}</span>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tech">
          ${project.tech.map(tech => `<span>${tech}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');

  return `
    <div class="container">
      <div class="projects-header">
        <span class="projects-label fade-in">Portfolio</span>
        <h2 class="heading-lg fade-in">
          Featured <span class="text-gradient">Projects</span>
        </h2>
        <p class="projects-subtitle fade-in">A collection of AI, automation, and full-stack projects I've built</p>
      </div>
      <div class="projects-grid">
        ${projectCards}
      </div>
    </div>
  `;
}

function getProjectIcon(category) {
  const icons = {
    'Enterprise AI': '🤖',
    'AI Voice': '🎙️',
    'Analytics Platform': '📊',
    'E-Commerce Automation': '⚡',
    'AI Chatbot': '💬',
    'Marketplace': '🏪',
    'Service Platform': '🔧',
    'Finance App': '💰',
    'Mobile App': '📱',
    'Social Platform': '👥',
    'Management System': '📦',
    'POS System': '🍽️',
    'Game': '🎮'
  };
  return icons[category] || '💻';
}
