import React from 'react';
import { NexoraLogoMark, SparkleIcon } from './Icons';

export default function BrandPanel() {
  return (
    <section className="brand-panel" aria-label="NEXORA overview">
      {/* Animated gradient & subtle geometric ambient layer */}
      <div className="brand-bg-mesh" aria-hidden="true" />
      <div className="brand-grid-overlay" aria-hidden="true" />

      {/* Subtle floating geometric elements */}
      <div className="geo-float geo-ring" aria-hidden="true" />
      <div className="geo-float geo-diamond" aria-hidden="true" />
      <div className="geo-float geo-dot-one" aria-hidden="true" />
      <div className="geo-float geo-dot-two" aria-hidden="true" />
      <div className="geo-float geo-prism" aria-hidden="true" />

      <div className="brand-content">
        {/* Top Brand Wordmark */}
        <header className="brand-header">
          <div className="brand-logo-group">
            <NexoraLogoMark className="brand-logo-svg" />
            <span className="brand-wordmark">NEXORA</span>
          </div>
          <span className="brand-version-pill">
            <SparkleIcon />
            <span>Workspace 2.0</span>
          </span>
        </header>

        {/* Hero Copy */}
        <div className="brand-hero">
          <h1 className="brand-headline">
            Make your ideas <span className="headline-accent">come alive</span>
          </h1>
          <p className="brand-subtext">
            Turn rough sparks into shipped products. NEXORA unifies visual thinking, real-time collaboration, and intelligent workflows in one calm, radiant workspace.
          </p>
        </div>

        {/* CSS-only Abstract Glassmorphism Illustration */}
        <div className="glass-illustration" aria-hidden="true">
          <div className="glass-orb glass-orb-primary" />
          <div className="glass-orb glass-orb-secondary" />
          <div className="glass-orbital-ring" />

          {/* Back tilted glass card */}
          <div className="glass-card glass-card-back">
            <div className="glass-mini-header">
              <span className="glass-dot-indicator" />
              <span className="glass-bar glass-bar-sm" />
            </div>
            <div className="glass-wave-bars">
              <span className="wave-bar" style={{ height: '42%' }} />
              <span className="wave-bar" style={{ height: '68%' }} />
              <span className="wave-bar" style={{ height: '54%' }} />
              <span className="wave-bar active" style={{ height: '92%' }} />
              <span className="wave-bar" style={{ height: '76%' }} />
            </div>
          </div>

          {/* Main center glass canvas */}
          <div className="glass-card glass-card-main">
            <div className="glass-card-top">
              <div className="glass-window-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="glass-pill-badge">
                <span className="pulse-dot" />
                <span>Live Canvas</span>
              </div>
            </div>

            <div className="glass-node-network">
              <div className="glass-node node-left">
                <div className="node-icon-box" />
                <div className="node-lines">
                  <span className="glass-bar glass-bar-md" />
                  <span className="glass-bar glass-bar-xs" />
                </div>
              </div>

              <div className="glass-connector">
                <span className="connector-packet" />
              </div>

              <div className="glass-node node-right">
                <div className="node-icon-box accent" />
                <div className="node-lines">
                  <span className="glass-bar glass-bar-md" />
                  <span className="glass-bar glass-bar-xs" />
                </div>
              </div>
            </div>

            <div className="glass-progress-track">
              <div className="glass-progress-fill" />
            </div>
          </div>

          {/* Front floating metric glass pill */}
          <div className="glass-card glass-card-float">
            <div className="float-avatar-stack">
              <span className="float-avatar av-1" />
              <span className="float-avatar av-2" />
              <span className="float-avatar av-3" />
            </div>
            <div className="float-metric">
              <span className="float-metric-value">+148%</span>
              <span className="float-metric-label">Launch velocity</span>
            </div>
          </div>
        </div>

        {/* Bottom subtle social proof / highlights */}
        <div className="brand-highlights">
          <div className="highlight-item">
            <span className="highlight-stat">99.99%</span>
            <span className="highlight-desc">Uptime SLA</span>
          </div>
          <div className="highlight-divider" aria-hidden="true" />
          <div className="highlight-item">
            <span className="highlight-stat">18k+</span>
            <span className="highlight-desc">Product teams</span>
          </div>
          <div className="highlight-divider" aria-hidden="true" />
          <div className="highlight-item">
            <span className="highlight-stat">SOC 2</span>
            <span className="highlight-desc">Enterprise security</span>
          </div>
        </div>
      </div>
    </section>
  );
}
