import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Link2,
  MapPin,
  Search,
  Share2,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import type { CampusPreset } from '../../types';
import { CAMPUS_PRESETS } from '../../data/mockCampusData';

interface HomeScreenProps {
  squadCode: string;
  squadName: string;
  onSelectPreset: (preset: CampusPreset) => void;
  onStartCustomSquad: () => void;
  onOpenCartPreview: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  squadCode,
  squadName,
  onSelectPreset,
  onStartCustomSquad,
  onOpenCartPreview,
}) => {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeAddress] = useState('Hostel Block C, Main Gate');

  const inviteUrl = `https://swiggy.app/squad/${squadCode}`;

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText(inviteUrl).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <div className="app-screen home-screen">
      {/* Top Swiggy Location Header */}
      <header className="swiggy-topbar">
        <div className="loc-block">
          <div className="loc-row">
            <MapPin size={16} className="loc-pin" />
            <span className="loc-title">{activeAddress}</span>
            <ChevronDown size={15} className="loc-chevron" />
          </div>
          <p className="loc-sub">Campus Express Zone • Open till 3:00 AM</p>
        </div>
        <div className="topbar-actions">
          <button
            type="button"
            className="avatar-pill"
            onClick={() => setShowInviteModal(true)}
            title="Share Squad Link"
            aria-label="Share Squad Link"
          >
            <Bell size={16} />
          </button>
          <div className="user-avatar-sm" title="Aarav (Host)">
            AA
          </div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="search-wrap">
        <button type="button" className="search-box" onClick={onStartCustomSquad}>
          <Search size={16} className="search-icon" />
          <span>Search biryani, rolls or "₹150 for 5"...</span>
          <span className="search-ai-tag">
            <Sparkles size={11} /> AI
          </span>
        </button>
      </div>

      {/* Swiggy Squad Hero Banner */}
      <section className="squad-hero">
        <div className="squad-hero-badge">
          <Sparkles size={12} />
          <span>NEW • CAMPUS EDITION</span>
        </div>
        <div className="squad-hero-content">
          <div>
            <h1 className="squad-hero-title">Swiggy Squad</h1>
            <p className="squad-hero-desc">
              AI builds your group combo to the exact per-head budget. Auto-split via UPI—zero chasing.
            </p>
          </div>
          <div className="squad-hero-icon-cluster" aria-hidden="true">
            <Users size={26} />
          </div>
        </div>

        <div className="squad-hero-metrics">
          <span>💸 Auto UPI Split</span>
          <span>⚡ Shared Cart</span>
          <span>🥗 V / NV / Jain</span>
        </div>

        <div className="squad-hero-actions">
          <button type="button" className="btn-hero-primary" onClick={onStartCustomSquad}>
            Start a Squad
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            className="btn-hero-secondary"
            onClick={() => setShowInviteModal(true)}
          >
            <Link2 size={15} />
            Invite Link
          </button>
        </div>
      </section>

      {/* Quick Campus Presets */}
      <section className="screen-section">
        <div className="section-head">
          <h2>Quick Campus Presets</h2>
          <span className="section-pill">1-Tap AI Fill</span>
        </div>

        <div className="preset-list">
          {CAMPUS_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="preset-card"
              onClick={() => onSelectPreset(preset)}
            >
              <div className="preset-emoji-box" style={{ background: preset.gradient }}>
                <span>{preset.emoji}</span>
              </div>
              <div className="preset-body">
                <div className="preset-title-row">
                  <span className="preset-title">{preset.title}</span>
                  <span className="preset-tag">{preset.tag}</span>
                </div>
                <p className="preset-sub">{preset.subtitle}</p>
                <div className="preset-meta">
                  <span>
                    <Clock size={11} /> {preset.timeHint}
                  </span>
                  <span className="preset-diet-chip">
                    {preset.vegCount}V • {preset.nonVegCount}NV
                    {preset.jainCount > 0 ? ` • ${preset.jainCount}J` : ''}
                  </span>
                </div>
              </div>
              <div className="preset-arrow">
                <ArrowRight size={15} />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Mini Ecosystem Tiles */}
      <section className="screen-section">
        <div className="section-head">
          <h2>Swiggy Ecosystem</h2>
        </div>
        <div className="eco-grid">
          <button type="button" className="eco-card" onClick={onStartCustomSquad}>
            <span className="eco-emoji">🍱</span>
            <strong>AI Food Combos</strong>
            <small>mcp/food</small>
          </button>
          <button type="button" className="eco-card instamart" onClick={onOpenCartPreview}>
            <span className="eco-emoji">🥤</span>
            <strong>Instamart Add-on</strong>
            <small>mcp/im</small>
          </button>
        </div>
      </section>

      {/* Active Hostel Banner */}
      <section className="screen-section">
        <div className="live-campus-banner">
          <div className="live-pulse-icon">
            <Zap size={16} />
          </div>
          <div className="live-campus-copy">
            <strong>14 squads ordering near Hostel Gate right now</strong>
            <span>Avg. saving ₹62/student on delivery + SQUAD100 coupon</span>
          </div>
        </div>
      </section>

      {/* Shareable Squad Invite Modal */}
      {showInviteModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Squad Invite Link">
          <div className="modal-sheet">
            <div className="modal-head">
              <div>
                <h3>Share Squad Invite Link</h3>
                <p>{squadName}</p>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setShowInviteModal(false)}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            <div className="invite-link-box">
              <Link2 size={15} className="invite-link-icon" />
              <code>{inviteUrl}</code>
              <button type="button" className="copy-inline-btn" onClick={handleCopyInvite}>
                {copiedLink ? <Check size={14} /> : <Copy size={14} />}
                {copiedLink ? 'Copied' : 'Copy'}
              </button>
            </div>

            <p className="modal-helper">
              Friends tap the link to join your Live Shared Cart without downloading a separate app.
              Each item is automatically tagged with their name &amp; UPI share.
            </p>

            <div className="modal-actions">
              <button
                type="button"
                className="btn-whatsapp-sim"
                onClick={() => {
                  handleCopyInvite();
                  setShowInviteModal(false);
                }}
              >
                <Share2 size={15} />
                Copy for Hostel WhatsApp Group
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

