import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, LineChart, Users, HeartCrack, Zap } from 'lucide-react';
import './App.css';

// Importing images from the root path relative to src/
import heroImg from '../cry-22.webp';
import oldHeroImg from '../0775.png';
import cry1 from '../cry-1.jpg';
import cry2 from '../cry-2.gif';
import cry4 from '../cry-4.webp';
import cry5 from '../cry-5.jpg';
import purpleCrying from '../face-purple-crying.gif';


const TearRain = () => {
  const [tears, setTears] = useState([]);

  useEffect(() => {
    // Generate 30 tears
    const newTears = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDuration: `${2 + Math.random() * 4}s`,
      animationDelay: `${Math.random() * 5}s`,
      fontSize: `${20 + Math.random() * 30}px`,
      opacity: 0.2 + Math.random() * 0.8
    }));
    setTears(newTears);
  }, []);

  return (
    <div className="rain-container">
      {tears.map(tear => (
        <div
          key={tear.id}
          className="tear-particle"
          style={{
            left: tear.left,
            animationDuration: tear.animationDuration,
            animationDelay: tear.animationDelay,
            fontSize: tear.fontSize,
            opacity: tear.opacity
          }}
        >
          💧
        </div>
      ))}
    </div>
  );
};

function App() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);

  const dexScreenerUrl = "https://dexscreener.com/solana/dxn5nd1vgjyod9eyt2cr2wydkyotsib4lxey9gs2opog";
  const xCommunityUrl = "https://x.com/i/communities/2031576513955655908";

  return (
    <div className="app-container">
      <TearRain />

      {/* Hero Section */}
      <header>
        <div className="hero-content">
          <motion.img 
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            src={heroImg} 
            alt="Loudly Crying Face" 
            className="hero-image hover-shake"
          />
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="title-main"
          >
            We Cry Together 😭
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="subtitle-main"
          >
            The most emotional meme community on Solana.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="buttons-group"
          >
            <a href={dexScreenerUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              <LineChart size={20} /> View Chart
            </a>
            <a href={xCommunityUrl} target="_blank" rel="noreferrer" className="btn btn-accent">
              <Users size={20} /> Join Community
            </a>
          </motion.div>
        </div>
      </header>

      {/* What is Loudly Crying? */}
      <section className="container">
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">What is Loudly Crying? 😢</h2>
          <div className="about-content">
            <div className="about-text glass-card">
              <p>
                The 😭 emoji represents overwhelming emotion — from sadness to laughing so hard you cry. 
                It became one of the most popular emojis on social platforms because it perfectly captures internet chaos.
              </p>
              <br />
              <p>
                Now, it's not just an emotion. It's a movement. A lifestyle. A token that bonds us through the power of shedding digital tears on the Solana blockchain.
              </p>
            </div>
            <div className="about-visual">
              <motion.img 
                src={purpleCrying} 
                alt="Purple Crying Meme" 
                className="hover-splash"
                style={{ width: '100%', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* The Community */}
      <section className="community-section">
        <div className="container">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="section-title"
          >
            The Community 🤝
          </motion.h2>
          
          <div className="community-features">
            <motion.div 
              whileHover={{ y: -10 }}
              className="glass-card feature-card"
            >
              <span className="feature-icon">🤪</span>
              <h3>Endless Memes</h3>
              <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>We express ourselves strictly through high-quality internet humor.</p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -10 }}
              className="glass-card feature-card"
            >
              <span className="feature-icon">💔</span>
              <h3>Emotional Damage</h3>
              <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>Crying over green candles, red candles, and everything in between.</p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -10 }}
              className="glass-card feature-card"
            >
              <span className="feature-icon">🌊</span>
              <h3>Viral Culture</h3>
              <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>Riding the waves of internet chaos together like a true family.</p>
            </motion.div>
          </div>

          <div className="text-center">
            <a href={xCommunityUrl} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '20px 40px', fontSize: '1.3rem' }}>
              <HeartCrack size={24} /> Join the Chaos on X
            </a>
          </div>
        </div>
      </section>

      {/* Chart Section */}
      <section className="container">
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
          <h2 className="section-title">The Tears Never Stop 📈</h2>
          <div className="glass-card glow-accent p-0" style={{ padding: '20px' }}>
            <div className="chart-container">
              <iframe 
                src="https://dexscreener.com/solana/dxn5nd1vgjyod9eyt2cr2wydkyotsib4lxey9gs2opog?embed=1&theme=dark" 
                title="Dexscreener Chart"
              ></iframe>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Meme Gallery */}
      <section className="container">
        <h2 className="section-title">Wall of Tears 🖼️</h2>
        <div className="meme-grid">
          {[cry1, cry2, cry4, cry5].map((imgSrc, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="meme-item glass-card p-0"
              style={{ padding: 0 }}
            >
              <img src={imgSrc} alt={`Meme ${idx+1}`} />
              <div className="meme-overlay hover-shake">😭</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Token Energy */}
      <section className="container" style={{ marginBottom: '50px' }}>
        <h2 className="section-title">Token Energy ⚡</h2>
        <div className="stats-grid">
          <motion.div className="glass-card stat-item hover-shake" whileHover={{ scale: 1.05 }}>
            <div className="stat-value">∞</div>
            <div className="stat-label">Tears Generated</div>
          </motion.div>
          <motion.div className="glass-card stat-item hover-shake" whileHover={{ scale: 1.05 }}>
            <div className="stat-value">10,000+</div>
            <div className="stat-label">Memes Posted</div>
          </motion.div>
          <motion.div className="glass-card stat-item hover-shake" whileHover={{ scale: 1.05 }}>
            <div className="stat-value" style={{ color: 'var(--accent-color)' }}>MAX</div>
            <div className="stat-label">Emotional Damage</div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content container">
          <div className="footer-logo hover-shake">😭</div>
          <p className="footer-text">This project is powered by emotions.</p>
          <div className="buttons-group" style={{ gap: '15px' }}>
            <a href={xCommunityUrl} target="_blank" rel="noreferrer" className="btn btn-accent" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
              X Community
            </a>
            <a href={dexScreenerUrl} target="_blank" rel="noreferrer" className="btn btn-accent" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
              Chart
            </a>
            <button className="btn btn-accent" style={{ padding: '10px 20px', fontSize: '0.9rem', cursor: 'default' }}>
              Meme Disclaimer
            </button>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#555', marginTop: '20px' }}>
            $CRY is a meme coin created for entertainment. Not financial advice. We just like to cry together.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
