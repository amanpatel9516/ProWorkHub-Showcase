'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

const Hero3D = dynamic(() => import('@/components/landing/Hero3D'), {
  ssr: false,
  loading: () => <div className={styles.hero3dPlaceholder} />,
});

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export default function LandingPage() {
  return (
    <main className={styles.main}>
      {/* ===== HERO SECTION ===== */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <motion.div
              className={styles.heroText}
              initial="initial"
              animate="animate"
              variants={stagger}
            >
              <motion.div className={styles.heroBadge} variants={fadeInUp}>
                <span className={styles.heroBadgeDot} />
                Trusted by 500+ Students
              </motion.div>
              <motion.h1 className={styles.heroTitle} variants={fadeInUp}>
                Get Expert Help for
                <br />
                <span className="gradient-text">Your Projects</span>
              </motion.h1>
              <motion.p className={styles.heroSubtitle} variants={fadeInUp}>
                Submit your assignments, websites, portfolios, or any technical project.
                Our verified experts deliver high-quality, custom solutions on time.
              </motion.p>
              <motion.div className={styles.heroCTA} variants={fadeInUp}>
                <Link href="/register">
                  <Button variant="primary" size="lg">
                    Submit Your Project
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ marginLeft: '8px' }}>
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Button>
                </Link>
                <Link href="/#how-it-works">
                  <Button variant="outline" size="lg">See How It Works</Button>
                </Link>
              </motion.div>

              {/* Enhanced Premium Stats Card */}
              <motion.div className={`${styles.heroStats} ${styles.glassCard}`} variants={fadeInUp}>
                <div className={styles.stat}>
                  <span className={styles.statValue}>500+</span>
                  <span className={styles.statLabel}>Projects Delivered</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                  <span className={styles.statValue}>98%</span>
                  <span className={styles.statLabel}>Satisfaction Rate</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                  <span className={styles.statValue}>50+</span>
                  <span className={styles.statLabel}>Expert Freelancers</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className={styles.hero3dWrapper}>
            <div className={styles.hero3d}>
              <Hero3D />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className={styles.services} id="services">
        <div className="container">
          <motion.div
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className={styles.sectionTag}>What We Offer</span>
            <h2>Services Built for <span className="gradient-text">Students</span></h2>
            <p>From assignments to full-stack applications, we handle it all with precision.</p>
          </motion.div>

          <div className={styles.servicesGrid}>
            {[
              { icon: '📝', title: 'Assignments & Reports', desc: 'Academic papers, research reports, essays, and documentation with proper formatting.' },
              { icon: '🌐', title: 'Websites & Web Apps', desc: 'Custom responsive websites, landing pages, e-commerce stores, and full-stack web applications.' },
              { icon: '💼', title: 'Portfolio & Resume', desc: 'Professional portfolios, resume websites, and personal branding that makes you stand out.' },
              { icon: '📱', title: 'Mobile Applications', desc: 'Native and cross-platform mobile apps for iOS and Android with modern UI/UX.' },
              { icon: '🤖', title: 'AI & ML Projects', desc: 'Machine learning models, data analysis, NLP, computer vision, and AI-powered applications.' },
              { icon: '⚡', title: 'Quick Fixes & Debugging', desc: 'Code debugging, error fixing, performance optimization, and technical consultations.' },
            ].map((service, i) => (
              <motion.div
                key={i}
                className={`${styles.serviceCard} glass-card-interactive`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <span className={styles.serviceIcon}>{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className={styles.howItWorks} id="how-it-works">
        <div className="container">
          <motion.div
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className={styles.sectionTag}>Simple Process</span>
            <h2>How It <span className="gradient-text">Works</span></h2>
            <p>From submission to delivery in 4 simple steps.</p>
          </motion.div>

          <div className={styles.stepsGrid}>
            {[
              { step: '01', title: 'Submit Your Request', desc: 'Describe your project, set a budget, and upload any reference files. We\'ll review it within hours.', color: 'var(--accent-purple)' },
              { step: '02', title: 'Discuss & Finalize', desc: 'Chat with our team to negotiate pricing, clarify requirements, and agree on a timeline.', color: 'var(--accent-cyan)' },
              { step: '03', title: 'Expert Works On It', desc: 'A verified freelancer is assigned to your project. Track progress in real-time from your dashboard.', color: 'var(--success)' },
              { step: '04', title: 'Review & Receive', desc: 'Get your completed project, request revisions if needed, and approve the final delivery.', color: 'var(--warning)' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className={styles.stepCard}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <div className={styles.stepNumber} style={{ color: item.color }}>{item.step}</div>
                <div className={styles.stepContent}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                {i < 3 && <div className={styles.stepConnector} />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className={styles.cta}>
        <div className="container">
          <motion.div
            className={styles.ctaCard}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2>Ready to Get <span className="gradient-text">Started?</span></h2>
            <p>Submit your project in under 2 minutes. No upfront payment required.</p>
            <div className={styles.ctaButtons}>
              <Link href="/register">
                <Button variant="primary" size="lg">Get Started Free</Button>
              </Link>
              <Link href="/register?role=freelancer">
                <Button variant="outline" size="lg">Join as Freelancer</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <span className={styles.logoIcon}>◆</span>
              <span className={styles.logoText}><span className="gradient-text">ProWork</span>Hub</span>
              <p>Your all-in-one platform for academic and technical project outsourcing.</p>
            </div>
            <div className={styles.footerLinks}>
              <h4>Platform</h4>
              <Link href="/#services">Services</Link>
              <Link href="/#how-it-works">How It Works</Link>
              <Link href="/about">About Us</Link>
            </div>
            <div className={styles.footerLinks}>
              <h4>Support</h4>
              <Link href="/contact">Contact</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/terms">Terms</Link>
            </div>
            <div className={styles.footerLinks}>
              <h4>For Freelancers</h4>
              <Link href="/register?role=freelancer">Apply Now</Link>
              <Link href="/freelancer-guide">Guidelines</Link>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; {new Date().getFullYear()} ProWorkHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}