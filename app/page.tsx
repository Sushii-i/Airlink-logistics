'use client';

import { useEffect, useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={styles.container}>
      {/* Particle background */}
      <div id="particles" className={styles.particles}></div>

      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navContent}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>✈</span>
            <span className={styles.logoText}>AirLink</span>
          </div>
          <div className={styles.navLinks}>
            <a href="#features" className={styles.navLink}>技术</a>
            <a href="#showcase" className={styles.navLink}>展示</a>
            <a href="#stats" className={styles.navLink}>数据</a>
            <a href="#contact" className={styles.navLink}>联系</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={`${styles.heroTitle} text-glow-cyan`}>
              Revolutionizing<br />Aviation Logistics
            </h1>
            <p className={styles.heroSubtitle}>
              AI 智能监控 + 区块链追踪<br />
              实时掌握全球每一件货物
            </p>
            <div className={styles.heroCTA}>
              <button className={`${styles.ctaButton} ${styles.ctaPrimary}`}>
                开始体验
              </button>
              <button className={`${styles.ctaButton} ${styles.ctaSecondary}`}>
                了解更多
              </button>
            </div>
          </div>

          {/* Animated background lines */}
          <div className={styles.heroVisuals}>
            <svg className={styles.heroSvg} viewBox="0 0 500 500" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00d9ff" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#0099cc" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#ffd700" stopOpacity="0.3" />
                </linearGradient>
              </defs>

              {/* Flowing lines */}
              <path
                className={styles.animatedLine}
                d="M 50,250 Q 150,100 250,150 T 450,250"
                stroke="url(#lineGradient)"
                strokeWidth="3"
                fill="none"
                strokeDasharray="1000"
                strokeDashoffset="1000"
              />
              <path
                className={styles.animatedLine}
                d="M 50,300 Q 150,400 250,350 T 450,300"
                stroke="url(#lineGradient)"
                strokeWidth="3"
                fill="none"
                strokeDasharray="1000"
                strokeDashoffset="1000"
              />

              {/* Nodes */}
              <circle cx="50" cy="250" r="8" fill="#00d9ff" className={styles.node} />
              <circle cx="250" cy="150" r="6" fill="#ffd700" className={styles.node} />
              <circle cx="450" cy="250" r="8" fill="#00d9ff" className={styles.node} />
            </svg>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={styles.scrollIndicator}>
          <div className={styles.scrollDot}></div>
          <span>向下滚动</span>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={styles.features}>
        <div className={styles.sectionHeader}>
          <h2 className="text-glow-cyan">核心技术</h2>
          <p>AI 驱动的智能化解决方案</p>
        </div>

        <div className={styles.featureGrid}>
          {/* Feature 1: AI Monitoring */}
          <div className={`${styles.featureCard} glass-strong scroll-fade`}>
            <div className={styles.featureIcon}>🤖</div>
            <h3>AI 智能监控</h3>
            <p>实时监测货物状态、温度、湿度、位置等多维数据，异常自动预警</p>
            <div className={styles.featureBadge}>机器学习</div>
          </div>

          {/* Feature 2: Blockchain */}
          <div className={`${styles.featureCard} glass-strong scroll-fade`}>
            <div className={styles.featureIcon}>⛓️</div>
            <h3>区块链追踪</h3>
            <p>不可篡改的货运单据记录，完整的供应链透明度和可追溯性</p>
            <div className={styles.featureBadge}>智能合约</div>
          </div>

          {/* Feature 3: Automation */}
          <div className={`${styles.featureCard} glass-strong scroll-fade`}>
            <div className={styles.featureIcon}>⚙️</div>
            <h3>自动化处理</h3>
            <p>AWB 自动生成、单据智能分类、流程自动审批，效率提升 80%</p>
            <div className={styles.featureBadge}>RPA 技术</div>
          </div>

          {/* Feature 4: Real-time */}
          <div className={`${styles.featureCard} glass-strong scroll-fade`}>
            <div className={styles.featureIcon}>📡</div>
            <h3>实时协作</h3>
            <p>多方实时协作平台，发货方、航空公司、收货方信息同步更新</p>
            <div className={styles.featureBadge}>云原生</div>
          </div>
        </div>
      </section>

      {/* AWB Processing Showcase */}
      <section id="showcase" className={styles.showcase}>
        <div className={styles.sectionHeader}>
          <h2 className="text-glow-cyan">AWB 自动化处理流程</h2>
          <p>从单据生成到最终交付的完整自动化解决方案</p>
        </div>

        <div className={styles.processFlow}>
          {[
            { step: 1, title: '单据上传', desc: '客户上传货运单据' },
            { step: 2, title: 'AI 识别', desc: 'OCR + NLP 自动识别' },
            { step: 3, title: '数据验证', desc: '智能合约验证数据' },
            { step: 4, title: '流程审批', desc: '自动审批与分配' },
            { step: 5, title: '实时追踪', desc: '区块链记录与追踪' },
            { step: 6, title: '交付完成', desc: '电子签名确认' },
          ].map((item, idx) => (
            <div key={idx} className={`${styles.processStep} scroll-scale`}>
              <div className={styles.stepNumber}>{item.step}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
              {idx < 5 && <div className={styles.stepArrow}>→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Expanding Container Showcase */}
      <section className={styles.containerShowcase}>
        <div className={styles.sectionHeader}>
          <h2 className="text-glow-cyan">智能货柜结构</h2>
          <p>向下滚动查看货柜展开效果</p>
        </div>

        <div className={styles.containerWrapper}>
          <div
            className={styles.smartContainer}
            data-scroll-effect="stretch"
            data-intensity="1.5"
          >
            <div className={styles.containerTop}>
              <div className={styles.containerLabel}>SMART CONTAINER</div>
              <div className={styles.containerStatus}>
                <span className={styles.statusDot}></span>
                在线
              </div>
            </div>

            <div className={styles.containerContent}>
              <div className={styles.contentRow}>
                <div className={styles.contentItem}>
                  <span className={styles.itemLabel}>温度</span>
                  <span className={styles.itemValue}>18.5°C</span>
                </div>
                <div className={styles.contentItem}>
                  <span className={styles.itemLabel}>湿度</span>
                  <span className={styles.itemValue}>45%</span>
                </div>
                <div className={styles.contentItem}>
                  <span className={styles.itemLabel}>重量</span>
                  <span className={styles.itemValue}>2,450 kg</span>
                </div>
              </div>

              <div className={styles.contentRow}>
                <div className={styles.contentItem}>
                  <span className={styles.itemLabel}>位置</span>
                  <span className={styles.itemValue}>35.6762°N, 139.6503°E</span>
                </div>
                <div className={styles.contentItem}>
                  <span className={styles.itemLabel}>状态</span>
                  <span className={styles.itemValue}>运输中</span>
                </div>
                <div className={styles.contentItem}>
                  <span className={styles.itemLabel}>ETA</span>
                  <span className={styles.itemValue}>12小时</span>
                </div>
              </div>

              <div className={styles.contentRow}>
                <div className={styles.contentItem}>
                  <span className={styles.itemLabel}>区块链验证</span>
                  <span className={styles.itemValue}>✓ 已验证</span>
                </div>
                <div className={styles.contentItem}>
                  <span className={styles.itemLabel}>AI 监控</span>
                  <span className={styles.itemValue}>✓ 正常</span>
                </div>
                <div className={styles.contentItem}>
                  <span className={styles.itemLabel}>保险覆盖</span>
                  <span className={styles.itemValue}>✓ 有效</span>
                </div>
              </div>
            </div>

            <div className={styles.containerBottom}>
              <div className={styles.progressBar}>
                <div className={styles.progressFill}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="stats" className={styles.stats}>
        <div className={styles.sectionHeader}>
          <h2 className="text-glow-cyan">平台数据</h2>
        </div>

        <div className={styles.statsGrid}>
          {[
            { number: '500+', label: '合作企业', icon: '🏢' },
            { number: '8年', label: '行业经验', icon: '📅' },
            { number: '50M+', label: '货物追踪', icon: '📦' },
            { number: '99.9%', label: '可用性', icon: '✓' },
          ].map((stat, idx) => (
            <div key={idx} className={`${styles.statCard} glass scroll-scale`}>
              <div className={styles.statIcon}>{stat.icon}</div>
              <div className={styles.statNumber}>{stat.number}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className="text-glow-cyan">准备好升级你的物流体系了吗？</h2>
          <p>加入全球领先的航空物流平台，体验 AI + 区块链的力量</p>
          <button className={`${styles.ctaButton} ${styles.ctaPrimary} ${styles.ctaLarge}`}>
            立即开始免费试用
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h4>AirLink</h4>
            <p>智能航空货运管理平台</p>
          </div>
          <div className={styles.footerSection}>
            <h4>产品</h4>
            <ul>
              <li><a href="#features">功能</a></li>
              <li><a href="#showcase">演示</a></li>
              <li><a href="#stats">数据</a></li>
            </ul>
          </div>
          <div className={styles.footerSection}>
            <h4>联系我们</h4>
            <p>contact@airlink.tech</p>
            <p>+86 10 1234 5678</p>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>&copy; 2024 AirLink. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
