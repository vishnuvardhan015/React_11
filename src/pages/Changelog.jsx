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

export default function Changelog() {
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
            What's new
          </motion.div>
          <motion.h1 variants={itemVariants}>
            Product <span className="gradient-text">updates & improvements</span>
          </motion.h1>
          <motion.p className="hero-text" variants={itemVariants}>
            We are constantly shipping new features, bug fixes, and performance improvements. Check back here soon to see what's changed.
          </motion.p>
          <motion.div className="hero-actions" variants={itemVariants} style={{ justifyContent: 'center' }}>
            <Link to="/" className="button button-tertiary">Back to home</Link>
          </motion.div>
        </div>
      </motion.section>
    </>
  )
}
