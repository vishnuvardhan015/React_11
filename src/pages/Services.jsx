import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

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

const allServices = [
  {
    number: '01',
    title: 'Product Strategy & Architecture',
    shortDesc: 'Strategic intelligence driving digital success.',
    fullDesc: 'We don\'t just write code; we meticulously architect platforms designed to scale. Our consulting phases define clear milestones, user journeys, data logic, and monetization strategies before a single pixel is placed.',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
    highlights: [
      'Market research & competitor analysis',
      'Data architecture & modeling',
      'Technical roadmap & feasibility',
      'Launch strategy formulation'
    ]
  },
  {
    number: '02',
    title: 'Brand Identity & UX Design',
    shortDesc: 'Seamless digital presence and aesthetics.',
    fullDesc: 'First impressions matter. We construct deeply connected visual systems, interface designs, and immersive layouts that command attention and instill trust from the very first click.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
    highlights: [
      'Visual design systems & guidelines',
      'User psychology & behavioral UX',
      'High-fidelity prototyping',
      'Interactive micro-animations'
    ]
  },
  {
    number: '03',
    title: 'Enterprise Cloud & Web Systems',
    shortDesc: 'High-performance applications built for scale.',
    fullDesc: 'From complex multi-tenant SaaS applications to global e-commerce systems, we engineer resilient backend infrastructures using Node.js, React, and serverless cloud clusters optimized for millisecond latency.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    highlights: [
      'Next.js / React Web Applications',
      'Serverless AWS / GCP Infrastructure',
      'Real-time Websocket Integration',
      'Microservices & REST APIs'
    ]
  },
  {
    number: '04',
    title: 'AI Automation & Machine Learning',
    shortDesc: 'Intelligent systems streamlining modern workflows.',
    fullDesc: 'Unlock unprecedented operational velocity. We integrate large language models (LLMs), predictive analytics, and automated decision-trees directly into your existing operational pipelines to multiply your team\'s output.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    highlights: [
      'Custom LLM & GPT Integrations',
      'Predictive Data Analytics Models',
      'Automated NLP Customer Support',
      'Business Process Automation (BPA)'
    ]
  },
]

export default function Services() {
  return (
    <>
      <motion.section 
        className="services-hero"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>Transform Your Potential</motion.p>
          <motion.h1 variants={itemVariants}>Architecting <span className="gradient-text">Excellence</span></motion.h1>
          <motion.p className="hero-subtitle" variants={itemVariants}>
            We combine high-level strategic intelligence, stunning design, and elite engineering to deliver comprehensive platforms that redefine industry standards.
          </motion.p>
        </div>
      </motion.section>

      <motion.section 
        className="services-detail-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        <div className="services-detail-grid">
          {allServices.map((service) => (
            <motion.article key={service.title} className="service-detail-card" variants={itemVariants} whileHover="hover">
              <div className="service-img-wrapper">
                <motion.img 
                  src={service.image} 
                  alt={service.title} 
                  variants={{
                    hover: { scale: 1.05 }
                  }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <div className="service-card-body">
                <div className="service-header">
                  <div className="service-number-large">{service.number}</div>
                  <h2>{service.title}</h2>
                </div>
                <p className="service-subtitle">{service.shortDesc}</p>
                <p className="service-full-desc">{service.fullDesc}</p>
                
                <div className="service-highlights">
                  <h4>Core Capabilities</h4>
                  <ul>
                    {service.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section 
        className="services-process"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>Our Execution Matrix</motion.p>
          <motion.h2 variants={itemVariants}>How We Operate</motion.h2>
        </div>
        <div className="process-grid">
          {[
            { 
              step: '01', 
              title: 'Discovery', 
              desc: 'Deep dive into business goals and conceptual feasibility.',
              image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80'
            },
            { 
              step: '02', 
              title: 'Architecture', 
              desc: 'Blueprint generation for data flow and system constraints.',
              image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80'
            },
            { 
              step: '03', 
              title: 'Aesthetics', 
              desc: 'Building high-fidelity interactive user interfaces.',
              image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80'
            },
            { 
              step: '04', 
              title: 'Engineering', 
              desc: 'Scalable back-end integration and robust frameworks.',
              image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'
            },
            { 
              step: '05', 
              title: 'Launch', 
              desc: 'Stress testing, QA, deployment and live-monitoring.',
              image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80'
            },
            { 
              step: '06', 
              title: 'Scale', 
              desc: 'Iterative improvements and feature-scaling phases.',
              image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
            },
          ].map((item) => (
            <motion.div key={item.step} className="process-step" variants={itemVariants}>
              <div className="process-img-wrapper">
                <img src={item.image} alt={item.title} />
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

      <motion.section 
        className="cta-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="cta-copy">
          <motion.p className="eyebrow" variants={itemVariants}>Initiate collaboration</motion.p>
          <motion.h2 variants={itemVariants}>Let's conceptualize your next leap.</motion.h2>
        </div>
        <motion.div variants={itemVariants}>
          <Link className="button button-primary" to="/contact">Schedule a Technical Consultation</Link>
        </motion.div>
      </motion.section>
    </>
  )
}
