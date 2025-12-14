import React, { useState, useEffect } from 'react';

const TavernaAwards = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    
    const testimonialInterval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % 3);
    }, 5000);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(testimonialInterval);
    };
  }, []);

  const categories = [
    { id: 1, name: "Miglior Chatter", icon: "💬", description: "Il re della chat", gradient: "linear-gradient(135deg, #00d4aa 0%, #00a085 100%)" },
    { id: 2, name: "Il Più Simp", icon: "💘", description: "Donazioni infinite", gradient: "linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)" },
    { id: 3, name: "Il Più Simpatico", icon: "😂", description: "Sempre il buonumore", gradient: "linear-gradient(135deg, #ffd93d 0%, #f4a524 100%)" },
    { id: 4, name: "Miglior E-Girl", icon: "👑", description: "Queen della Taverna", gradient: "linear-gradient(135deg, #c084fc 0%, #9333ea 100%)" },
    { id: 5, name: "Toxic del Anno", icon: "☠️", description: "FF15 specialist", gradient: "linear-gradient(135deg, #ff4757 0%, #c0392b 100%)" },
    { id: 6, name: "Best Carry", icon: "⚔️", description: "1v9 every game", gradient: "linear-gradient(135deg, #00a8ff 0%, #0066cc 100%)" },
    { id: 7, name: "Feeder Leggendario", icon: "💀", description: "0/10 power spike", gradient: "linear-gradient(135deg, #747d8c 0%, #4a5568 100%)" },
    { id: 8, name: "Miglior Duo", icon: "🤝", description: "Synergy al 100%", gradient: "linear-gradient(135deg, #26de81 0%, #1a9f5c 100%)" },
    { id: 9, name: "Lurker dell'Anno", icon: "👀", description: "Online ma invisibile", gradient: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)" },
    { id: 10, name: "Miglior Clip", icon: "🎬", description: "Il play dell'anno", gradient: "linear-gradient(135deg, #f472b6 0%, #db2777 100%)" },
    { id: 11, name: "Tiltato Cronico", icon: "🤬", description: "Keyboard destroyer", gradient: "linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)" },
    { id: 12, name: "Miglior Streamer", icon: "📺", description: "Content creator top", gradient: "linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)" },
    { id: 13, name: "OTP dell'Anno", icon: "🎯", description: "1 milione di mastery", gradient: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)" },
    { id: 14, name: "Autofill King", icon: "🎲", description: "Main fill da sempre", gradient: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)" },
    { id: 15, name: "Shotcaller", icon: "🎙️", description: "Mente tattica", gradient: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)" },
    { id: 16, name: "Meme Lord", icon: "🐸", description: "Il più shitposter", gradient: "linear-gradient(135deg, #84cc16 0%, #65a30d 100%)" },
  ];

  const pastWinners = [
    { year: "2023", category: "Best Carry", winner: "xXDarkSlayerXx", avatar: "⚔️" },
    { year: "2023", category: "Miglior E-Girl", winner: "LunaKawaii", avatar: "👑" },
    { year: "2023", category: "Toxic del Anno", winner: "FF15Andy", avatar: "☠️" },
    { year: "2022", category: "Miglior Chatter", winner: "ChatWarrior99", avatar: "💬" },
    { year: "2022", category: "Simp Supreme", winner: "DonationKing", avatar: "💘" },
    { year: "2022", category: "Feeder Leggendario", winner: "0and10", avatar: "💀" },
  ];

  const testimonials = [
    { text: "Vincere il Toxic del Anno è stato il momento più alto della mia carriera", author: "FF15Andy", role: "Vincitore 2023" },
    { text: "La Taverna è casa. Qui ho trovato amici veri e tante ranked perse insieme", author: "LunaKawaii", role: "Member dal 2021" },
    { text: "Non pensavo che shitpostare 24/7 mi avrebbe portato a qualcosa nella vita", author: "MemeSupreme", role: "Meme Lord 2022" },
  ];

  const ranks = [
    { tier: "CHALLENGER", members: 3, color: "#f0e6d2" },
    { tier: "GRANDMASTER", members: 12, color: "#ef4444" },
    { tier: "MASTER", members: 28, color: "#a855f7" },
    { tier: "DIAMOND", members: 67, color: "#3b82f6" },
    { tier: "EMERALD", members: 124, color: "#22c55e" },
    { tier: "PLATINUM", members: 89, color: "#14b8a6" },
    { tier: "GOLD", members: 156, color: "#ffd93d" },
  ];

  return (
    <div style={styles.container}>
      {/* Animated Background */}
      <div style={styles.bgGradient} />
      <div style={{...styles.bgOrb, ...styles.orb1, transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.05}px)`}} />
      <div style={{...styles.bgOrb, ...styles.orb2, transform: `translate(${-scrollY * 0.08}px, ${scrollY * 0.03}px)`}} />
      <div style={{...styles.bgOrb, ...styles.orb3, transform: `translate(${scrollY * 0.05}px, ${-scrollY * 0.02}px)`}} />
      
      {/* Snow Particles */}
      <div style={styles.snowContainer}>
        {[...Array(40)].map((_, i) => (
          <div key={i} style={{
            ...styles.snowParticle,
            left: `${(i * 2.5) % 100}%`,
            animationDelay: `${i * 0.25}s`,
            animationDuration: `${8 + (i % 5) * 2}s`,
          }} />
        ))}
      </div>

      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.navContent}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>🍺</span>
            <span style={styles.logoText}>LA TAVERNA</span>
          </div>
          <div style={styles.navLinks}>
            <a href="#categorie" style={styles.navLink}>Categorie</a>
            <a href="#albo" style={styles.navLink}>Albo d'Oro</a>
            <a href="#community" style={styles.navLink}>Community</a>
            <a href="#vota" style={styles.navLink}>Vota</a>
            <a href="https://discord.gg" style={styles.discordBtn}>
              <svg style={styles.discordSvg} viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              Unisciti
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header style={styles.hero}>
        <div style={{...styles.heroContent, opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(30px)'}}>
          <div style={styles.badge}>
            <span style={styles.badgeDot} />
            EVENTO LIVE • NATALE 2024
          </div>
          <h1 style={styles.heroTitle}>
            <span style={styles.titleAccent}>TAVERNA</span>
            <br />
            AWARDS 2024
          </h1>
          <p style={styles.heroSubtitle}>
            È arrivato il momento di incoronare i campioni della nostra community.
            <br />Vota i tuoi preferiti e celebra insieme a noi!
          </p>
          <div style={styles.heroActions}>
            <button style={styles.primaryBtn}>
              🗳️ Vota Ora
            </button>
            <button style={styles.secondaryBtn}>
              📜 Regolamento
            </button>
          </div>
        </div>
        
        {/* Hero Stats Cards */}
        <div style={styles.heroStatsGrid}>
          <div style={styles.heroStatCard}>
            <div style={styles.heroStatIcon}>👥</div>
            <div style={styles.heroStatValue}>500+</div>
            <div style={styles.heroStatLabel}>Members Attivi</div>
          </div>
          <div style={styles.heroStatCard}>
            <div style={styles.heroStatIcon}>🏆</div>
            <div style={styles.heroStatValue}>16</div>
            <div style={styles.heroStatLabel}>Categorie</div>
          </div>
          <div style={styles.heroStatCard}>
            <div style={styles.heroStatIcon}>🗳️</div>
            <div style={styles.heroStatValue}>2.4K</div>
            <div style={styles.heroStatLabel}>Voti Totali</div>
          </div>
          <div style={styles.heroStatCard}>
            <div style={styles.heroStatIcon}>📅</div>
            <div style={styles.heroStatValue}>3°</div>
            <div style={styles.heroStatLabel}>Edizione</div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div style={styles.heroDecor}>
          <div style={styles.christmasTree}>🎄</div>
          <div style={styles.christmasGift}>🎁</div>
          <div style={styles.christmasStar}>⭐</div>
          <div style={styles.christmasBell}>🔔</div>
        </div>
      </header>

      {/* Marquee Banner */}
      <div style={styles.marqueeBanner}>
        <div style={styles.marqueeContent}>
          {[...Array(3)].map((_, i) => (
            <span key={i} style={styles.marqueeText}>
              🎄 VOTAZIONI APERTE • 🏆 16 CATEGORIE • ⭐ PREMI ESCLUSIVI • 🎁 GIVEAWAY NATALIZIO • 📺 LIVE IL 24 DICEMBRE • 
            </span>
          ))}
        </div>
      </div>

      {/* Categories Section */}
      <section id="categorie" style={styles.categoriesSection}>
        <div style={styles.sectionHeader}>
          <span style={styles.sectionTag}>LE CATEGORIE</span>
          <h2 style={styles.sectionTitle}>Chi vincerà quest'anno?</h2>
          <p style={styles.sectionSubtitle}>16 categorie, 16 vincitori. Clicca per votare il tuo campione.</p>
        </div>
        
        <div style={styles.categoriesGrid}>
          {categories.map((cat, index) => (
            <div
              key={cat.id}
              style={{
                ...styles.categoryCard,
                animationDelay: `${index * 0.05}s`,
                transform: activeCategory === cat.id ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
              }}
              onMouseEnter={() => setActiveCategory(cat.id)}
              onMouseLeave={() => setActiveCategory(null)}
            >
              <div style={{...styles.cardGlow, background: cat.gradient, opacity: activeCategory === cat.id ? 0.25 : 0}} />
              <div style={{...styles.categoryIconWrapper, background: cat.gradient}}>
                <span style={styles.categoryIcon}>{cat.icon}</span>
              </div>
              <h3 style={styles.categoryName}>{cat.name}</h3>
              <p style={styles.categoryDesc}>{cat.description}</p>
              <div style={{...styles.categoryBar, background: cat.gradient}} />
              <button style={{...styles.voteCardBtn, background: activeCategory === cat.id ? cat.gradient : 'rgba(255,255,255,0.08)'}}>
                Vota →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Hall of Fame Section */}
      <section id="albo" style={styles.hallOfFameSection}>
        <div style={styles.sectionHeader}>
          <span style={styles.sectionTag}>ALBO D'ORO</span>
          <h2 style={styles.sectionTitle}>I Vincitori del Passato</h2>
          <p style={styles.sectionSubtitle}>Le leggende che hanno fatto la storia della Taverna</p>
        </div>
        
        <div style={styles.winnersGrid}>
          {pastWinners.map((winner, index) => (
            <div key={index} style={styles.winnerCard}>
              <div style={styles.winnerYear}>{winner.year}</div>
              <div style={styles.winnerAvatar}>{winner.avatar}</div>
              <div style={styles.winnerInfo}>
                <div style={styles.winnerName}>{winner.winner}</div>
                <div style={styles.winnerCategory}>{winner.category}</div>
              </div>
              <div style={styles.winnerTrophy}>🏆</div>
            </div>
          ))}
        </div>
      </section>

      {/* Community Stats Section */}
      <section id="community" style={styles.communitySection}>
        <div style={styles.communityGrid}>
          {/* Left: Rank Distribution */}
          <div style={styles.rankCard}>
            <h3 style={styles.rankTitle}>
              <span style={styles.rankIcon}>📊</span>
              Distribuzione Rank
            </h3>
            <p style={styles.rankSubtitle}>I rank della nostra community</p>
            <div style={styles.rankBars}>
              {ranks.map((rank, index) => (
                <div key={index} style={styles.rankRow}>
                  <div style={styles.rankLabel}>
                    <span style={{...styles.rankTier, color: rank.color}}>{rank.tier}</span>
                    <span style={styles.rankCount}>{rank.members}</span>
                  </div>
                  <div style={styles.rankBarBg}>
                    <div style={{
                      ...styles.rankBarFill,
                      width: `${(rank.members / 156) * 100}%`,
                      background: rank.color,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Testimonials */}
          <div style={styles.testimonialCard}>
            <h3 style={styles.testimonialTitle}>
              <span style={styles.testimonialIcon}>💬</span>
              Cosa Dicono di Noi
            </h3>
            <div style={styles.testimonialSlider}>
              {testimonials.map((t, index) => (
                <div 
                  key={index} 
                  style={{
                    ...styles.testimonialSlide,
                    opacity: activeTestimonial === index ? 1 : 0,
                    transform: activeTestimonial === index ? 'translateX(0)' : 'translateX(20px)',
                  }}
                >
                  <p style={styles.testimonialText}>"{t.text}"</p>
                  <div style={styles.testimonialAuthor}>
                    <div style={styles.authorAvatar}>
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <div style={styles.authorName}>{t.author}</div>
                      <div style={styles.authorRole}>{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={styles.testimonialDots}>
              {testimonials.map((_, index) => (
                <div 
                  key={index}
                  style={{
                    ...styles.dot,
                    background: activeTestimonial === index ? '#c8aa6e' : 'rgba(255,255,255,0.2)',
                  }}
                  onClick={() => setActiveTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How to Vote Section */}
      <section style={styles.howToSection}>
        <div style={styles.sectionHeader}>
          <span style={styles.sectionTag}>COME FUNZIONA</span>
          <h2 style={styles.sectionTitle}>Partecipare è Semplice</h2>
        </div>
        
        <div style={styles.stepsGrid}>
          <div style={styles.stepCard}>
            <div style={styles.stepNumber}>01</div>
            <div style={styles.stepIcon}>🔗</div>
            <h4 style={styles.stepTitle}>Unisciti al Server</h4>
            <p style={styles.stepDesc}>Entra nel Discord de La Taverna e verifica il tuo account</p>
          </div>
          <div style={styles.stepArrow}>→</div>
          <div style={styles.stepCard}>
            <div style={styles.stepNumber}>02</div>
            <div style={styles.stepIcon}>📝</div>
            <h4 style={styles.stepTitle}>Scegli i Candidati</h4>
            <p style={styles.stepDesc}>Nomina i tuoi preferiti per ogni categoria nel canale dedicato</p>
          </div>
          <div style={styles.stepArrow}>→</div>
          <div style={styles.stepCard}>
            <div style={styles.stepNumber}>03</div>
            <div style={styles.stepIcon}>🗳️</div>
            <h4 style={styles.stepTitle}>Vota</h4>
            <p style={styles.stepDesc}>Esprimi il tuo voto attraverso le reaction o il bot ufficiale</p>
          </div>
          <div style={styles.stepArrow}>→</div>
          <div style={styles.stepCard}>
            <div style={styles.stepNumber}>04</div>
            <div style={styles.stepIcon}>🎉</div>
            <h4 style={styles.stepTitle}>Celebra</h4>
            <p style={styles.stepDesc}>Partecipa alla live del 24 Dicembre per scoprire i vincitori</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="vota" style={styles.ctaSection}>
        <div style={styles.ctaCard}>
          <div style={styles.ctaGlow} />
          <div style={styles.ctaContent}>
            <div style={styles.ctaIconRow}>
              <span style={styles.ctaEmoji}>🎄</span>
              <span style={styles.ctaEmoji}>🏆</span>
              <span style={styles.ctaEmoji}>🎁</span>
            </div>
            <h2 style={styles.ctaTitle}>Le votazioni sono aperte!</h2>
            <p style={styles.ctaText}>
              Hai tempo fino al 24 Dicembre per esprimere il tuo voto.
              <br />I vincitori saranno annunciati durante la live di Natale!
            </p>
            <div style={styles.ctaTimer}>
              <div style={styles.timerBlock}>
                <span style={styles.timerValue}>10</span>
                <span style={styles.timerLabel}>Giorni</span>
              </div>
              <span style={styles.timerSep}>:</span>
              <div style={styles.timerBlock}>
                <span style={styles.timerValue}>14</span>
                <span style={styles.timerLabel}>Ore</span>
              </div>
              <span style={styles.timerSep}>:</span>
              <div style={styles.timerBlock}>
                <span style={styles.timerValue}>32</span>
                <span style={styles.timerLabel}>Min</span>
              </div>
            </div>
            <div style={styles.ctaButtons}>
              <button style={styles.ctaBtn}>
                Vai alle votazioni
                <span style={styles.ctaBtnArrow}>→</span>
              </button>
              <button style={styles.ctaBtnSecondary}>
                📺 Info sulla Live
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Prizes Section */}
      <section style={styles.prizesSection}>
        <div style={styles.sectionHeader}>
          <span style={styles.sectionTag}>PREMI</span>
          <h2 style={styles.sectionTitle}>Cosa Vincono i Campioni?</h2>
        </div>
        
        <div style={styles.prizesGrid}>
          <div style={styles.prizeCard}>
            <div style={styles.prizeIcon}>🥇</div>
            <h4 style={styles.prizeTitle}>Ruolo Esclusivo</h4>
            <p style={styles.prizeDesc}>Un ruolo dorato unico su Discord per tutto il 2025</p>
          </div>
          <div style={styles.prizeCard}>
            <div style={styles.prizeIcon}>🎨</div>
            <h4 style={styles.prizeTitle}>Emote Personalizzata</h4>
            <p style={styles.prizeDesc}>La tua faccia diventa un'emote del server</p>
          </div>
          <div style={styles.prizeCard}>
            <div style={styles.prizeIcon}>🎮</div>
            <h4 style={styles.prizeTitle}>RP in Regalo</h4>
            <p style={styles.prizeDesc}>Riot Points per i vincitori delle categorie principali</p>
          </div>
          <div style={styles.prizeCard}>
            <div style={styles.prizeIcon}>📜</div>
            <h4 style={styles.prizeTitle}>Hall of Fame</h4>
            <p style={styles.prizeDesc}>Il tuo nome immortalato nell'albo d'oro della Taverna</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerMain}>
            <div style={styles.footerBrand}>
              <span style={styles.footerLogo}>🍺 LA TAVERNA</span>
              <p style={styles.footerDesc}>
                La community italiana di League of Legends più accogliente del web. Dal 2021 insieme per vincere, perdere, e soprattutto flammeare.
              </p>
              <div style={styles.footerSocials}>
                <a href="#" style={styles.socialLink}>Discord</a>
                <a href="#" style={styles.socialLink}>Twitter</a>
                <a href="#" style={styles.socialLink}>Instagram</a>
                <a href="#" style={styles.socialLink}>Twitch</a>
              </div>
            </div>
            <div style={styles.footerLinksGrid}>
              <div style={styles.footerLinkColumn}>
                <h5 style={styles.footerLinkTitle}>Taverna</h5>
                <a href="#" style={styles.footerLink}>Chi Siamo</a>
                <a href="#" style={styles.footerLink}>Regolamento</a>
                <a href="#" style={styles.footerLink}>Staff</a>
                <a href="#" style={styles.footerLink}>FAQ</a>
              </div>
              <div style={styles.footerLinkColumn}>
                <h5 style={styles.footerLinkTitle}>Awards</h5>
                <a href="#" style={styles.footerLink}>Categorie</a>
                <a href="#" style={styles.footerLink}>Albo d'Oro</a>
                <a href="#" style={styles.footerLink}>Come Votare</a>
                <a href="#" style={styles.footerLink}>Premi</a>
              </div>
              <div style={styles.footerLinkColumn}>
                <h5 style={styles.footerLinkTitle}>Community</h5>
                <a href="#" style={styles.footerLink}>Eventi</a>
                <a href="#" style={styles.footerLink}>Tornei</a>
                <a href="#" style={styles.footerLink}>Clash</a>
                <a href="#" style={styles.footerLink}>Flex Queue</a>
              </div>
            </div>
          </div>
          <div style={styles.footerBottom}>
            <span>© 2024 La Taverna Awards. Made with 💚 for the community</span>
            <span style={styles.footerDisclaimer}>Non affiliato con Riot Games</span>
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-5deg); }
        }
        
        @keyframes snow {
          0% { transform: translateY(-10px) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh) translateX(20px); opacity: 0; }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(200, 170, 110, 0.3); }
          50% { box-shadow: 0 0 40px rgba(200, 170, 110, 0.6); }
        }
        
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#0a0e17',
    fontFamily: "'Inter', -apple-system, sans-serif",
    color: '#e4e4e7',
    position: 'relative',
    overflow: 'hidden',
  },
  
  bgGradient: {
    position: 'fixed',
    inset: 0,
    background: `
      radial-gradient(ellipse 80% 50% at 50% -20%, rgba(120, 90, 40, 0.15) 0%, transparent 50%),
      radial-gradient(ellipse 60% 40% at 100% 0%, rgba(139, 0, 0, 0.1) 0%, transparent 50%),
      radial-gradient(ellipse 60% 40% at 0% 100%, rgba(0, 100, 0, 0.1) 0%, transparent 50%),
      linear-gradient(180deg, #0a0e17 0%, #0d1321 50%, #0a0e17 100%)
    `,
    zIndex: 0,
  },
  
  bgOrb: {
    position: 'fixed',
    borderRadius: '50%',
    filter: 'blur(80px)',
    zIndex: 0,
    transition: 'transform 0.1s ease-out',
  },
  
  orb1: {
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(200, 170, 110, 0.08) 0%, transparent 70%)',
    top: '-200px',
    right: '-200px',
  },
  
  orb2: {
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(34, 139, 34, 0.06) 0%, transparent 70%)',
    bottom: '0',
    left: '-100px',
  },
  
  orb3: {
    width: '400px',
    height: '400px',
    background: 'radial-gradient(circle, rgba(139, 0, 0, 0.05) 0%, transparent 70%)',
    top: '50%',
    right: '10%',
  },
  
  snowContainer: {
    position: 'fixed',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 1,
  },
  
  snowParticle: {
    position: 'absolute',
    top: '-10px',
    width: '4px',
    height: '4px',
    background: 'white',
    borderRadius: '50%',
    animation: 'snow linear infinite',
    opacity: 0.6,
    boxShadow: '0 0 6px rgba(255,255,255,0.8)',
  },
  
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    padding: '16px 24px',
    background: 'rgba(10, 14, 23, 0.85)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  },
  
  navContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  
  logoIcon: {
    fontSize: '28px',
  },
  
  logoText: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 700,
    fontSize: '18px',
    letterSpacing: '-0.02em',
    background: 'linear-gradient(135deg, #c8aa6e 0%, #f0e6d2 50%, #c8aa6e 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '28px',
  },
  
  navLink: {
    color: '#a1a1aa',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: 500,
    transition: 'color 0.2s',
  },
  
  discordBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 20px',
    background: '#5865F2',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '14px',
    fontWeight: 600,
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  
  discordSvg: {
    width: '18px',
    height: '18px',
  },
  
  hero: {
    position: 'relative',
    zIndex: 10,
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '120px 24px 60px',
    textAlign: 'center',
  },
  
  heroContent: {
    maxWidth: '800px',
    transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
    marginBottom: '50px',
  },
  
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    background: 'rgba(34, 197, 94, 0.1)',
    border: '1px solid rgba(34, 197, 94, 0.3)',
    borderRadius: '100px',
    fontSize: '12px',
    fontWeight: 600,
    color: '#22c55e',
    marginBottom: '24px',
    letterSpacing: '0.05em',
  },
  
  badgeDot: {
    width: '6px',
    height: '6px',
    background: '#22c55e',
    borderRadius: '50%',
    animation: 'pulse 2s infinite',
  },
  
  heroTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 'clamp(48px, 10vw, 80px)',
    fontWeight: 700,
    lineHeight: 1,
    letterSpacing: '-0.03em',
    marginBottom: '24px',
  },
  
  titleAccent: {
    background: 'linear-gradient(135deg, #c8aa6e 0%, #f0e6d2 30%, #c8aa6e 60%, #785a28 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'inline-block',
  },
  
  heroSubtitle: {
    fontSize: '18px',
    color: '#71717a',
    lineHeight: 1.6,
    marginBottom: '40px',
  },
  
  heroActions: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  
  primaryBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '16px 32px',
    background: 'linear-gradient(135deg, #c8aa6e 0%, #a08050 100%)',
    border: 'none',
    borderRadius: '12px',
    color: '#0a0e17',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s',
    boxShadow: '0 4px 20px rgba(200, 170, 110, 0.3)',
  },
  
  secondaryBtn: {
    padding: '16px 32px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    color: '#e4e4e7',
    fontSize: '16px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  
  heroStatsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '16px',
    maxWidth: '800px',
    width: '100%',
  },
  
  heroStatCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '16px',
    padding: '24px 16px',
    textAlign: 'center',
  },
  
  heroStatIcon: {
    fontSize: '28px',
    marginBottom: '12px',
  },
  
  heroStatValue: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '28px',
    fontWeight: 700,
    color: '#f4f4f5',
    marginBottom: '4px',
  },
  
  heroStatLabel: {
    fontSize: '12px',
    color: '#71717a',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  
  heroDecor: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    overflow: 'hidden',
  },
  
  christmasTree: {
    position: 'absolute',
    fontSize: '50px',
    top: '15%',
    left: '8%',
    animation: 'float 6s ease-in-out infinite',
    opacity: 0.5,
  },
  
  christmasGift: {
    position: 'absolute',
    fontSize: '40px',
    bottom: '25%',
    right: '8%',
    animation: 'float2 5s ease-in-out infinite',
    opacity: 0.5,
  },
  
  christmasStar: {
    position: 'absolute',
    fontSize: '35px',
    top: '25%',
    right: '15%',
    animation: 'float 7s ease-in-out infinite',
    animationDelay: '-2s',
    opacity: 0.4,
  },
  
  christmasBell: {
    position: 'absolute',
    fontSize: '35px',
    bottom: '30%',
    left: '12%',
    animation: 'float2 6s ease-in-out infinite',
    animationDelay: '-1s',
    opacity: 0.4,
  },
  
  marqueeBanner: {
    position: 'relative',
    zIndex: 10,
    background: 'linear-gradient(90deg, rgba(200, 170, 110, 0.1) 0%, rgba(200, 170, 110, 0.2) 50%, rgba(200, 170, 110, 0.1) 100%)',
    borderTop: '1px solid rgba(200, 170, 110, 0.2)',
    borderBottom: '1px solid rgba(200, 170, 110, 0.2)',
    padding: '14px 0',
    overflow: 'hidden',
  },
  
  marqueeContent: {
    display: 'flex',
    animation: 'marquee 20s linear infinite',
    whiteSpace: 'nowrap',
  },
  
  marqueeText: {
    color: '#c8aa6e',
    fontSize: '14px',
    fontWeight: 600,
    letterSpacing: '0.05em',
    paddingRight: '50px',
  },
  
  categoriesSection: {
    position: 'relative',
    zIndex: 10,
    padding: '100px 24px',
  },
  
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '60px',
  },
  
  sectionTag: {
    display: 'inline-block',
    padding: '6px 12px',
    background: 'rgba(200, 170, 110, 0.1)',
    border: '1px solid rgba(200, 170, 110, 0.2)',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: 600,
    color: '#c8aa6e',
    letterSpacing: '0.1em',
    marginBottom: '16px',
  },
  
  sectionTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 'clamp(32px, 5vw, 48px)',
    fontWeight: 700,
    marginBottom: '12px',
    letterSpacing: '-0.02em',
  },
  
  sectionSubtitle: {
    fontSize: '16px',
    color: '#71717a',
  },
  
  categoriesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '16px',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  
  categoryCard: {
    position: 'relative',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '16px',
    padding: '24px',
    cursor: 'pointer',
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    overflow: 'hidden',
    animation: 'slideUp 0.6s ease forwards',
    opacity: 0,
  },
  
  cardGlow: {
    position: 'absolute',
    inset: 0,
    transition: 'opacity 0.4s',
    borderRadius: '16px',
  },
  
  categoryIconWrapper: {
    width: '52px',
    height: '52px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
    position: 'relative',
    zIndex: 1,
  },
  
  categoryIcon: {
    fontSize: '24px',
  },
  
  categoryName: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '18px',
    fontWeight: 600,
    marginBottom: '6px',
    position: 'relative',
    zIndex: 1,
  },
  
  categoryDesc: {
    fontSize: '13px',
    color: '#71717a',
    marginBottom: '16px',
    position: 'relative',
    zIndex: 1,
  },
  
  categoryBar: {
    height: '3px',
    borderRadius: '2px',
    marginBottom: '14px',
    opacity: 0.6,
  },
  
  voteCardBtn: {
    width: '100%',
    padding: '10px',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s',
    position: 'relative',
    zIndex: 1,
  },
  
  hallOfFameSection: {
    position: 'relative',
    zIndex: 10,
    padding: '80px 24px 100px',
    background: 'linear-gradient(180deg, transparent 0%, rgba(200, 170, 110, 0.03) 50%, transparent 100%)',
  },
  
  winnersGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '16px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  
  winnerCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '12px',
    padding: '20px',
    position: 'relative',
  },
  
  winnerYear: {
    position: 'absolute',
    top: '8px',
    right: '12px',
    fontSize: '11px',
    color: '#52525b',
    fontWeight: 600,
  },
  
  winnerAvatar: {
    width: '50px',
    height: '50px',
    borderRadius: '12px',
    background: 'rgba(200, 170, 110, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
  },
  
  winnerInfo: {
    flex: 1,
  },
  
  winnerName: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '16px',
    fontWeight: 600,
    marginBottom: '4px',
  },
  
  winnerCategory: {
    fontSize: '13px',
    color: '#71717a',
  },
  
  winnerTrophy: {
    fontSize: '24px',
  },
  
  communitySection: {
    position: 'relative',
    zIndex: 10,
    padding: '80px 24px',
  },
  
  communityGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '24px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  
  rankCard: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '20px',
    padding: '32px',
  },
  
  rankTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '20px',
    fontWeight: 600,
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  
  rankIcon: {
    fontSize: '24px',
  },
  
  rankSubtitle: {
    fontSize: '14px',
    color: '#71717a',
    marginBottom: '24px',
  },
  
  rankBars: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  
  rankRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  
  rankLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  rankTier: {
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.05em',
  },
  
  rankCount: {
    fontSize: '12px',
    color: '#71717a',
  },
  
  rankBarBg: {
    height: '8px',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  
  rankBarFill: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 1s ease',
  },
  
  testimonialCard: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '20px',
    padding: '32px',
    position: 'relative',
    overflow: 'hidden',
    minHeight: '300px',
  },
  
  testimonialTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '20px',
    fontWeight: 600,
    marginBottom: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  
  testimonialIcon: {
    fontSize: '24px',
  },
  
  testimonialSlider: {
    position: 'relative',
    height: '160px',
  },
  
  testimonialSlide: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    transition: 'all 0.5s ease',
  },
  
  testimonialText: {
    fontSize: '18px',
    lineHeight: 1.6,
    color: '#a1a1aa',
    marginBottom: '20px',
    fontStyle: 'italic',
  },
  
  testimonialAuthor: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  
  authorAvatar: {
    width: '44px',
    height: '44px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #c8aa6e 0%, #a08050 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    fontWeight: 700,
    color: '#0a0e17',
  },
  
  authorName: {
    fontWeight: 600,
    fontSize: '15px',
  },
  
  authorRole: {
    fontSize: '13px',
    color: '#71717a',
  },
  
  testimonialDots: {
    display: 'flex',
    gap: '8px',
    marginTop: '20px',
  },
  
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
  
  howToSection: {
    position: 'relative',
    zIndex: 10,
    padding: '80px 24px 100px',
  },
  
  stepsGrid: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    maxWidth: '1200px',
    margin: '0 auto',
    flexWrap: 'wrap',
  },
  
  stepCard: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '16px',
    padding: '28px',
    textAlign: 'center',
    width: '220px',
    position: 'relative',
  },
  
  stepNumber: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    fontSize: '11px',
    color: '#c8aa6e',
    fontWeight: 700,
  },
  
  stepIcon: {
    fontSize: '36px',
    marginBottom: '16px',
  },
  
  stepTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '16px',
    fontWeight: 600,
    marginBottom: '8px',
  },
  
  stepDesc: {
    fontSize: '13px',
    color: '#71717a',
    lineHeight: 1.5,
  },
  
  stepArrow: {
    fontSize: '24px',
    color: '#52525b',
  },
  
  ctaSection: {
    position: 'relative',
    zIndex: 10,
    padding: '40px 24px 100px',
  },
  
  ctaCard: {
    maxWidth: '800px',
    margin: '0 auto',
    position: 'relative',
    background: 'linear-gradient(135deg, rgba(34, 139, 34, 0.1) 0%, rgba(139, 0, 0, 0.1) 100%)',
    border: '1px solid rgba(200, 170, 110, 0.2)',
    borderRadius: '24px',
    padding: '60px 40px',
    overflow: 'hidden',
  },
  
  ctaGlow: {
    position: 'absolute',
    top: '-50%',
    left: '-50%',
    width: '200%',
    height: '200%',
    background: 'radial-gradient(circle at center, rgba(200, 170, 110, 0.1) 0%, transparent 50%)',
    animation: 'glow 4s ease-in-out infinite',
  },
  
  ctaContent: {
    position: 'relative',
    zIndex: 1,
    textAlign: 'center',
  },
  
  ctaIconRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    marginBottom: '20px',
  },
  
  ctaEmoji: {
    fontSize: '36px',
  },
  
  ctaTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '32px',
    fontWeight: 700,
    marginBottom: '16px',
    letterSpacing: '-0.02em',
  },
  
  ctaText: {
    fontSize: '16px',
    color: '#a1a1aa',
    lineHeight: 1.6,
    marginBottom: '32px',
  },
  
  ctaTimer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    marginBottom: '32px',
  },
  
  timerBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '16px 24px',
    background: 'rgba(0,0,0,0.3)',
    borderRadius: '12px',
    minWidth: '80px',
  },
  
  timerValue: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '32px',
    fontWeight: 700,
    color: '#c8aa6e',
  },
  
  timerLabel: {
    fontSize: '12px',
    color: '#71717a',
    marginTop: '4px',
  },
  
  timerSep: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '32px',
    fontWeight: 700,
    color: '#52525b',
  },
  
  ctaButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  
  ctaBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '18px 40px',
    background: 'linear-gradient(135deg, #c8aa6e 0%, #a08050 100%)',
    border: 'none',
    borderRadius: '12px',
    color: '#0a0e17',
    fontSize: '16px',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'all 0.3s',
    boxShadow: '0 8px 30px rgba(200, 170, 110, 0.3)',
  },
  
  ctaBtnSecondary: {
    padding: '18px 32px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    color: '#e4e4e7',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  
  ctaBtnArrow: {
    transition: 'transform 0.3s',
  },
  
  prizesSection: {
    position: 'relative',
    zIndex: 10,
    padding: '80px 24px 100px',
  },
  
  prizesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    maxWidth: '1100px',
    margin: '0 auto',
  },
  
  prizeCard: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '16px',
    padding: '28px',
    textAlign: 'center',
  },
  
  prizeIcon: {
    fontSize: '40px',
    marginBottom: '16px',
  },
  
  prizeTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '18px',
    fontWeight: 600,
    marginBottom: '8px',
  },
  
  prizeDesc: {
    fontSize: '14px',
    color: '#71717a',
    lineHeight: 1.5,
  },
  
  footer: {
    position: 'relative',
    zIndex: 10,
    borderTop: '1px solid rgba(255,255,255,0.05)',
    background: 'rgba(0,0,0,0.3)',
  },
  
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '60px 24px 30px',
  },
  
  footerMain: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 2fr',
    gap: '60px',
    marginBottom: '40px',
  },
  
  footerBrand: {
    maxWidth: '350px',
  },
  
  footerLogo: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '20px',
    fontWeight: 700,
    color: '#c8aa6e',
    marginBottom: '16px',
    display: 'block',
  },
  
  footerDesc: {
    fontSize: '14px',
    color: '#71717a',
    lineHeight: 1.6,
    marginBottom: '20px',
  },
  
  footerSocials: {
    display: 'flex',
    gap: '16px',
  },
  
  socialLink: {
    color: '#a1a1aa',
    textDecoration: 'none',
    fontSize: '13px',
    fontWeight: 500,
    transition: 'color 0.2s',
  },
  
  footerLinksGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '40px',
  },
  
  footerLinkColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  
  footerLinkTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '14px',
    fontWeight: 600,
    color: '#e4e4e7',
    marginBottom: '4px',
  },
  
  footerLink: {
    color: '#71717a',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'color 0.2s',
  },
  
  footerBottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '30px',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    fontSize: '13px',
    color: '#52525b',
    flexWrap: 'wrap',
    gap: '16px',
  },
  
  footerDisclaimer: {
    fontSize: '12px',
  },
};

export default TavernaAwards;
