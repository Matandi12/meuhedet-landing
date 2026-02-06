import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import './App.css'

// Animated counter component
const Counter = ({ end, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    let startTime
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [end, duration])
  
  return <span>{count.toLocaleString()}{suffix}</span>
}

// Floating particles background
const Particles = () => {
  return (
    <div className="particles">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="particle"
          initial={{ 
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: Math.random() * 0.5 + 0.5,
            opacity: Math.random() * 0.5 + 0.2
          }}
          animate={{ 
            y: [null, Math.random() * -200 - 100],
            x: [null, (Math.random() - 0.5) * 100],
            opacity: [null, 0]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  )
}

// Glowing orb component
const GlowingOrb = ({ delay = 0, size = 300, color = '#667eea' }) => (
  <motion.div
    className="orb"
    style={{ 
      width: size, 
      height: size,
      background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`
    }}
    animate={{
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.6, 0.3],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  />
)

// Feature card with hover effects
const FeatureCard = ({ icon, title, description, delay }) => (
  <motion.div
    className="feature-card"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ 
      scale: 1.05,
      boxShadow: "0 25px 50px -12px rgba(102, 126, 234, 0.4)"
    }}
  >
    <motion.div 
      className="feature-icon"
      whileHover={{ rotate: 360, scale: 1.2 }}
      transition={{ duration: 0.6 }}
    >
      {icon}
    </motion.div>
    <h3>{title}</h3>
    <p>{description}</p>
    <motion.div 
      className="card-glow"
      initial={{ opacity: 0 }}
      whileHover={{ opacity: 1 }}
    />
  </motion.div>
)

// Main App
function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const features = [
    { icon: "💰", title: "הטבות בלעדיות", description: "מענקים והטבות שלא תמצאו בשום מקום אחר" },
    { icon: "⚡", title: "תהליך מהיר", description: "5 דקות ואתם מסודרים - אנחנו מטפלים בכל" },
    { icon: "🏥", title: "שירות פרימיום", description: "רופאים מומחים ותורים מהירים" },
    { icon: "🎯", title: "ייעוץ אישי", description: "התאמה מושלמת לצרכים שלכם ושל המשפחה" },
  ]

  return (
    <div className="app">
      {/* Animated background */}
      <div className="bg-gradient" />
      <Particles />
      
      {/* Glowing orbs */}
      <GlowingOrb delay={0} size={400} color="#667eea" />
      <GlowingOrb delay={2} size={300} color="#764ba2" />
      <GlowingOrb delay={4} size={350} color="#f093fb" />
      
      {/* Mouse follower */}
      <motion.div 
        className="mouse-glow"
        animate={{ x: mousePosition.x - 150, y: mousePosition.y - 150 }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
      />

      {/* Hero Section */}
      <section className="hero">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo */}
          <motion.div 
            className="logo"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 1.5 }}
            whileHover={{ scale: 1.1, rotate: 10 }}
          >
            <motion.div
              animate={{ 
                boxShadow: [
                  "0 0 20px rgba(102, 126, 234, 0.5)",
                  "0 0 60px rgba(102, 126, 234, 0.8)",
                  "0 0 20px rgba(102, 126, 234, 0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="logo-inner"
            >
              ✓
            </motion.div>
          </motion.div>

          {/* Title with stagger animation */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {"יועץ הבריאות".split('').map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                style={{ display: 'inline-block' }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p 
            className="subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            מעבר חכם לקופת חולים שמתאימה לך
          </motion.p>

          {/* CTA Button */}
          <motion.a
            href="https://wa.me/972535526674?text=היי%2C%20אשמח%20לשמוע%20על%20מעבר%20קופת%20חולים"
            className="cta-button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: "spring" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            target="_blank"
          >
            <motion.span
              className="button-bg"
              animate={{
                background: [
                  "linear-gradient(90deg, #25D366, #128C7E)",
                  "linear-gradient(180deg, #25D366, #128C7E)",
                  "linear-gradient(270deg, #25D366, #128C7E)",
                  "linear-gradient(360deg, #25D366, #128C7E)",
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <span className="button-content">
              <svg viewBox="0 0 24 24" className="whatsapp-icon">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              דברו איתנו עכשיו
            </span>
            <motion.div 
              className="button-shine"
              animate={{ x: [-100, 300] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
            />
          </motion.a>

          <motion.p 
            className="cta-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            💬 מענה מיידי • ללא התחייבות • 100% חינם
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span>גלול למטה</span>
          <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <motion.div 
          className="stats-container"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="stat">
            <motion.div 
              className="stat-number"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
            >
              <Counter end={5000} suffix="+" />
            </motion.div>
            <div className="stat-label">לקוחות מרוצים</div>
          </div>
          <div className="stat">
            <motion.div 
              className="stat-number"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              ₪<Counter end={2500} />
            </motion.div>
            <div className="stat-label">חיסכון ממוצע</div>
          </div>
          <div className="stat">
            <motion.div 
              className="stat-number"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              24/7
            </motion.div>
            <div className="stat-label">זמינות מלאה</div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          למה לעבור דרכנו?
        </motion.h2>
        <div className="features-grid">
          {features.map((feature, i) => (
            <FeatureCard key={i} {...feature} delay={i * 0.1} />
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2>מוכנים לשדרג את הבריאות שלכם?</h2>
          <p>הצטרפו לאלפי לקוחות מרוצים שכבר עשו את המעבר</p>
          <motion.a
            href="https://wa.me/972535526674?text=היי%2C%20אשמח%20לשמוע%20על%20מעבר%20קופת%20חולים"
            className="cta-button large"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            target="_blank"
          >
            <span className="button-content">
              <svg viewBox="0 0 24 24" className="whatsapp-icon">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              בואו נדבר - זה בחינם!
            </span>
          </motion.a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 יועץ הבריאות | כל הזכויות שמורות</p>
        <p>אנחנו כאן לעזור לכם לקבל את השירות הטוב ביותר 💙</p>
      </footer>
    </div>
  )
}

export default App
