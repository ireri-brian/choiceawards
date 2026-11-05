import { Link } from 'react-router-dom';
import { Trophy, Medal, Star, User, Crown } from 'lucide-react';

const POSITION_LABELS = ['1st Place', '2nd Place', '3rd Place'];
const WINNER_LABELS = ['Winner', '1st Runner-up', '2nd Runner-up'];

const POSITION_COLORS = [
  { border: '#D4A017', cardClass: 'podium-gold', badgeBg: '#D4A017', badgeColor: '#1A1A1A' },
  { border: '#78909C', cardClass: 'podium-silver', badgeBg: '#64748B', badgeColor: '#FFFFFF' },
  { border: '#CD7F32', cardClass: 'podium-bronze', badgeBg: '#CD7F32', badgeColor: '#FFFFFF' },
];

export function PodiumCard({ nominee, rank, isVotingClosed }) {
  const scheme = POSITION_COLORS[rank] ?? POSITION_COLORS[2];
  const label = isVotingClosed
    ? (WINNER_LABELS[rank] ?? 'Finalist')
    : (POSITION_LABELS[rank] ?? 'Finalist');

  return (
    <Link
      to={`/nominees/${nominee.id}`}
      className={`top-nominees-podium-card ${scheme.cardClass}`}
      id={`podium-nominee-${nominee.id}`}
    >
      <div
        className="podium-rank-badge"
        style={{ background: scheme.badgeBg, color: scheme.badgeColor }}
      >
        {rank === 0
          ? isVotingClosed
            ? <Crown size={14} />
            : <Trophy size={14} />
          : rank === 1
            ? <Medal size={14} />
            : <Star size={14} />}
        <span>{label}</span>
      </div>

      <div className="podium-avatar" style={{ borderColor: scheme.border }}>
        {nominee.photo_url ? (
          <img src={nominee.photo_url} alt={nominee.name} className="podium-img" />
        ) : (
          <div className="podium-avatar-placeholder">
            <User size={36} />
          </div>
        )}
      </div>

      <h3 className="podium-name">{nominee.name}</h3>

      {nominee.categories?.name && (
        <span className="podium-category-tag">{nominee.categories.name}</span>
      )}

      {!isVotingClosed && (
        <div className="podium-points-pill">
          <Trophy size={14} />
          <span>{(nominee.total_points ?? 0).toLocaleString()} pts</span>
        </div>
      )}
    </Link>
  );
}

export default function WinnersPodium({ nominees = [], isVotingClosed, title = 'Podium' }) {
  const top3 = isVotingClosed ? nominees.slice(0, 1) : nominees.slice(0, 3);
  if (top3.length === 0) return null;

  return (
    <section className="top-nominees-podium-section">
      <h2 className="section-label">
        <Trophy size={18} /> {title}
      </h2>
      <div className="top-nominees-podium-grid">
        {top3.map((nom, i) => (
          <PodiumCard key={nom.id} nominee={nom} rank={i} isVotingClosed={isVotingClosed} />
        ))}
      </div>
    </section>
  );
}
