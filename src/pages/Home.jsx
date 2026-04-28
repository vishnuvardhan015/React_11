import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import heroVisual from '../assets/hero-visual.svg'
import portfolioVisual from '../assets/portfolio-visual.svg'
import teamVisual from '../assets/team-visual.svg'
import srhLogo from '../assets/srh_logo.png'
import cskLogo from '../assets/csk_logo.png'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
}

const services = [
  {
    number: '01',
    title: 'Web Development',
    description: 'Modern, scalable web applications built with React, Node.js, and cutting-edge frameworks.',
    icon: '🌐',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80'
  },
  {
    number: '02',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications that drive user engagement.',
    icon: '📱',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80'
  },
  {
    number: '03',
    title: 'AI Solutions',
    description: 'Smart automation systems and AI-powered features to enhance your platform.',
    icon: '🤖',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=600&q=80'
  },
  {
    number: '04',
    title: 'Digital Marketing',
    description: 'Strategic marketing campaigns that drive growth and brand awareness.',
    icon: '📊',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80'
  },
]

const portfolio = [
  {
    title: 'FinTech Platform',
    category: 'Web Development',
    description: 'Enterprise-grade financial platform serving 100K+ users with real-time transactions.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Node.js', 'PostgreSQL']
  },
  {
    title: 'Health & Wellness App',
    category: 'Mobile Apps',
    description: 'iOS & Android app connecting users with wellness coaches and health resources.',
    image: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=800&q=80',
    tags: ['Flutter', 'Firebase', 'ML']
  },
  {
    title: 'AI Content Generator',
    category: 'AI Solutions',
    description: 'Intelligent content generation platform powered by advanced language models.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
    tags: ['Python', 'GPT', 'React']
  },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    company: 'TechStartup Inc',
    role: 'CEO',
    feedback: 'Stackly transformed our vision into reality. Their team\'s expertise and dedication were instrumental in launching our platform 3 months ahead of schedule.',
    rating: 5
  },
  {
    name: 'James Mitchell',
    company: 'Enterprise Corp',
    role: 'CTO',
    feedback: 'Outstanding quality and professionalism. They delivered exactly what we needed while maintaining clear communication throughout the project.',
    rating: 5
  },
  {
    name: 'Priya Sharma',
    company: 'Growth Ventures',
    role: 'Product Lead',
    feedback: 'Working with Stackly was a game-changer. Their insights on product strategy helped us achieve a 40% increase in user engagement.',
    rating: 5
  },
]

const pricing = [
  {
    name: 'Starter',
    price: '5000',
    description: 'Perfect for small projects and MVPs',
    features: [
      'Up to 40 hours of development',
      'Basic design & UX',
      '1 month of support',
      '2 revisions included',
      'Source code delivery'
    ],
    cta: 'Get Started',
    highlighted: false
  },
  {
    name: 'Professional',
    price: '15000',
    description: 'Ideal for growing businesses',
    features: [
      'Up to 200 hours of development',
      'Advanced design & optimization',
      '3 months of support',
      'Unlimited revisions',
      'API integration included',
      'Performance optimization'
    ],
    cta: 'Choose Plan',
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large-scale projects',
    features: [
      'Unlimited development hours',
      'Full design & product strategy',
      '12 months of support',
      'Dedicated team',
      'Custom integrations',
      '24/7 monitoring & support'
    ],
    cta: 'Contact Sales',
    highlighted: false
  },
]

