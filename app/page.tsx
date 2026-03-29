export default function Home() {
  const services = [
    {
      icon: '🌐',
      title: 'Web Development',
      description: 'Modern, responsive websites and web applications built with cutting-edge technologies.',
    },
    {
      icon: '📱',
      title: 'App Development',
      description: 'Cross-platform mobile and desktop applications with seamless user experiences.',
    },
    {
      icon: '🎨',
      title: 'Branding',
      description: 'Complete brand identity design including logos, color schemes, and visual guidelines.',
    },
  ]

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration and inventory management',
      image: '🛍️',
      link: '#',
      tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
    },
    {
      title: 'Mobile App',
      description: 'Cross-platform mobile application with real-time synchronization',
      image: '📱',
      link: '#',
      tags: ['React Native', 'Firebase', 'Redux'],
    },
    {
      title: 'Brand Identity',
      description: 'Complete branding package for tech startup including logo and design system',
      image: '🎨',
      link: '#',
      tags: ['Figma', 'Design', 'Branding'],
    },
    {
      title: 'SaaS Dashboard',
      description: 'Analytics dashboard with real-time data visualization and reporting',
      image: '📊',
      link: '#',
      tags: ['React', 'Chart.js', 'Node.js'],
    },
  ]

  const socials = [
    { name: 'GitHub', url: 'https://github.com/donelvisco' },
    { name: 'Twitter', url: 'https://twitter.com/donelvisco' },
    { name: 'LinkedIn', url: 'https://linkedin.com' },
    { name: 'Instagram', url: 'https://instagram.com/donelviscotwitter' },
  ]

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-slate-900/80 border-b border-purple-500/20 z-50 smooth-transition">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
          <div className="text-lg md:text-2xl font-bold animate-fade-in-down">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient-text">DevByElvis</span>
          </div>
          <div className="flex gap-4 md:gap-8 text-xs md:text-sm">
            <a href="#about" className="hover:text-purple-400 transition relative group">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#services" className="hover:text-purple-400 transition relative group">
              Services
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#projects" className="hover:text-purple-400 transition relative group">
              Projects
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#contact" className="hover:text-purple-400 transition relative group">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 md:pt-40 pb-16 md:pb-32 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20 pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="space-y-6 md:space-y-8 text-center">
            <div className="space-y-3 md:space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block animate-fade-in-up stagger-1">Creative Developer</span>
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient-text animate-fade-in-up stagger-2">&amp; Brand Designer</span>
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto px-2 animate-fade-in-up stagger-3">
                I'm Elvis Marshal, crafting exceptional digital experiences through web development, app creation, and strategic branding. Let's build something extraordinary together.
              </p>
            </div>
            <div className="flex gap-3 md:gap-4 pt-6 md:pt-8 justify-center flex-wrap">
              <a href="#projects" className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-semibold transition transform hover:scale-105 text-sm md:text-base hover-lift animate-fade-in-up stagger-4 shadow-lg hover:shadow-2xl">
                View My Work
              </a>
              <a href="#contact" className="px-6 md:px-8 py-3 md:py-4 border-2 border-purple-400 hover:bg-purple-400/10 rounded-lg font-semibold transition text-sm md:text-base hover-lift animate-fade-in-up stagger-5 hover:shadow-lg hover:shadow-purple-500/50">
                Let's Collaborate
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 px-4 md:px-6 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center animate-fade-in-up">About Me</h2>
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="space-y-4 md:space-y-6 text-slate-300 text-sm md:text-base animate-slide-in-left">
              <p className="leading-relaxed">
                I'm Elvis Marshal, a passionate developer and designer dedicated to creating digital solutions that make an impact. With expertise in web development, mobile applications, and brand design, I help businesses and individuals establish a strong digital presence.
              </p>
              <p className="leading-relaxed">
                My approach combines technical excellence with creative design thinking. I believe in building products that are not just functional, but beautiful and intuitive. Every project is an opportunity to create something meaningful.
              </p>
              <div className="pt-4">
                <h3 className="font-semibold mb-4 text-white">Core Competencies</h3>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Next.js', 'TypeScript', 'Node.js', 'Figma', 'UI/UX Design', 'Branding', 'Mobile Dev'].map((skill, idx) => (
                    <span key={skill} className="px-3 md:px-4 py-1 md:py-2 bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-full text-xs md:text-sm hover:border-purple-400 transition hover-lift" style={{ animationDelay: `${idx * 0.1}s` }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/20 rounded-2xl p-6 md:p-8 backdrop-blur-sm animate-slide-in-right hover-lift">
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse-glow">50+</div>
                  <p className="text-slate-400 text-sm md:text-base">Projects Completed</p>
                </div>
                <div className="text-center border-t border-purple-500/20 pt-6">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 to-blue-400 bg-clip-text text-transparent animate-pulse-glow">100%</div>
                  <p className="text-slate-400 text-sm md:text-base">Client Satisfaction</p>
                </div>
                <div className="text-center border-t border-purple-500/20 pt-6">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse-glow">5+</div>
                  <p className="text-slate-400 text-sm md:text-base">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 px-4 md:px-6 border-t border-purple-500/20 bg-gradient-to-b from-purple-900/10 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center animate-fade-in-up">Services</h2>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, idx) => (
              <div key={service.title} className="group p-6 md:p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/20 rounded-xl hover:border-purple-400/50 transition hover-lift animate-fade-in-up" style={{ animationDelay: `${idx * 0.15}s` }}>
                <div className="text-4xl md:text-5xl mb-4 group-hover:animate-float">{service.icon}</div>
                <h3 className="text-xl md:text-2xl font-semibold mb-3 group-hover:text-purple-400 transition">{service.title}</h3>
                <p className="text-slate-400 text-sm md:text-base">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 md:py-24 px-4 md:px-6 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center animate-fade-in-up">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, idx) => (
              <a
                key={project.title}
                href={project.link}
                className="group relative overflow-hidden rounded-xl border border-purple-500/20 hover:border-purple-400/50 transition hover-lift animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20 group-hover:from-purple-900/40 group-hover:to-pink-900/40 transition" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-t from-purple-900/50 to-transparent" />
                <div className="relative p-6 md:p-8 space-y-4">
                  <div className="text-5xl md:text-6xl group-hover:animate-float">{project.image}</div>
                  <h3 className="text-xl md:text-2xl font-semibold group-hover:text-purple-400 transition">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm md:text-base">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 md:px-3 py-1 bg-purple-900/50 border border-purple-500/30 rounded-full hover:border-purple-400 transition">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 px-4 md:px-6 border-t border-purple-500/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in-up">Ready to Create Something Amazing?</h2>
          <p className="text-base md:text-lg text-slate-300 mb-12 max-w-2xl mx-auto animate-fade-in-up stagger-1">
            Let's collaborate and bring your vision to life. Whether it's a website, app, or complete brand identity, I'm here to help.
          </p>
          <div className="flex justify-center gap-3 md:gap-6 flex-wrap">
            {socials.map((social, idx) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 md:px-8 py-2 md:py-3 bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg hover:border-purple-400 hover:from-purple-900/70 hover:to-pink-900/70 transition font-medium text-sm md:text-base hover-lift animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {social.name}
              </a>
            ))}
          </div>
          <div className="mt-12 pt-12 border-t border-purple-500/20 space-y-4 animate-fade-in-up stagger-2">
            <a href="mailto:donelvisco@donelvico.com" className="block text-lg md:text-2xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent hover:from-purple-300 hover:to-pink-300 transition break-all hover:animate-pulse-glow">
              donelvisco@donelvico.com
            </a>
            <a href="tel:+2348060060024" className="block text-base md:text-lg text-slate-300 hover:text-purple-400 transition hover:animate-pulse-glow">
              +234 806 006 0024
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 md:px-6 border-t border-purple-500/20 text-center text-slate-500 text-xs md:text-sm animate-fade-in-up">
        <div className="max-w-6xl mx-auto">
          <p>© 2026 DevByElvis. Crafted with creativity and code.</p>
        </div>
      </footer>
    </main>
  )
}
