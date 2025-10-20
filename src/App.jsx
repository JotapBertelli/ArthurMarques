import React, { useState, useEffect } from 'react';
import { Building2, Mail, Phone, Linkedin, Github, ChevronDown, Menu, X, ExternalLink, Award, Briefcase, Calendar, Download, Star, Sparkles, Layers, Ruler, TrendingUp } from 'lucide-react';
import './index.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [scrolled, setScrolled] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const projects = [
    {
      id: 1,
      title: "Edifício Comercial Zentro",
      category: "Comercial",
      description: "Fachada em vidro temperado com brises metálicos para controle solar.",
      detailedDescription: "Projeto executivo completo de fachada para edifício corporativo de alto padrão. Inclui detalhamento de esquadrias, sistemas de fixação, impermeabilização e acabamentos.",
      area: "2.400m²",
      year: "2024",
      client: "Construtora Premium",
      duration: "6 meses",
      status: "Concluído",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      tags: ["Vidro", "Sustentável", "Corporativo"],
      highlights: ["Certificação LEED", "Redução de 30% no consumo energético", "Sistema de automação"]
    },
    {
      id: 2,
      title: "Residencial Vista Verde",
      category: "Residencial",
      description: "Fachada com revestimento cerâmico de alta performance e elementos em concreto aparente.",
      detailedDescription: "Desenvolvimento de fachada sustentável com materiais de baixo impacto ambiental. Projeto inclui jardins verticais e sistema de captação de água pluvial.",
      area: "1.800m²",
      year: "2024",
      client: "Incorporadora Habitat",
      duration: "4 meses",
      status: "Em execução",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      tags: ["Sustentável", "Cerâmica", "Jardim Vertical"],
      highlights: ["Certificação AQUA", "Materiais locais", "Eficiência hídrica"]
    },
    {
      id: 3,
      title: "Centro Empresarial Tech Hub",
      category: "Corporativo",
      description: "Fachada ventilada em ACM com sistema de iluminação LED integrado.",
      detailedDescription: "Fachada ventilada de alta performance com sistema de iluminação arquitetural LED RGB programável. Estrutura modular permite fácil manutenção.",
      area: "3.200m²",
      year: "2024",
      client: "Tech Corp Brasil",
      duration: "8 meses",
      status: "Concluído",
      image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80",
      tags: ["ACM", "Iluminação", "Modular"],
      highlights: ["Sistema inteligente", "Fachada interativa", "Baixa manutenção"]
    },
    {
      id: 4,
      title: "Complexo Residencial Horizonte",
      category: "Residencial",
      description: "Fachada mista com alvenaria estrutural, painéis de madeira e grandes esquadrias.",
      detailedDescription: "Projeto de fachada bioclimática com estratégias passivas de conforto térmico. Utilização de brises em madeira certificada e vidros low-e.",
      area: "4.500m²",
      year: "2023",
      client: "MRV Engenharia",
      duration: "10 meses",
      status: "Concluído",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      tags: ["Bioclimático", "Madeira", "Alumínio"],
      highlights: ["Conforto térmico natural", "Materiais renováveis", "Economia de energia"]
    },
    {
      id: 5,
      title: "Torre Empresarial Infinity",
      category: "Corporativo",
      description: "Fachada curva em vidro duplo com película solar. Projeto estrutural complexo.",
      detailedDescription: "Desafio arquitetônico de fachada curva com raio variável. Projeto inclui cálculo estrutural de fixações especiais e análise de dilatação térmica.",
      area: "5.200m²",
      year: "2023",
      client: "Odebrecht Realizações",
      duration: "12 meses",
      status: "Concluído",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80",
      tags: ["Vidro Duplo", "Curva", "Alta Complexidade"],
      highlights: ["Geometria complexa", "Sistema spider glass", "Prêmio de arquitetura"]
    },
    {
      id: 6,
      title: "Shopping Boulevard",
      category: "Comercial",
      description: "Fachada em GRC com elementos decorativos em relevo. Sistema de iluminação cênica.",
      detailedDescription: "Fachada comercial de alto impacto visual com painéis de GRC personalizados. Projeto inclui modelagem 3D para fabricação e sistema de ancoragem.",
      area: "3.800m²",
      year: "2023",
      client: "Multiplan",
      duration: "9 meses",
      status: "Em execução",
      image: "https://images.unsplash.com/photo-1567958451986-2de427a4a0be?w=800&q=80",
      tags: ["GRC", "Decorativa", "Iluminação Cênica"],
      highlights: ["Design exclusivo", "Fabricação sob medida", "Impacto visual"]
    }
  ];

  const testimonials = [
    {
      name: "Carlos Mendes",
      position: "Diretor Técnico",
      company: "Construtora Premium",
      text: "Trabalho excepcional! O projeto de fachada superou nossas expectativas. O nível de detalhamento foi impressionante.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80"
    },
    {
      name: "Ana Paula Silva",
      position: "Gerente de Projetos",
      company: "Incorporadora Habitat",
      text: "Profissional competente e criativo. Entregou um projeto sustentável que agregou muito valor ao empreendimento.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
    },
    {
      name: "Roberto Almeida",
      position: "Coordenador de Obras",
      company: "Tech Corp Brasil",
      text: "A atenção aos detalhes e o domínio técnico fizeram toda a diferença na execução. Projeto muito bem elaborado.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80"
    }
  ];

  const stats = [
    { number: "15+", label: "Projetos Realizados", icon: Briefcase },
    { number: "8.000m²", label: "Área Projetada", icon: Ruler },
    { number: "100%", label: "Satisfação", icon: Star },
    { number: "6", label: "Empresas Parceiras", icon: TrendingUp }
  ];

  const skills = [
    { name: "AutoCAD", level: 95 },
    { name: "Revit/BIM", level: 90 },
    { name: "SketchUp", level: 88 },
    { name: "Lumion", level: 85 },
    { name: "V-Ray", level: 80 },
    { name: "Photoshop", level: 75 }
  ];

  const services = [
    {
      icon: Layers,
      title: "Projeto de Fachadas",
      description: "Desenvolvimento completo de projetos de fachadas para edificações comerciais, residenciais e corporativas."
    },
    {
      icon: Ruler,
      title: "Detalhamento Técnico",
      description: "Elaboração de pranchas executivas com todos os detalhes construtivos, especificações e memoriais."
    },
    {
      icon: Building2,
      title: "Modelagem BIM",
      description: "Desenvolvimento de modelos BIM 3D compatibilizados com projetos complementares e quantitativos precisos."
    },
    {
      icon: Sparkles,
      title: "Renderização Fotorrealística",
      description: "Criação de imagens e vídeos 3D hiper-realistas para apresentação e aprovação de projetos."
    },
    {
      icon: Award,
      title: "Consultoria Técnica",
      description: "Assessoria em especificação de materiais, sistemas construtivos e normas técnicas aplicáveis."
    },
    {
      icon: TrendingUp,
      title: "Análise de Desempenho",
      description: "Estudos de desempenho térmico, acústico e luminoso conforme NBR 15575 e certificações."
    }
  ];

  const categories = ['Todos', 'Comercial', 'Residencial', 'Corporativo'];

  const filteredProjects = activeFilter === 'Todos'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="app">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-content">
            <div className="logo">
              <div className="logo-icon-wrapper">
                <Building2 className="logo-icon" />
                <div className="logo-glow"></div>
              </div>
              <div className="logo-text">
                <span className="logo-name">Arthur Marques</span>
                <p className="logo-subtitle">Engenheiro Civil</p>
              </div>
            </div>

            <div className="nav-links desktop-menu">
              <a href="#home">Início</a>
              <a href="#projects">Projetos</a>
              <a href="#services">Serviços</a>
              <a href="#about">Sobre</a>
              <a href="#contact" className="btn-contact">Contato</a>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {menuOpen && (
            <div className="mobile-menu">
              <a href="#home" onClick={() => setMenuOpen(false)}>Início</a>
              <a href="#projects" onClick={() => setMenuOpen(false)}>Projetos</a>
              <a href="#services" onClick={() => setMenuOpen(false)}>Serviços</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>Sobre</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contato</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="badge">
                <Sparkles className="badge-icon" />
                <span>Disponível para Projetos</span>
              </div>

              <h1 className="hero-title">
                <span className="title-line-1">Projetos de</span>
                <br />
                <span className="title-gradient">Fachadas que</span>
                <br />
                <span className="title-gradient">Transformam</span>
              </h1>

              <p className="hero-description">
                Especialista em projetos de fachadas de alta performance, combinando design inovador,
                sustentabilidade e viabilidade técnica para criar edificações que impressionam.
              </p>

              <div className="hero-buttons">

                <a href="#contact" className="btn btn-secondary">
                  <Download className="btn-icon" />
                  Download CV
                </a>
              </div>

              <div className="social-links">
                <a href="#"><Linkedin /></a>
                <a href="#"><Mail /></a>
              </div>
            </div>

            <div className="hero-image">
              <div className="image-wrapper">
                <div className="image-glow"></div>
                <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80" alt="Projeto Destaque" />
              </div>
              <div className="image-decoration"></div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <ChevronDown />
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <stat.icon className="stat-icon" />
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Portfólio</div>
            <h2 className="section-title">
              <span>Projetos</span> <span className="gradient-text">Realizados</span>
            </h2>
            <p className="section-description">
              Seleção de projetos que demonstram expertise técnica e visão criativa
            </p>
          </div>

          <div className="filter-buttons">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="project-card" onClick={() => setSelectedProject(project)}>
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay"></div>
                  <div className="project-category">{project.category}</div>
                  <div className="project-status">
                    <span className={project.status === 'Concluído' ? 'status-completed' : 'status-progress'}>
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>

                  <div className="project-meta">
                    <span><Ruler className="meta-icon" />{project.area}</span>
                    <span><Calendar className="meta-icon" />{project.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge purple">Serviços</div>
            <h2 className="section-title">
              <span>O Que</span> <span className="gradient-text purple">Ofereço</span>
            </h2>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">
                  <service.icon />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <div className="section-badge cyan">Sobre Mim</div>
              <h2 className="section-title">
                <span>Engenheiro</span> <span className="gradient-text cyan">Apaixonado</span>
              </h2>
              <div className="about-text">
                <p>
                  Estudante de Engenharia Civil com especialização em projetos de fachadas.
                  Minha paixão é transformar conceitos arquitetônicos em soluções técnicas viáveis,
                  sempre buscando a excelência no detalhamento e na execução.
                </p>
                <p>
                  Com experiência em projetos para empresas renomadas do setor, desenvolvo fachadas
                  que aliam estética, funcionalidade e sustentabilidade.
                </p>
                <p>
                  Meu compromisso é entregar projetos que superem expectativas, com atenção aos
                  mínimos detalhes e sempre respeitando prazos e orçamentos estabelecidos.
                </p>
              </div>

              <div className="skills-list">
                {skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-progress" style={{width: `${skill.level}%`}}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="testimonials">
              <div className="testimonial-card">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="star-icon" />
                  ))}
                </div>
                <p className="testimonial-text">{testimonials[currentTestimonial].text}</p>
                <div className="testimonial-author">
                  <img src={testimonials[currentTestimonial].image} alt={testimonials[currentTestimonial].name} />
                  <div>
                    <div className="author-name">{testimonials[currentTestimonial].name}</div>
                    <div className="author-position">{testimonials[currentTestimonial].position}</div>
                    <div className="author-company">{testimonials[currentTestimonial].company}</div>
                  </div>
                </div>
              </div>

              <div className="testimonial-dots">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${currentTestimonial === index ? 'active' : ''}`}
                    onClick={() => setCurrentTestimonial(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-content">
            <h2 className="contact-title">Vamos Trabalhar Juntos?</h2>
            <p className="contact-description">
              Entre em contato para discutir seu próximo projeto de fachada
            </p>

            <div className="contact-grid">
              <a href="mailto:contato@email.com" className="contact-card">
                <Mail className="contact-icon" />
                <span className="contact-label">Email</span>
                <span className="contact-info">contato@email.com</span>
              </a>
              <a href="tel:+5500000000000" className="contact-card">
                <Phone className="contact-icon" />
                <span className="contact-label">Telefone</span>
                <span className="contact-info">(00) 00000-0000</span>
              </a>
              <a href="#" className="contact-card">
                <Linkedin className="contact-icon" />
                <span className="contact-label">LinkedIn</span>
                <span className="contact-info">linkedin.com/in/seu-perfil</span>
              </a>
            </div>

            <p className="copyright">© 2025 Arthur Marques Carrilho. Todos os direitos reservados. Desenvolvido por João Pedro Bertelli</p>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-image">
              <img src={selectedProject.image} alt={selectedProject.title} />
              <button onClick={() => setSelectedProject(null)} className="modal-close">
                <X />
              </button>
            </div>
            <div className="modal-body">
              <div className="modal-category">{selectedProject.category}</div>
              <h3 className="modal-title">{selectedProject.title}</h3>
              <p className="modal-description">{selectedProject.detailedDescription}</p>

              <div className="modal-info-grid">
                <div className="modal-info-card">
                  <span className="info-label">Área Total</span>
                  <p className="info-value">{selectedProject.area}</p>
                </div>
                <div className="modal-info-card">
                  <span className="info-label">Ano</span>
                  <p className="info-value">{selectedProject.year}</p>
                </div>
                <div className="modal-info-card">
                  <span className="info-label">Cliente</span>
                  <p className="info-value">{selectedProject.client}</p>
                </div>
                <div className="modal-info-card">
                  <span className="info-label">Duração</span>
                  <p className="info-value">{selectedProject.duration}</p>
                </div>
              </div>

              <div className="modal-highlights">
                <h4>Destaques do Projeto</h4>
                <ul>
                  {selectedProject.highlights.map((highlight, i) => (
                    <li key={i}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;