const team = [
  { name: 'Vishnu', role: 'Founder & CEO', expertise: 'Strategy & Leadership', image: srhLogo },
  { name: 'Harsha', role: 'CTO', expertise: 'Full-Stack Development', image: cskLogo },
  { name: 'Naveen', role: 'Design Lead', expertise: 'UI/UX & Branding', image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=600&q=80' },
  { name: 'Kamal', role: 'Product Manager', expertise: 'Product Strategy', image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600&q=80' },
]

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <motion.section
        className="hero-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="hero-copy">
          <motion.h1 className="dockit-title" variants={itemVariants}>
            Transforming Ideas <br />
            <span className="gradient-text">Into Digital Reality</span>
          </motion.h1>
          <motion.p className="dockit-subtitle" variants={itemVariants}>
            Stackly is your premier partner for cutting-edge web development, mobile apps, AI solutions, and strategic digital marketing.
          </motion.p>

          <motion.div className="hero-actions" variants={itemVariants} style={{ display: 'flex', gap: '16px', marginTop: '24px', justifyContent: 'center' }}>
            <Link to="/services" className="button button-primary">Explore Our Services</Link>
            <Link to="/contact" className="button button-nav-outline">Get in Touch</Link>
          </motion.div>
        </div>
      </motion.section>

      {/* SERVICES SECTION */}
      <motion.section
        className="services-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>Our Expertise</motion.p>
          <motion.h2 variants={itemVariants}>Services That Drive Growth</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Comprehensive digital solutions tailored to your business needs
          </motion.p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              className="service-card"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <div className="service-image-container">
                <img src={service.image} alt={service.title} className="service-image" />
                <div className="service-icon">{service.icon}</div>
              </div>
              <div className="service-content">
                <div className="service-number">{service.number}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/services" className="service-link">Learn More -></Link>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* ABOUT SECTION */}
      <motion.section
        className="about-section-home"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="about-content">
          <motion.div className="about-text" variants={itemVariants}>
            <p className="eyebrow">Who We Are</p>
            <h2>Trusted By Businesses Worldwide</h2>
            <p>
              Since 2015, Stackly has been at the forefront of digital innovation. We partner with ambitious businesses to transform their ideas into powerful digital solutions that create lasting impact.
            </p>
            <div className="about-highlights">
              <div className="highlight">
                <strong>Strategy-Driven</strong>
                <span>Every project starts with clear goals and measurable outcomes</span>
              </div>
              <div className="highlight">
                <strong>Expert Team</strong>
                <span>120+ talented professionals across design, engineering, and strategy</span>
              </div>
              <div className="highlight">
                <strong>Quality First</strong>
                <span>We maintain the highest standards in every deliverable</span>
              </div>
            </div>
            <Link to="/about" className="button button-primary">Learn Our Story</Link>
          </motion.div>
          <motion.div className="about-visual" variants={itemVariants}>
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" alt="Trusted businesses worldwide team collaboration" style={{ borderRadius: '16px', objectFit: 'cover', width: '100%', height: '100%' }} />
          </motion.div>
        </div>
      </motion.section>

      {/* PROCESS SECTION */}
      <motion.section
        className="process-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>How We Work</motion.p>
          <motion.h2 variants={itemVariants}>Our Proven Process</motion.h2>
        </div>
        <div className="process-grid">
          {[
            {
              step: '01',
              title: 'Discovery',
              desc: 'We conduct deep-dive stakeholder workshops, competitor analysis, and user research to precisely define your goals, constraints, and success metrics before any code is written.',
              image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80'
            },
            {
              step: '02',
              title: 'Strategy',
              desc: 'We translate findings into a battle-tested product roadmap, covering milestones, technology architecture, team composition, and a phased delivery plan aligned to your business outcomes.',
              image: 'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?auto=format&fit=crop&w=1200&q=80'
            },
            {
              step: '03',
              title: 'Design',
              desc: 'Our designers construct high-fidelity wireframes and interactive prototypes, applying cutting-edge UX principals and brand language to craft interfaces users instantly love.',
              image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80'
            },
            {
              step: '04',
              title: 'Development',
              desc: 'Elite engineers build your platform using modern, scalable stacks. Every component is meticulously crafted for performance, accessibility, and future maintainability.',
              image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'
            },
            {
              step: '05',
              title: 'Testing',
              desc: 'Rigorous QA cycles, automated testing suites, and performance benchmarking guarantee a bulletproof platform ready for real-world traffic and edge-case scenarios.',
              image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1200&q=80'
            },
            {
              step: '06',
              title: 'Launch',
              desc: 'Zero-downtime deployment, live monitoring, and a dedicated war-room team ensures your platform goes live flawlessly and scales gracefully from day one.',
              image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80'
            },
          ].map((item, i) => (
            <motion.div key={i} className="process-step" variants={itemVariants} whileHover={{ y: -6, borderColor: 'rgba(168, 85, 247, 0.4)' }}>
              <div className="process-img-wrapper">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="process-content">
                <div className="step-number">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* PORTFOLIO SECTION */}
      <motion.section
        className="portfolio-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>Our Work</motion.p>
          <motion.h2 variants={itemVariants}>Featured Projects</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Showcasing the innovative solutions we've delivered
          </motion.p>
        </div>
        <div className="portfolio-grid">
          {portfolio.map((project) => (
            <motion.article
              key={project.title}
              className="portfolio-card"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <div className="portfolio-image">
                <img src={project.image} alt={project.title} />
                <div className="portfolio-overlay">
                  <button className="button button-primary button-sm">View Case Study</button>
                </div>
              </div>
              <div className="portfolio-content">
                <p className="portfolio-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="portfolio-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="portfolio-cta">
          <Link to="/services" className="button button-primary">View All Projects</Link>
        </div>
      </motion.section>

      {/* TESTIMONIALS SECTION */}
      <motion.section
        className="testimonials-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>Client Feedback</motion.p>
          <motion.h2 variants={itemVariants}>Loved by Industry Leaders</motion.h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <motion.article
              key={testimonial.name}
              className="testimonial-card"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <div className="stars">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i}>*</span>
                ))}
              </div>
              <p className="feedback">"{testimonial.feedback}"</p>
              <div className="testimonial-author">
                <h4>{testimonial.name}</h4>
                <p>{testimonial.role} at {testimonial.company}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* PRICING SECTION */}
      <motion.section
        className="pricing-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>Simple Pricing</motion.p>
          <motion.h2 variants={itemVariants}>Plans for Every Stage</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Choose the perfect plan for your project needs
          </motion.p>
        </div>
        <div className="pricing-grid">
          {pricing.map((plan) => (
            <motion.article
              key={plan.name}
              className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              {plan.highlighted && <div className="badge">Most Popular</div>}
              <h3>{plan.name}</h3>
              <p className="plan-desc">{plan.description}</p>
              <div className="price-block">
                <div className="price">
                  <span className="amount">{plan.price === 'Custom' ? plan.price : `$${plan.price}`}</span>
                  {plan.price !== 'Custom' && <span className="period">/project</span>}
                </div>
              </div>
              <ul className="features-list">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span className="checkmark">+</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`button ${plan.highlighted ? 'button-primary' : 'button-secondary'} full-width`}
              >
                {plan.cta}
              </Link>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* TEAM SECTION */}
      <motion.section
        className="team-section-home"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>Our Team</motion.p>
          <motion.h2 variants={itemVariants}>Meet The Experts</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Talented professionals driving innovation
          </motion.p>
        </div>
        <div className="team-grid-home">
          {team.map((member) => (
            <motion.article
              key={member.name}
              className="team-card-home"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <div className="member-avatar-img">
                <img src={member.image} alt={member.name} />
              </div>
              <h4>{member.name}</h4>
              <p className="member-role">{member.role}</p>
              <p className="member-expertise">{member.expertise}</p>
            </motion.article>
          ))}
        </div>
        <div className="team-cta">
          <Link to="/about" className="button button-secondary">View Full Team</Link>
        </div>
      </motion.section>

      {/* FINAL CTA SECTION */}
      <motion.section
        className="cta-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.div className="cta-copy" variants={itemVariants}>
          <p className="eyebrow">Ready to Transform?</p>
          <h2>Let's Build Something Extraordinary Together</h2>
          <p>
            Get in touch with our team to discuss your project and discover how we can help drive your business forward.
          </p>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Link className="button button-primary" to="/contact">Start Your Project</Link>
        </motion.div>
      </motion.section>
    </>
  )
}

