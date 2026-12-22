import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Link2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  UserPlus,
  Zap,
} from 'lucide-react';
import type {
  BillBreakdown,
  CartItem,
  CouponOffer,
  InstamartItem,
  SquadMember,
} from '../../types';
import { COUPONS, INSTAMART_ADDONS } from '../../data/mockCampusData';

interface LiveCartScreenProps {
  squadName: string;
  squadCode: string;
  restaurantName: string;
  members: SquadMember[];
  cartItems: CartItem[];
  bill: BillBreakdown;
  budgetPerHead: number;
  selectedCoupon: CouponOffer | null;
  canSimulateMoreFriends: boolean;
  onBack: () => void;
  onSimulateFriendJoin: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onAddInstamart: (item: InstamartItem, splitShared: boolean) => void;
  onApplyCoupon: (coupon: CouponOffer) => void;
  onProceedToSplit: () => void;
}

export const LiveCartScreen: React.FC<LiveCartScreenProps> = ({
  squadName,
  squadCode,
  restaurantName,
  members,
  cartItems,
  bill,
  budgetPerHead,
  selectedCoupon,
  canSimulateMoreFriends,
  onBack,
  onSimulateFriendJoin,
  onUpdateQty,
  onAddInstamart,
  onApplyCoupon,
  onProceedToSplit,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [showCoupons, setShowCoupons] = useState(false);

  const memberById = new Map(members.map((m) => [m.id, m]));
  const isUnderBudget = bill.perHeadAverage <= budgetPerHead + 2;
  const budgetPct = Math.min(100, Math.round((bill.perHeadAverage / Math.max(1, budgetPerHead)) * 100));

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(`https://swiggy.app/squad/${squadCode}`).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1600);
  };

  return (
    <div className="app-screen cart-screen">
      <header className="screen-topbar">
        <button type="button" className="icon-nav-btn" onClick={onBack} aria-label="Back to AI Combos">
          <ArrowLeft size={18} />
        </button>
        <div className="screen-topbar-title">
          <h2>Live Shared Cart</h2>
          <p>{restaurantName}</p>
        </div>
        <button
          type="button"
          className="link-chip-btn"
          onClick={handleCopyLink}
          title="Copy Squad Link"
        >
          {copiedLink ? <Check size={13} /> : <Link2 size={13} />}
          {copiedLink ? 'Copied' : 'Invite'}
        </button>
      </header>

      {/* Live Members Bar + Simulate Friend Button */}
      <section className="members-bar">
        <div className="members-top-row">
          <div>
            <span className="live-dot-label">
              <span className="pulse-green" /> {members.length} Friends Live • {squadName}
            </span>
          </div>
          <button
            type="button"
            className="btn-sim-friend"
            onClick={onSimulateFriendJoin}
            disabled={!canSimulateMoreFriends}
          >
            <UserPlus size={13} />
            {canSimulateMoreFriends ? 'Simulate Friend Joining' : 'All Demo Friends In'}
          </button>
        </div>

        <div className="avatar-strip">
          {members.map((m) => (
            <div key={m.id} className="member-chip">
              <span className="member-avatar" style={{ background: m.color }}>
                {m.initials}
              </span>
              <span className="member-name">{m.isHost ? `${m.name}*` : m.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Live Budget vs Total Meter */}
      <section className="budget-meter-card">
        <div className="budget-meter-row">
          <div>
            <span className="meter-label">Live Per-Person Avg</span>
            <strong className={`meter-val ${isUnderBudget ? 'ok' : 'warn'}`}>
              ₹{bill.perHeadAverage.toFixed(0)}
              <small> / ₹{budgetPerHead} target</small>
            </strong>
          </div>
          <div className="meter-right">
            <span className="meter-label">Total Bill</span>
            <strong className="meter-total">₹{bill.grandTotal}</strong>
          </div>
        </div>
        <div className="meter-track">
          <div
            className={`meter-fill ${isUnderBudget ? 'ok' : 'warn'}`}
            style={{ width: `${budgetPct}%` }}
          />
        </div>
        <p className="meter-caption">
          {isUnderBudget
            ? `Under budget! Squad saves ₹${bill.groupSavings} combined vs. solo orders.`
            : `Slightly above ₹${budgetPerHead}/head due to add-ons — try swapping a coupon!`}
        </p>
      </section>

      {/* Cart Items Tagged by Friend */}
      <section className="screen-section">
        <div className="section-head">
          <h2>
            <ShoppingBag size={14} /> Squad Items ({cartItems.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <span className="section-pill">Name-Tagged</span>
        </div>

        <div className="cart-items-card">
          {cartItems.map((item) => {
            const owner =
              item.assignedToMemberId === 'shared'
                ? null
                : memberById.get(item.assignedToMemberId);
            return (
              <div
                key={item.id}
                className={`cart-item-row ${item.source === 'im' ? 'is-im' : ''}`}
              >
                <div className="cart-item-left">
                  <span className={`diet-dot ${item.diet}`} />
                  <div className="cart-item-meta">
                    <div className="cart-item-title">
                      {item.name}
                      {item.source === 'im' && (
                        <span className="im-mini-badge">
                          <Zap size={9} /> Instamart
                        </span>
                      )}
                    </div>
                    <div className="cart-item-tags">
                      <span
                        className="owner-pill"
                        style={
                          owner
                            ? { background: `${owner.color}18`, color: owner.color }
                            : { background: '#EDE9FE', color: '#6D28D9' }
                        }
                      >
                        {owner ? owner.name : `Shared ÷ ${members.length}`}
                      </span>
                      <span className="unit-price">₹{item.price} each</span>
                    </div>
                  </div>
                </div>

                <div className="cart-item-right">
                  <div className="qty-control">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      aria-label={`Remove one ${item.name}`}
                    >
                      {item.quantity === 1 ? <Trash2 size={12} /> : <Minus size={12} />}
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      aria-label={`Add one ${item.name}`}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <strong className="line-total">₹{item.price * item.quantity}</strong>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 1-Tap Instamart Add-on Strip */}
      <section className="screen-section">
        <div className="section-head">
          <h2 className="im-heading">
            <Zap size={14} /> 1-Tap Instamart Add-ons
          </h2>
          <span className="section-pill im">mcp/im</span>
        </div>
        <div className="im-strip">
          {INSTAMART_ADDONS.map((addon) => (
            <div key={addon.id} className="im-card">
              <div className="im-emoji">{addon.emoji}</div>
              <span className="im-tag">{addon.tag}</span>
              <h4>{addon.name}</h4>
              <p>{addon.volume}</p>
              <div className="im-card-foot">
                <strong>₹{addon.price}</strong>
                <button
                  type="button"
                  className="im-add-btn"
                  onClick={() => onAddInstamart(addon, true)}
                >
                  + Split
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Smart Coupon Selector */}
      <section className="screen-section">
        <button
          type="button"
          className="coupon-bar"
          onClick={() => setShowCoupons((prev) => !prev)}
        >
          <div className="coupon-bar-left">
            <Tag size={16} className="coupon-icon" />
            <div>
              <strong>
                {bill.appliedCoupon
                  ? `${bill.appliedCoupon.code} applied • Saved ₹${bill.couponDiscount}`
                  : 'Apply Squad Coupon'}
              </strong>
              <p>Discount splits proportionally by each member’s food share</p>
            </div>
          </div>
          <span className="coupon-toggle">{showCoupons ? 'Hide' : 'Change'}</span>
        </button>

        {showCoupons && (
          <div className="coupon-drawer">
            {COUPONS.map((coupon) => {
              const eligible = bill.foodSubtotal >= coupon.minOrder;
              const isSelected = selectedCoupon?.code === coupon.code;
              return (
                <button
                  key={coupon.code}
                  type="button"
                  disabled={!eligible}
                  className={`coupon-option ${isSelected ? 'selected' : ''}`}
                  onClick={() => {
                    onApplyCoupon(coupon);
                    setShowCoupons(false);
                  }}
                >
                  <div>
                    <div className="coupon-code-row">
                      <code>{coupon.code}</code>
                      <span>{coupon.tag}</span>
                    </div>
                    <p>{coupon.title}</p>
                    {!eligible && <small>Add ₹{coupon.minOrder - bill.foodSubtotal} more to unlock</small>}
                  </div>
                  <strong>{isSelected ? 'APPLIED' : 'APPLY'}</strong>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Compact Bill Summary */}
      <section className="bill-summary-mini">
        <div className="bill-row">
          <span>Food Subtotal</span>
          <span>₹{bill.foodSubtotal}</span>
        </div>
        {bill.instamartSubtotal > 0 && (
          <div className="bill-row im">
            <span>Instamart Add-ons</span>
            <span>₹{bill.instamartSubtotal}</span>
          </div>
        )}
        <div className="bill-row">
          <span>Packaging + GST (5%)</span>
          <span>₹{bill.packagingFee + bill.gstAmount}</span>
        </div>
        <div className="bill-row">
          <span>Delivery + Platform Fee (÷{members.length})</span>
          <span>₹{bill.deliveryFee + bill.platformFee}</span>
        </div>
        {bill.couponDiscount > 0 && (
          <div className="bill-row discount">
            <span>Coupon ({bill.appliedCoupon?.code})</span>
            <span>−₹{bill.couponDiscount}</span>
          </div>
        )}
        <div className="bill-row total">
          <span>To Pay (Auto-Split)</span>
          <span>₹{bill.grandTotal}</span>
        </div>
      </section>

      {/* Sticky Bottom CTA */}
      <div className="sticky-cta-bar">
        <div className="sticky-cta-info">
          <strong>₹{bill.grandTotal}</strong>
          <span>~₹{Math.round(bill.perHeadAverage)}/head • {members.length} friends</span>
        </div>
        <button type="button" className="btn-cta-split" onClick={onProceedToSplit}>
          Auto UPI Split
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

