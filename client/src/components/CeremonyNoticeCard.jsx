import { MapPin, Calendar, ShieldCheck, Trophy, Sparkles, CheckCircle2, Award, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CeremonyNoticeCard() {
  return (
    <section className="ceremony-notice-section" id="ceremony-notice-section">
      <div className="container">
        <div className="ceremony-notice-wrapper">
          {/* Header */}
          <div className="ceremony-notice-header">
            <div className="ceremony-notice-badge-group">
              <span className="ceremony-notice-pillar-badge">
                <ShieldCheck size={14} className="inline-icon" /> Official DeKUTSO Notice
              </span>
              <span className="ceremony-live-audit-badge">
                <CheckCircle2 size={14} className="inline-icon" /> Results Certified
              </span>
            </div>

            <h2 className="ceremony-notice-title">
              Results Certified &amp; Award Ceremony at{' '}
              <span className="gold-accent-text">Freedom Hall</span>
            </h2>

            <p className="ceremony-notice-subtitle">
              Voting for the 2026 DeKUTSO Comrade Choice Awards has officially concluded. All results have been
              verified and certified by the DeKUTSO Electoral &amp; Awards Committee.
            </p>
          </div>

          {/* 3 Information Pillars */}
          <div className="ceremony-notice-grid">
            {/* Card 1: Results Certified */}
            <div className="ceremony-card ceremony-card-audit">
              <div className="ceremony-card-icon-wrap icon-gold">
                <ShieldCheck size={28} />
              </div>
              <div className="ceremony-card-meta">
                <span className="ceremony-card-tag">Ballot Integrity</span>
                <span className="ceremony-card-status-badge status-confirmed">Certified</span>
              </div>
              <h3 className="ceremony-card-heading">Results Officially Certified</h3>
              <p className="ceremony-card-desc">
                In strict adherence to fairness and credibility, all submitted ballots across all 26 categories
                have been independently verified, and the final winners in every category are officially certified.
              </p>
              <div className="ceremony-card-highlight-bar">
                <CheckCircle2 size={15} style={{ color: 'var(--color-primary, #1B5E20)' }} />
                <span>Winners certified &bull; To be presented live at the ceremony</span>
              </div>
            </div>

            {/* Card 2: Venue Freedom Hall */}
            <div className="ceremony-card ceremony-card-venue highlight-border">
              <div className="ceremony-card-icon-wrap icon-primary">
                <MapPin size={28} />
              </div>
              <div className="ceremony-card-meta">
                <span className="ceremony-card-tag">Official Venue</span>
                <span className="ceremony-card-status-badge status-confirmed">Confirmed Venue</span>
              </div>
              <h3 className="ceremony-card-heading">Gala Ceremony: Freedom Hall</h3>
              <p className="ceremony-card-desc">
                The grand celebration of student excellence and award presentation will take place live at{' '}
                <strong>Freedom Hall</strong>, Dedan Kimathi University of Technology (Main Campus).
              </p>
              <div className="ceremony-card-highlight-bar venue-bar">
                <Trophy size={15} style={{ color: 'var(--color-accent, #D4A017)' }} />
                <span><strong>Freedom Hall</strong> &bull; DeKUT Main Campus</span>
              </div>
            </div>

            {/* Card 3: Date, Time & Dress Code */}
            <div className="ceremony-card ceremony-card-date">
              <div className="ceremony-card-icon-wrap icon-blue">
                <Calendar size={28} />
              </div>
              <div className="ceremony-card-meta">
                <span className="ceremony-card-tag">Ceremony Schedule</span>
                <span className="ceremony-card-status-badge status-confirmed">Date Announced</span>
              </div>
              <h3 className="ceremony-card-heading">Annual General Meeting &amp; Awarding Ceremony</h3>
              <p className="ceremony-card-desc">
                The DeKUTSO Annual General Meeting &amp; Comrade Choice Awards 2026 Awarding Ceremony will be held
                on the <strong>5th</strong> at <strong>02:00 PM onwards</strong> at DeKUT Freedom Hall.
              </p>
              <div className="ceremony-card-highlight-bar date-bar">
                <Clock size={15} style={{ color: '#0284C7' }} />
                <span><strong>5th</strong> &bull; 02:00 PM Onwards &bull; Dress Code: Smart Casual</span>
              </div>
            </div>
          </div>

          {/* Footer Note & Quick Action */}
          <div className="ceremony-notice-footer">
            <div className="ceremony-footer-text">
              <Sparkles size={18} className="gold-sparkle-icon" />
              <span>
                Thank you to the entire DeKUT student fraternity for championing campus excellence and leadership!
              </span>
            </div>
            <div className="ceremony-footer-actions">
              <a href="#featured-categories" className="btn btn-gold btn-sm">
                <Award size={14} /> Explore Award Categories
              </a>
              <Link to="/nominees" className="btn btn-outline btn-sm">
                <Trophy size={14} /> View Nominees
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
