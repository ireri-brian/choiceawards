import { useState } from 'react';
import { MapPin, Calendar, CheckCircle2, ChevronRight, X } from 'lucide-react';

export default function CeremonyAnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  function scrollToNotice(e) {
    e.preventDefault();
    const el = document.getElementById('ceremony-notice-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.href = '/#ceremony-notice-section';
    }
  }

  return (
    <div className="ceremony-top-banner" role="region" aria-label="Official Ceremony Announcement">
      <div className="container ceremony-top-banner-inner">
        <div className="ceremony-top-banner-left">
          <div className="ceremony-status-pill">
            <CheckCircle2 size={14} className="ceremony-status-icon" />
            <span>Results Certified</span>
          </div>

          <div className="ceremony-top-banner-text">
            <span className="ceremony-top-banner-headline">
              DeKUTSO Annual General Meeting &amp; Comrade Choice Awards 2026 &mdash; Awarding Ceremony
            </span>
            <span className="ceremony-top-banner-details">
              <strong className="ceremony-highlight">
                <MapPin size={13} className="inline-icon" /> DeKUT Freedom Hall
              </strong>
              {' '}&bull;{' '}
              <span className="ceremony-date-notice">
                <Calendar size={13} className="inline-icon" /> 5th &bull; 02:00 PM Onwards
              </span>
              {' '}&bull;{' '}
              <span className="ceremony-date-notice">Dress Code: Smart Casual</span>
            </span>
          </div>
        </div>

        <div className="ceremony-top-banner-actions">
          <a
            href="#ceremony-notice-section"
            onClick={scrollToNotice}
            className="ceremony-top-banner-btn"
          >
            <span>Ceremony Details</span>
            <ChevronRight size={14} />
          </a>
          <button
            type="button"
            className="ceremony-top-banner-dismiss"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss banner"
            title="Dismiss"
          >
            <X size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
