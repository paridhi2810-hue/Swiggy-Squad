import React, { useState } from 'react';
import {
  ArrowLeft,
  Bike,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  PartyPopper,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Store,
  X,
  Zap,
} from 'lucide-react';
import type {
  BillBreakdown,
  MemberSplitBreakdown,
  OrderConfirmation,
} from '../../types';
import { QrCodeSvg } from '../QrCodeSvg';

interface UpiSplitScreenProps {
  squadName: string;
  bill: BillBreakdown;
  orderConfirmation: OrderConfirmation | null;
  isPlacingOrder: boolean;
  onBack: () => void;
  onMarkMemberPaid: (memberId: string, viaLabel?: string) => void;
  onSimulateNextPaid: () => void;
  onPayAllDemo: () => void;
  onResetDemo: () => void;
}

export const UpiSplitScreen: React.FC<UpiSplitScreenProps> = ({
  squadName,
  bill,
  orderConfirmation,
  isPlacingOrder,
  onBack,
  onMarkMemberPaid,
  onSimulateNextPaid,
  onPayAllDemo,
  onResetDemo,
}) => {
  const [qrSplit, setQrSplit] = useState<MemberSplitBreakdown | null>(null);
  const [copiedUpi, setCopiedUpi] = useState(false);

  const paidCount = bill.memberSplits.filter((s) => s.member.hasPaid).length;
  const totalCount = bill.memberSplits.length;
  const allPaid = totalCount > 0 && paidCount === totalCount;
  const collectedAmount = bill.memberSplits
    .filter((s) => s.member.hasPaid)
    .reduce((sum, s) => sum + s.finalAmount, 0);
  const progressPct = totalCount > 0 ? Math.round((paidCount / totalCount) * 100) : 0;

  const handleCopyUpi = (link: string) => {
    navigator.clipboard?.writeText(link).catch(() => {});
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 1500);
  };

  if (orderConfirmation) {
    return (
      <div className="app-screen confirm-screen">
        <div className="confirm-hero">
          <div className="confirm-check-circle">
            <CheckCircle2 size={38} />
          </div>
          <span className="confirm-pill">
            <PartyPopper size={13} /> All {totalCount} Friends Paid • Zero Chasing
          </span>
          <h1>Order Placed!</h1>
          <p className="confirm-sub">
            {orderConfirmation.restaurantName} is preparing your squad meal
          </p>
          <div className="confirm-id-row">
            <code>#{orderConfirmation.orderId}</code>
            {orderConfirmation.instamartSubOrderId && (
              <code className="im">IM #{orderConfirmation.instamartSubOrderId}</code>
            )}
          </div>
        </div>

        {/* Live Order Tracking Stepper */}
        <section className="tracking-card">
          <div className="tracking-eta-head">
            <div>
              <span className="eta-label">Estimated Arrival</span>
              <strong>{orderConfirmation.etaMins} mins</strong>
            </div>
            <span className="eta-dest">Hostel Block C Gate</span>
          </div>

          <div className="tracking-steps">
            <div className="track-step done">
              <div className="track-dot" />
              <div>
                <strong>UPI Pool Collected ({totalCount}/{totalCount})</strong>
                <p>₹{orderConfirmation.totalAmount} settled via Auto UPI Split</p>
              </div>
            </div>
            <div className="track-step active">
              <div className="track-dot" />
              <div>
                <strong>
                  <Store size={12} /> Preparing at {orderConfirmation.restaurantName}
                </strong>
                <p>Kitchen received name-tagged labels for each friend’s box</p>
              </div>
            </div>
            {orderConfirmation.hasInstamart && (
              <div className="track-step active im">
                <div className="track-dot" />
                <div>
                  <strong>
                    <Zap size={12} /> Instamart Add-on Bag Synced
                  </strong>
                  <p>Drinks &amp; snacks dispatched in tandem for single gate pickup</p>
                </div>
              </div>
            )}
            <div className="track-step">
              <div className="track-dot" />
              <div>
                <strong>
                  <Bike size={12} /> Delivery Partner: {orderConfirmation.deliveryPartnerName} (★{' '}
                  {orderConfirmation.deliveryPartnerRating})
                </strong>
                <p>1 consolidated drop instead of {totalCount} separate riders</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final Fair-Split Receipt */}
        <section className="screen-section">
          <div className="section-head">
            <h2>Settled Squad Receipt</h2>
            <span className="section-pill ok">100% Paid</span>
          </div>
          <div className="settled-list">
            {bill.memberSplits.map((split) => (
              <div key={split.member.id} className="settled-row">
                <div className="settled-left">
                  <span className="member-avatar sm" style={{ background: split.member.color }}>
                    {split.member.initials}
                  </span>
                  <div>
                    <strong>{split.member.name}</strong>
                    <small>{split.member.upiHandle}</small>
                  </div>
                </div>
                <div className="settled-right">
                  <strong>₹{split.finalAmount}</strong>
                  <span className="paid-badge-sm">✓ PAID</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="confirm-footer-actions">
          <button type="button" className="btn-primary-full" onClick={onResetDemo}>
            <RotateCcw size={15} />
            Start Another Squad Demo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-screen split-screen">
      <header className="screen-topbar">
        <button type="button" className="icon-nav-btn" onClick={onBack} aria-label="Back to Live Cart">
          <ArrowLeft size={18} />
        </button>
        <div className="screen-topbar-title">
          <h2>Auto UPI Split Checkout</h2>
          <p>{squadName}</p>
        </div>
        <span className="mcp-chip-mini">
          <ShieldCheck size={11} /> Fair Math
        </span>
      </header>

      {/* Live Payment Progress Card */}
      <section className="split-progress-card">
        <div className="split-progress-head">
          <div>
            <span className="progress-kicker">LIVE UPI POOL</span>
            <h3>
              {allPaid
                ? 'All Paid! Placing Order…'
                : `${paidCount}/${totalCount} Friends Paid`}
            </h3>
          </div>
          <div className="pool-amounts">
            <strong>₹{collectedAmount}</strong>
            <small>of ₹{bill.grandTotal}</small>
          </div>
        </div>

        <div className="progress-bar-track">
          <div
            className={`progress-bar-fill ${allPaid ? 'done' : ''}`}
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="demo-pay-controls">
          <button
            type="button"
            className="btn-sim-pay"
            onClick={onSimulateNextPaid}
            disabled={allPaid || isPlacingOrder}
          >
            <CreditCard size={14} />
            {isPlacingOrder
              ? 'Placing Order…'
              : `Simulate Friend Paying (${paidCount + 1}/${totalCount})`}
          </button>
          <button
            type="button"
            className="btn-pay-all"
            onClick={onPayAllDemo}
            disabled={allPaid || isPlacingOrder}
          >
            Pay All
          </button>
        </div>
      </section>

      {/* Split Transparency Explanation */}
      <div className="fair-split-note">
        <Sparkles size={13} />
        <span>
          <strong>Exact Rupee Match:</strong> Taxes, packaging &amp;{' '}
          {bill.appliedCoupon ? `${bill.appliedCoupon.code} discount` : 'discounts'} split
          proportionally; delivery/platform split equally. Sum ={' '}
          <strong>₹{bill.memberSplits.reduce((s, x) => s + x.finalAmount, 0)}</strong>.
        </span>
      </div>

      {/* Member UPI Cards */}
      <section className="screen-section">
        <div className="split-cards-list">
          {bill.memberSplits.map((split) => {
            const { member } = split;
            return (
              <div
                key={member.id}
                className={`split-member-card ${member.hasPaid ? 'paid' : ''}`}
              >
                <div className="split-card-top">
                  <div className="split-who">
                    <span className="member-avatar" style={{ background: member.color }}>
                      {member.initials}
                    </span>
                    <div>
                      <div className="split-name-row">
                        <strong>{member.isHost ? `${member.name} (You)` : member.name}</strong>
                        <span className={`status-pill ${member.hasPaid ? 'paid' : 'pending'}`}>
                          {member.hasPaid ? 'PAID ✓' : 'PENDING'}
                        </span>
                      </div>
                      <small>{member.upiHandle}</small>
                    </div>
                  </div>
                  <div className="split-amount-col">
                    <strong>₹{split.finalAmount}</strong>
                    {member.hasPaid && member.paidAt && (
                      <small className="paid-time">
                        <Clock size={9} /> {member.paidAt}
                      </small>
                    )}
                  </div>
                </div>

                {/* Mini Math Chips */}
                <div className="split-math-chips">
                  <span>Items ₹{split.rawItemTotal}</span>
                  <span>+ Tax/Pkg ₹{split.packagingShare + split.gstShare}</span>
                  <span>+ Del/Plat ₹{split.deliveryShare + split.platformShare}</span>
                  {split.couponShare > 0 && (
                    <span className="disc">− Coupon ₹{split.couponShare}</span>
                  )}
                  {split.roundingAdjustment !== 0 && (
                    <span className="round">
                      Adj {split.roundingAdjustment > 0 ? `+₹${split.roundingAdjustment}` : `−₹${Math.abs(split.roundingAdjustment)}`}
                    </span>
                  )}
                </div>

                {!member.hasPaid && (
                  <div className="split-card-actions">
                    <button
                      type="button"
                      className="btn-qr-outline"
                      onClick={() => setQrSplit(split)}
                    >
                      <QrCode size={13} />
                      QR / Link
                    </button>
                    <button
                      type="button"
                      className="btn-pay-member"
                      onClick={() =>
                        onMarkMemberPaid(
                          member.id,
                          member.isHost ? 'Paid via Host UPI' : 'Paid via UPI Link'
                        )
                      }
                    >
                      {member.isHost ? 'Pay My Share' : 'Mark Paid (Demo)'}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* QR / Deep-Link Modal */}
      {qrSplit && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="UPI QR Payment">
          <div className="modal-sheet qr-modal">
            <div className="modal-head">
              <div>
                <h3>Pay {qrSplit.member.name}’s Share</h3>
                <p>₹{qrSplit.finalAmount}.00 via any UPI app</p>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setQrSplit(null)}
                aria-label="Close QR modal"
              >
                <X size={16} />
              </button>
            </div>

            <div className="qr-frame">
              <QrCodeSvg value={qrSplit.upiLink} size={156} />
              <span className="qr-vpa">swiggysquad@okaxis</span>
            </div>

            <div className="upi-link-preview">
              <code>{qrSplit.upiLink.slice(0, 48)}…</code>
              <button type="button" onClick={() => handleCopyUpi(qrSplit.upiLink)}>
                <Copy size={13} />
                {copiedUpi ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="modal-actions dual">
              <a
                href={qrSplit.upiLink}
                className="btn-upi-open"
                onClick={(e) => {
                  e.preventDefault();
                  onMarkMemberPaid(qrSplit.member.id, 'Paid via UPI Deep Link');
                  setQrSplit(null);
                }}
              >
                <ExternalLink size={14} />
                Simulate UPI Pay
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

