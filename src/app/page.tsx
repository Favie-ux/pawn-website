'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaTelegramPlane } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Rocket, Shield, Users, ChevronDown, Copy, Check, Menu, X } from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Simulate loading time (e.g. assets, data, or just for hype)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText("8ibhL5GsMSswnD8NSYQcPqKPj3UHkCYTafoDyyJVpump");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            className={styles.loaderContainer}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Image 
              src="/hero-image.png" 
              alt="Loading PAWGCoin" 
              width={150} 
              height={150} 
              className={styles.loaderImage}
              priority
            />
            <div className={styles.loaderText}>Preparing for Launch...</div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className={styles.nav}>
        <div className={styles.navLogo}>PAWGCoin</div>
        
        {/* Desktop Links */}
        <div className={styles.navLinks}>
          <a href="#about" className={styles.navLink}>About</a>
          <a href="#how-to-buy" className={styles.navLink}>How to Buy</a>
          <a href="#tokenomics" className={styles.navLink}>Tokenomics</a>
          <a href="#roadmap" className={styles.navLink}>Roadmap</a>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className={styles.menuBtn} 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              className={styles.mobileMenu}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              <a href="#about" className={styles.navLink} onClick={() => setIsMobileMenuOpen(false)}>About</a>
              <a href="#how-to-buy" className={styles.navLink} onClick={() => setIsMobileMenuOpen(false)}>How to Buy</a>
              <a href="#tokenomics" className={styles.navLink} onClick={() => setIsMobileMenuOpen(false)}>Tokenomics</a>
              <a href="#roadmap" className={styles.navLink} onClick={() => setIsMobileMenuOpen(false)}>Roadmap</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero} id="home">
        <div className={styles.glow} />
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className={styles.title}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            PAWGCoin
          </motion.h1>
          <p className={styles.subtitle}>
            The thickest memecoin on the blockchain. Launching soon. Get ready to ride to the moon with the most robust community.
          </p>
          
          <motion.div 
            className={styles.caBoxWrapper}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className={styles.caBox}>
              <span className={styles.caLabel}>CA:</span> <span className={styles.caText} style={{ wordBreak: 'break-all', fontSize: '0.85em' }}>8ibhL5GsMSswnD8NSYQcPqKPj3UHkCYTafoDyyJVpump</span>
              <button onClick={copyToClipboard} className={styles.copyBtn} aria-label="Copy Contract Address">
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>
          </motion.div>

          <motion.div 
            className={styles.countdownContainer}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className={styles.countdownBox}>
              <span className={styles.countdownValue}>00</span>
              <span className={styles.countdownLabel}>Days</span>
            </div>
            <div className={styles.countdownBox}>
              <span className={styles.countdownValue}>00</span>
              <span className={styles.countdownLabel}>Hours</span>
            </div>
            <div className={styles.countdownBox}>
              <span className={styles.countdownValue}>00</span>
              <span className={styles.countdownLabel}>Mins</span>
            </div>
            <div className={styles.countdownBox}>
              <span className={styles.countdownValue}>00</span>
              <span className={styles.countdownLabel}>Secs</span>
            </div>
          </motion.div>

          <motion.div 
            className={styles.buttons}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <a href="https://t.me/officialPAWGcoin" target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnPrimary}`}>
              <FaTelegramPlane /> Join Telegram
            </a>
            <a href="https://x.com/pawgcoinup?s=21" target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnSecondary}`}>
              <FaXTwitter /> Follow on X
            </a>
          </motion.div>

          <motion.div
            className={styles.heroImageContainer}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 100 }}
          >
            <Image 
              src="/hero-image.png" 
              alt="PAWGCoin 3D Gold Coin" 
              width={800} 
              height={800} 
              className={styles.heroImage} 
              priority
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Marquee Section */}
      <div className={styles.marqueeContainer}>
        <div className={styles.marqueeContent}>
          {/* We repeat the items to ensure a seamless infinite scroll effect */}
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{display: 'flex', gap: '4rem'}}>
              <span className={styles.marqueeItem}>Raydium</span>
              <span className={styles.marqueeItem}>DexScreener</span>
              <span className={styles.marqueeItem}>CoinMarketCap</span>
              <span className={styles.marqueeItem}>CoinGecko</span>
              <span className={styles.marqueeItem}>Jupiter</span>
              <span className={styles.marqueeItem}>Phantom</span>
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section className={styles.section} id="about">
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Why <span>PAWG?</span>
        </motion.h2>
        <div className={styles.grid}>
          <motion.div 
            className={styles.card}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Users className={styles.cardIcon} />
            <h3 className={styles.cardTitle}>Massive Community</h3>
            <p>We are building a highly engaged, energetic community that doesn't skip leg day.</p>
          </motion.div>
          <motion.div 
            className={styles.card}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Rocket className={styles.cardIcon} />
            <h3 className={styles.cardTitle}>Fair Launch</h3>
            <p>No presale, no insider allocations. A perfectly balanced launch for everyone.</p>
          </motion.div>
          <motion.div 
            className={styles.card}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Shield className={styles.cardIcon} />
            <h3 className={styles.cardTitle}>Secure & Safe</h3>
            <p>Liquidity locked, contract audited. We ensure the ultimate safety for your bags.</p>
          </motion.div>
        </div>
      </section>

      {/* Tokenomics Section */}
      <section className={styles.section} id="tokenomics">
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Token<span>omics</span>
        </motion.h2>
        <motion.div 
          className={styles.tokenomicsList}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className={styles.tokenomicsItem}>
            <span className={styles.tokenLabel}>Total Supply:</span>
            <span className={styles.tokenValue}>1,000,000,000 PAWG</span>
          </div>
          <div className={styles.tokenomicsItem}>
            <span className={styles.tokenLabel}>Buy/Sell Tax:</span>
            <span className={styles.tokenValue}>0%</span>
          </div>
          <div className={styles.tokenomicsItem}>
            <span className={styles.tokenLabel}>Liquidity:</span>
            <span className={styles.tokenValue}>Burned</span>
          </div>
          <div className={styles.tokenomicsItem}>
            <span className={styles.tokenLabel}>Contract:</span>
            <span className={styles.tokenValue}>Renounced</span>
          </div>
        </motion.div>
      </section>

      {/* Roadmap Section */}
      <section className={styles.section} id="roadmap">
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Road<span>map</span>
        </motion.h2>
        <div className={styles.roadmapContainer}>
          <motion.div 
            className={styles.roadmapItem}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className={styles.phaseTitle}>Phase 1: The Awakening</h3>
            <ul className={styles.roadmapList}>
              <li>Community Building</li>
              <li>Website Launch</li>
              <li>Social Media Push</li>
            </ul>
          </motion.div>

          <motion.div 
            className={styles.roadmapItem}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className={styles.phaseTitle}>Phase 2: The Takeoff</h3>
            <ul className={styles.roadmapList}>
              <li>Token Fair Launch</li>
              <li>DEX Listings</li>
              <li>Initial Marketing Campaign</li>
            </ul>
          </motion.div>

          <motion.div 
            className={styles.roadmapItem}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className={styles.phaseTitle}>Phase 3: The Moon</h3>
            <ul className={styles.roadmapList}>
              <li>CEX Listings</li>
              <li>Major Partnerships</li>
              <li>Utility Announcements</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* How to Buy Section */}
      <section className={styles.section} id="how-to-buy">
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          How to <span>Buy</span>
        </motion.h2>
        <div className={styles.stepsGrid}>
          {[
            { step: 1, title: 'Create a Wallet', text: 'Download Phantom or your wallet of choice from the app store or Google Play store for free. Desktop users, download the Google Chrome extension by going to phantom.app.' },
            { step: 2, title: 'Get Some SOL', text: 'Have SOL in your wallet to switch to $PAWG. If you don’t have any SOL, you can buy directly on Phantom, transfer from another wallet, or buy on another exchange and send it to your wallet.' },
            { step: 3, title: 'Go to Raydium', text: 'Connect to Raydium.io. Go to raydium.io in google chrome or on the browser inside your Phantom app. Connect your wallet. Paste the $PAWG token address into Raydium, select PAWG, and confirm.' },
            { step: 4, title: 'Swap for $PAWG', text: 'Switch SOL for $PAWG. We have ZERO taxes so you don’t need to worry about buying with a specific slippage, although you may need to use slippage during times of market volatility.' },
          ].map((item, index) => (
            <motion.div 
              key={index}
              className={styles.stepCard}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={styles.stepNumber}>{item.step}</div>
              <h3 className={styles.stepTitle}>{item.title}</h3>
              <p className={styles.stepText}>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery / Memes Section */}
      <section className={styles.section} id="gallery">
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Meme <span>Gallery</span>
        </motion.h2>
        <div className={styles.galleryGrid}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <motion.div 
              key={item}
              className={styles.galleryItem}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <Image 
                src={`/meme${item}.png`} 
                alt={`PAWG Meme ${item}`} 
                fill 
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={styles.galleryImage}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.section} id="faq">
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          F.A.<span>Q</span>
        </motion.h2>
        <div className={styles.faqContainer}>
          {[
            { q: "What is PAWGCoin?", a: "PAWGCoin is the thickest, most robust memecoin on the Solana blockchain. We are building a high-energy community that loves gains and hates skipping leg day." },
            { q: "When is the launch?", a: "We are launching very soon. Make sure to join our Telegram and follow us on X to stay updated on the exact launch time." },
            { q: "Is the liquidity locked?", a: "Yes, 100% of the liquidity will be burned at launch and the contract will be renounced to ensure complete safety for our community." },
            { q: "How can I help the community?", a: "Create memes, raid posts on X, and stay active in the Telegram! A memecoin is only as strong as its community." }
          ].map((faq, index) => (
            <motion.div 
              key={index}
              className={`${styles.faqItem} ${openFaq === index ? styles.open : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className={styles.faqQuestion} onClick={() => toggleFaq(index)}>
                {faq.q}
                <ChevronDown className={styles.faqIcon} />
              </div>
              <div className={`${styles.faqAnswer} ${openFaq === index ? styles.open : ''}`}>
                {faq.a}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerLinks}>
          <a href="https://t.me/officialPAWGcoin" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
            <FaTelegramPlane />
          </a>
          <a href="https://x.com/pawgcoinup?s=21" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
            <FaXTwitter />
          </a>
        </div>
        <p>&copy; {new Date().getFullYear()} PAWGCoin. All rights reserved.</p>
      </footer>
    </main>
    </>
  );
}
