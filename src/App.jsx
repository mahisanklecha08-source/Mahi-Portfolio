import React, { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUpRight, Cloud, Bot, Code } from 'lucide-react';
import './index.css';

const Navbar = () => (
  <nav style={{
    position: 'fixed', top: 0, width: '100%', padding: '30px 5%',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    zIndex: 1000, background: 'rgba(251, 249, 244, 0.8)', backdropFilter: 'blur(10px)'
  }}>
    <motion.h2 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="text-serif" 
      style={{ fontSize: '1.5rem', fontWeight: 600 }}
    >
      Mahi.
    </motion.h2>
    <div style={{ display: 'flex', gap: '30px' }} className="uppercase text-small">
      <a href="#about" className="nav-link">About</a>
      <a href="#projects" className="nav-link">Work</a>
      <a href="#contact" className="nav-link">Contact</a>
    </div>
  </nav>
);

const Hero = () => (
  <section id="home" style={{ 
    height: '100vh', display: 'flex', flexDirection: 'column', 
    justifyContent: 'center', position: 'relative' 
  }}>
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="uppercase text-small opacity-70">Computer Science Student</span>
      <h1 style={{ fontSize: 'calc(4rem + 2vw)', marginTop: '20px' }}>
        Building <span className="italic">intelligent</span> systems <br /> 
        through <span className="italic" style={{ color: 'var(--accent-color)' }}>code.</span>
      </h1>
      <p style={{ maxWidth: '600px', marginTop: '30px', fontSize: '1.2rem' }} className="opacity-70">
        I'm a 1st year CSE student at PES University exploring the intersection of AI, Cloud, and Web Development.
      </p>
    </motion.div>
    
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      style={{ position: 'absolute', bottom: '50px', left: '5%' }}
    >
      <div style={{ display: 'flex', gap: '20px' }}>
        <a href="https://github.com/mahisanklecha08-source" target="_blank" rel="noreferrer"><Github size={20} /></a>
        <a href="https://www.linkedin.com/in/mahi-sanklecha/" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
        <a href="mailto:mahisanklecha08@gmail.com"><Mail size={20} /></a>
      </div>
    </motion.div>
  </section>
);

const ProjectCard = ({ title, description, tags, index, image }) => (
  <motion.div
    initial={{ y: 50, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    style={{
      marginBottom: '100px',
      display: 'flex',
      flexDirection: index % 2 === 0 ? 'row' : 'row-reverse',
      gap: '50px',
      alignItems: 'center',
      textAlign: 'left'
    }}
  >
    <div style={{ flex: 1 }}>
      <div style={{ 
        width: '100%', aspectRatio: '16/9', 
        background: '#e5e1d5',
        borderRadius: '2px', position: 'relative', overflow: 'hidden'
      }}>
        {image ? (
          <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{ 
            position: 'absolute', top: '50%', left: '50%', 
            transform: 'translate(-50%, -50%)', opacity: 0.5 
          }}>
            {title.includes('Cloud') || title.includes('AWS') ? <Cloud size={60} /> : 
             title.includes('AI') || title.includes('Bot') ? <Bot size={60} /> : <Code size={60} />}
          </div>
        )}
      </div>
    </div>
    <div style={{ flex: 1 }}>
      <h3 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>{title}</h3>
      <p className="opacity-70" style={{ marginBottom: '20px' }}>{description}</p>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '30px' }}>
        {tags.map(tag => (
          <span key={tag} className="uppercase text-small" style={{ 
            padding: '4px 12px', border: '1px solid var(--text-color)', borderRadius: '20px', fontSize: '0.7rem' 
          }}>{tag}</span>
        ))}
      </div>
      <a href="#" className="uppercase text-small" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        Case Study <ArrowUpRight size={14} />
      </a>
    </div>
  </motion.div>
);

const ContactForm = () => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    style={{ maxWidth: '600px', margin: '60px auto' }}
  >
    <form onSubmit={(e) => e.preventDefault()}>
      <div className="form-group">
        <label className="uppercase text-small">Name</label>
        <input type="text" className="form-input" placeholder="Your Name" />
      </div>
      <div className="form-group">
        <label className="uppercase text-small">Email</label>
        <input type="email" className="form-input" placeholder="Your Email" />
      </div>
      <div className="form-group">
        <label className="uppercase text-small">Message</label>
        <textarea className="form-input" rows="4" placeholder="How can I help?"></textarea>
      </div>
      <button className="submit-btn uppercase text-small">Send Message</button>
    </form>
  </motion.div>
);

const App = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <motion.div style={{ 
        scaleX, position: 'fixed', top: 0, left: 0, right: 0, 
        height: '4px', background: 'var(--accent-color)', transformOrigin: '0%', zIndex: 1001 
      }} />
      <Navbar />
      <Hero />
      
      <section id="about" style={{ padding: '150px 5%' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '50px' }} className="italic">Perspective.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '50px' }}>
          <div>
            <span className="uppercase text-small opacity-70">Background</span>
          </div>
          <div>
            <p style={{ fontSize: '1.4rem' }}>
              Currently in my first year at PES University, I believe that building is the best way to understand. 
              Developing scalable backends or fine-tuning ML models, I thrive at the edge of my knowledge.
            </p>
            <div style={{ marginTop: '50px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              <div>
                <h4 className="uppercase text-small" style={{ marginBottom: '10px' }}>Clubs & Involvement</h4>
                <ul className="text-small opacity-70">
                  <li>Shunya (Mathematics) - Core Tech</li>
                  <li>Entrepreneurship Club</li>
                </ul>
              </div>
              <div>
                <h4 className="uppercase text-small" style={{ marginBottom: '10px' }}>Recognition</h4>
                <p className="text-small opacity-70">4th Place - Numinova Hackathon (out of 53 teams)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects">
        <h2 style={{ fontSize: '3rem', marginBottom: '100px' }} className="italic">Selected Work.</h2>
        <ProjectCard 
          index={0}
          title="ClauseLens"
          description="AI-powered legal document analyzer identifying risky clauses using AWS Lambda and S3 backend pipeline."
          tags={['AWS', 'Python', 'AI', 'Cloud']}
          image="/images/clause-lens.png"
        />
        <ProjectCard 
          index={1}
          title="Numinova Predictive ML"
          description="Machine learning solution for textile industry efficiency using Random Forest algorithms."
          tags={['Python', 'Scikit-learn', 'ML']}
          image="/images/numinova.png"
        />
        <ProjectCard 
          index={2}
          title="Intelligent Academic Bot"
          description="Advanced chatbot system with intent recognition and NLP concepts for academic assistance."
          tags={['Python', 'NLP', 'ML']}
          image="/images/chatbot.png"
        />
      </section>

      <section id="contact" style={{ padding: '150px 5%', textAlign: 'center' }}>
        <span className="uppercase text-small opacity-70">Available for collaboration</span>
        <h2 style={{ fontSize: 'calc(3rem + 2vw)', margin: '40px 0' }}>Let's build the <span className="italic">next</span> big thing.</h2>
        <ContactForm />
        <a href="mailto:mahisanklecha08@gmail.com" style={{ 
          fontSize: '1.5rem', borderBottom: '2px solid var(--text-color)', paddingBottom: '5px' 
        }}>mahisanklecha08@gmail.com</a>
      </section>

      <footer style={{ padding: '50px 5%', borderTop: '1px solid rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between' }}>
        <p className="text-small uppercase opacity-70">© 2026 Mahi</p>
        <p className="text-small uppercase opacity-70">Designed for Impact</p>
      </footer>
    </>
  );
};

export default App;
