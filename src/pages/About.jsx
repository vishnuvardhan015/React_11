import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import vishnuImg from '../assets/vishnu.jpg'
import harshaImg from '../assets/Harsha.jpg'
import naveenImg from '../assets/Naveen.jpg'
import kamalImg from '../assets/Kamal.jpg'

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

const team = [
  {
    name: 'Vishnu',
    title: 'Founder & CEO',
    description: 'Visionary leader with 15+ years of strategic scaling experience driving digital transformation.',
    image: vishnuImg
  },
  {
    name: 'Harsha',
    title: 'Head of Design',
    description: 'Award-winning product designer revolutionizing user experiences at top design agencies.',
    image: harshaImg
  },
  {
    name: 'Naveen',
    title: 'Lead Engineer',
    description: 'Distributed systems expert specializing in ultra-low latency architecture and cloud infrastructure.',
    image: naveenImg
  },
  {
    name: 'Kamal',
    title: 'Product Director',
    description: 'Data-driven product strategist obsessed with uncovering user needs and conversion flows.',
    image: kamalImg
  },
]

export default function About() {
  return (
    <>
      <motion.section 
        className="about-hero"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>About Stackly</motion.p>
          <motion.h1 variants={itemVariants}>Engineered for <span className="gradient-text">ambition</span></motion.h1>
          <motion.p className="hero-subtitle" variants={itemVariants}>
            We are a vanguard digital studio fusing design excellence, elite engineering, and calculated product strategy to catapult visionary brands into market dominance.
          </motion.p>
        </div>
      </motion.section>

      <motion.section 
        className="about-story"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="story-grid">
          <motion.div className="story-content" variants={itemVariants}>
            <p className="eyebrow">Our Origin</p>
            <h2>Our Origin Sequence</h2>
            <p>
              Launched in 2015 out of a relentless need to bridge the gap between creative aesthetics and robust backend architecture, Stackly has evolved into a leading force in digital transformation.
            </p>
            <p>
              We realized early on that beautiful front-ends are irrelevant if they crash under load, and hyper-performant databases are useless if users bounce from poor UX. Our studio was forged on a simple mandate: <strong>No compromises.</strong>
            </p>
            <p>
              Today, we deploy a global elite unit of engineers, designers, and strategists — partnering with the most ambitious startups and enterprises to engineer solutions that look premium, perform flawlessly, and scale infinitely.
            </p>
          </motion.div>
          <div className="story-stats">
            {[
              { num: '120+', label: 'Team Members' },
              { num: '500+', label: 'Platforms Deployed' },
              { num: '$2B+', label: 'Client Revenue Generated' },
              { num: '10+', label: 'Years of Excellence' },
            ].map((stat, i) => (
              <motion.div 
                key={stat.label} 
                className="stat-block" 
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1, transition: { delay: 0.2 + (i * 0.1), duration: 0.5, type: 'spring' } }
                }}
              >
                <strong>{stat.num}</strong>
                <span>{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section 
        className="about-values"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>Our Core Code</motion.p>
          <motion.h2 variants={itemVariants}>The Algorithms We Live By</motion.h2>
        </div>
        <div className="values-grid">
          {[
            { 
              title: 'Relentless Excellence', 
              desc: 'Good enough never is. We pursue absolute perfection in every line of code and every pixel.',
              image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80'
            },
            { 
              title: 'Calculated Innovation', 
              desc: 'We don\'t use trending tech for the sake of it. We deploy advanced solutions that solve actual business mechanics.',
              image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80'
            },
            { 
              title: 'Symbiotic Partnership', 
              desc: 'Your P&L is our P&L. We embed ourselves into your organization as strategic co-founders, not just contractors.',
              image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80'
            },
            { 
              title: 'Asymmetric Impact', 
              desc: 'We measure our success purely by the disproportionate revenue and growth outcomes we architect for our clients.',
              image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
            },
            { 
              title: 'Radical Transparency', 
              desc: 'Zero black boxes. You get absolute visibility into our engineering processes, architectural decisions, and sprint cycles.',
              image: 'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?auto=format&fit=crop&w=1200&q=80'
            },
            { 
              title: 'Dynamic Adaptation', 
              desc: 'Rigid roadmaps fail. We operate with supreme agility, pivoting our technical systems instantaneously as your market evolves.',
              image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80'
            }
          ].map((value) => (
            <motion.article key={value.title} className="value-card" variants={itemVariants} whileHover={{ y: -8, borderColor: 'rgba(236, 72, 153, 0.4)' }}>
              <div className="value-img-wrapper">
                <img src={value.image} alt={value.title} />
              </div>
              <div className="value-card-body">
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section 
        className="about-team"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="section-heading">
          <motion.p className="eyebrow" variants={itemVariants}>The Team</motion.p>
          <motion.h2 variants={itemVariants}>Minds Behind The Machine</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            We've assembled an apex tier of technical and creative talent united by an obsession for building exceptional digital ecosystems.
          </motion.p>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <motion.article key={member.name} className="team-member-card" variants={itemVariants} whileHover="hover">
              <div className="team-img-wrapper">
                <motion.img 
                  src={member.image} 
                  alt={member.name} 
                  variants={{ hover: { scale: 1.1 } }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div 
                  className="team-overlay"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 0 },
                    hover: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <p>{member.description}</p>
                </motion.div>
              </div>
              <div className="team-info">
                <h3>{member.name}</h3>
                <p className="team-title">{member.title}</p>
              </div>
            </motion.article>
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
          <motion.p className="eyebrow" variants={itemVariants}>Mission Control</motion.p>
          <motion.h2 variants={itemVariants}>Ready to deploy?</motion.h2>
        </div>
        <motion.div variants={itemVariants}>
          <Link className="button button-primary" to="/contact">Commence Project</Link>
        </motion.div>
      </motion.section>
    </>
  )
}
