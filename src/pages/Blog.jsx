import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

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

export default function Blog() {
  return (
    <>
      <motion.section 
        className="hero-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="hero-copy">
          <motion.div className="announcement-pill" variants={itemVariants}>
            Our Insights
          </motion.div>
          <motion.h1 variants={itemVariants}>
            Thoughts on <span className="gradient-text">design and tech</span>
          </motion.h1>
          <motion.p className="hero-text" variants={itemVariants}>
            We are working on our first set of articles. Subscribe to our newsletter to get notified when we publish our first post.
          </motion.p>
          <motion.div className="hero-actions" variants={itemVariants} style={{ justifyContent: 'center' }}>
            <div className="waitlist-form" style={{ margin: '0' }}>
              <input type="email" placeholder="Email address..." className="waitlist-input" />
              <button className="button button-primary">Subscribe</button>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </>
  )
}
