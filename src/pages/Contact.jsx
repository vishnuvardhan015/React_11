import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } }
}

const faqData = [
  {
    question: "What is your typical project velocity and timeline?",
    answer: "Our engagement timelines scale based on complexity. A high-fidelity prototype or landing platform typically takes 3-5 weeks. Comprehensive bespoke enterprise platforms or SaaS architectures generally span 3 to 6 months. We execute in rapid sprints, delivering usable components fast."
  },
  {
    question: "Do you partner with early-stage startups?",
    answer: "Absolutely. We routinely architect MVPs and scalable version-one platforms for well-funded startups. We act as your interim CTO/Design arm, ensuring your foundation is robust enough to survive hyper-growth without technical debt."
  },
  {
    question: "How do you handle post-launch maintenance and scaling?",
    answer: "A launch is just day one. We offer dedicated SLA retainers and continuous scaling cycles. As your platform grows, our engineering teams continuously monitor, stress-test, and deploy new feature sets to maintain peak performance."
  },
  {
    question: "What tech stack do you specialize in?",
    answer: "We are deeply obsessed with performance. Our primary stack includes Next.js (React), Typescript, Node.js, Python for AI/Data logic, and serverless infrastructure (AWS/GCP). We choose tools that guarantee scalability and low latency."
  }
]

// Accordion Component
function FAQAccordion({ item }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="faq-item" onClick={() => setIsOpen(!isOpen)}>
      <motion.div className="faq-question-row" whileHover={{ color: 'var(--color-purple)'}}>
        <h3>{item.question}</h3>
        <motion.div 
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="faq-icon">v</motion.div>
      </motion.div>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="faq-answer-container"
          >
            <p>{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', company: '', service: '', message: '' })
      setSubmitted(false)
    }, 4000)
  }

  return (
    <>
      <motion.section 
        className="contact-hero"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>Initiate Communications</motion.p>
          <motion.h1 variants={itemVariants}>Let's architect your <span className="gradient-text">future</span>.</motion.h1>
          <motion.p className="hero-subtitle" variants={itemVariants}>
            Whether you need elite engineering execution or high-level strategic guidance, our team is ready to analyze your objectives and construct a roadmap.
          </motion.p>
        </div>
      </motion.section>

      <motion.section 
        className="contact-content margin-bottom-lg"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        <div className="contact-grid">
          <motion.div className="contact-form-wrapper" variants={itemVariants}>
            {submitted ? (
              <motion.div 
                className="form-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <h3>Transmission Received.</h3>
                <p>Our strategic directors are reviewing your request. Expect a formal response within 24 hours to schedule a discovery call.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form glass-panel">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Jane Doe" className="glow-input" />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Work Email *</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="jane@company.com" className="glow-input" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="company">Company</label>
                    <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} placeholder="Acme Corp" className="glow-input" />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="service">Primary Objective</label>
                  <select id="service" name="service" value={formData.service} onChange={handleChange} className="glow-input">
                    <option value="">Select an objective</option>
                    <option value="product">Product Architecture & Design</option>
                    <option value="web">Enterprise Web Platform</option>
                    <option value="ai">AI / Automation Integration</option>
                    <option value="audit">Technical Audit / Scaling</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Project Parameters *</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} required placeholder="Outline your vision, constraints, and current bottlenecks..." rows="5" className="glow-input" />
                </div>

                <button type="submit" className="button button-primary full-width">
                  Submit Request
                </button>
              </form>
            )}
          </motion.div>

          <motion.div className="contact-info" variants={containerVariants}>
            {[
              { title: 'Global Headquarters', text: 'San Francisco, CA', sub: 'Operating globally across distributed nodes.' },
              { title: 'Direct Transmission', text: 'hello@stackly.io', sub: 'Secure, encrypted internal routing.' },
              { title: 'Priority Dispatch', text: '+1 (800) 555-0199', sub: 'Available strictly Mon-Fri, 9AM to 6PM PST.' }
            ].map((info) => (
              <motion.article key={info.title} className="info-card" variants={itemVariants} whileHover={{ scale: 1.02, x: 5 }}>
                <h3>{info.title}</h3>
                <p className="info-main">{info.text}</p>
                <p className="info-text">{info.sub}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section 
        className="contact-faq"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.h2 variants={itemVariants}>Intelligence Briefing</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>Common queries regarding our engagement protocols.</motion.p>
        </div>
        <motion.div className="faq-wrapper glass-panel" variants={itemVariants}>
          {faqData.map((item, index) => (
            <FAQAccordion key={index} item={item} />
          ))}
        </motion.div>
      </motion.section>
    </>
  )
}

