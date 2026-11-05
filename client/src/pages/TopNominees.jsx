import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/client';
import { Medal, User, Award, ChevronRight, Lock, MapPin, ShieldCheck, Calendar, Sparkles, Trophy } from 'lucide-react';
import { useVotingStatus } from '../utils/votingDeadline';
import WinnersPodium from '../components/WinnersPodium';

function NomineeRow({ nominee, rank, isVotingClosed }) {
  return (
    <Link
      to={`/nominees/${nominee.id}`}
      className="top-nominees-row"
      id={`nominee-row-${nominee.id}`}
    >
      <div className="nominee-row-rank">{rank}</div>

      <div className="nominee-row-avatar">
        {nominee.photo_url ? (
          <img src={nominee.photo_url} alt={nominee.name} className="nominee-row-img" />
        ) : (
          <div className="nominee-row-placeholder">
            <User size={18} />
          </div>
        )}
      </div>

      <div className="nominee-row-info">
        <span className="nominee-row-name">{nominee.name}</span>
        {nominee.categories?.name && (
          <span className="nominee-row-cat">{nominee.categories.name}</span>
        )}
      </div>

      <div className="nominee-row-points">
        {isVotingClosed ? (
          <span style={{ fontSize: '0.8rem', opacity: 0.8, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Lock size={12} /> Sealed
          </span>
        ) : (
          <>
            <Trophy size={13} />
            <span>{(nominee.total_points ?? 0).toLocaleString()}</span>
          </>
        )}
      </div>

      <ChevronRight size={16} className="nominee-row-chevron" />
    </Link>
  );
}

export default function TopNominees() {
  const { isVotingClosed } = useVotingStatus();
  const [nominees, setNominees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    document.title = 'Top Nominees & Leaderboard • DeKUTSO Comrade Choice Awards 2026';
    async function fetchNominees() {
      try {
        const { data } = await apiClient.get('/nominees');
        setNominees(data || []);
      } catch (err) {
        console.error('Failed to load nominees:', err);
        setError('Could not load nominees. Please try again later.');
      } finally {
        setLoading(false);
      }
    }
    fetchNominees();
  }, []);

  const podium = nominees.slice(0, 3);
  const rest = nominees.slice(3);

  return (
    <div className="top-nominees-page" id="top-nominees-page">
      <div className="top-nominees-header">
        <div className="container">
          {/* Certified Results & Freedom Hall Ribbon */}
          <div className="category-ceremony-strip" style={{ marginBottom: '1.25rem' }}>
            <div className="category-ceremony-strip-left">
              <ShieldCheck size={16} style={{ color: 'var(--color-primary, #1B5E20)' }} />
              <span>Results Certified</span>
            </div>
            <div className="category-ceremony-strip-right">
              <MapPin size={15} style={{ color: 'var(--color-accent, #D4A017)' }} />
              <span>
                Award Ceremony: <strong>DeKUT Freedom Hall</strong> &bull; 5th, 02:00 PM Onwards &bull; Dress Code: Smart Casual
              </span>
            </div>
          </div>

          <div className="top-nominees-header-inner">
            <Award size={36} className="header-award-icon" />
            <div>
              <h1>Top Nominees &amp; Leaderboard</h1>
              <p className="top-nominees-subtitle">
                Voting has concluded &bull; Results certified &bull; Grand Ceremony at Freedom Hall
              </p>
            </div>
          </div>
          <hr className="gold-line" style={{ marginTop: '1.5rem' }} />
        </div>
      </div>

      <div className="container top-nominees-body">
        {loading && (
          <div className="loading-spinner">
            <div className="spinner" />
          </div>
        )}

        {!loading && nominees.length === 0 && (
          <div className="empty-state ceremony-empty-verification-state">
            <div className="ceremony-empty-icon-wrap">
              <ShieldCheck size={42} style={{ color: 'var(--color-accent, #D4A017)' }} />
            </div>
            <h3>Winners Certified &bull; Ceremony Awaits</h3>
            <p style={{ maxWidth: '560px', margin: '0.75rem auto 1.5rem', lineHeight: 1.6 }}>
              All votes have been verified and the final winners across all 26 categories have been certified by the DeKUTSO Committee.
              Champions will be crowned live at <strong>Freedom Hall</strong>.
            </p>
            <div className="ceremony-tag-group">
              <span className="ceremony-info-chip">
                <MapPin size={14} /> Freedom Hall (DeKUT)
              </span>
              <span className="ceremony-info-chip">
                <Calendar size={14} /> 5th &bull; 02:00 PM Onwards
              </span>
              <span className="ceremony-info-chip">
                <Sparkles size={14} /> Dress Code: Smart Casual
              </span>
            </div>
            <div style={{ marginTop: '1.75rem' }}>
              <Link to="/categories" className="btn btn-gold btn-sm">
                <Award size={14} /> Explore Award Categories
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && nominees.length > 0 && (
          <>
            <WinnersPodium
              nominees={podium}
              isVotingClosed={isVotingClosed}
              title={isVotingClosed ? 'Category Winner' : 'Podium'}
            />

            {!isVotingClosed && rest.length > 0 && (
              <section className="top-nominees-list-section">
                <h2 className="section-label">
                  <Medal size={18} /> Full Rankings
                </h2>
                <div className="top-nominees-list">
                  {rest.map((nom, i) => (
                    <NomineeRow
                      key={nom.id}
                      nominee={nom}
                      rank={i + 4}
                      isVotingClosed={isVotingClosed}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
