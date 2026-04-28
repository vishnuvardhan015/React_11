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

export default function Careers() {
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
            We're Hiring
          </motion.div>
          <motion.h1 variants={itemVariants}>
            Build the <span className="gradient-text">future of work</span> with us
          </motion.h1>
          <motion.p className="hero-text" variants={itemVariants}>
            We are always looking for passionate, driven individuals to join our team. We don't have any open roles right now, but we'd love to hear from you.
          </motion.p>
          <motion.div className="hero-actions" variants={itemVariants} style={{ justifyContent: 'center' }}>
            <Link to="/contact" className="button button-primary">Drop your resume</Link>
          </motion.div>
        </div>
      </motion.section>
    </>
  )
}
