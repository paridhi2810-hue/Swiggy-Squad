import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Loader2,
  Minus,
  Plus,
  Sparkles,
  Star,
  TrendingDown,
  Users,
} from 'lucide-react';
import type { AiComboRecommendation } from '../../types';

interface AiComboScreenProps {
  squadName: string;
  groupSize: number;
  budgetPerHead: number;
  vegCount: number;
  nonVegCount: number;
  jainCount: number;
  isGenerating: boolean;
  recommendations: AiComboRecommendation[];
  selectedComboId: string | null;
  onBack: () => void;
  onChangeGroupSize: (next: number) => void;
  onChangeBudget: (next: number) => void;
  onAdjustDiet: (diet: 'veg' | 'nonveg' | 'jain', delta: number) => void;
  onGenerate: () => void;
  onSelectCombo: (combo: AiComboRecommendation) => void;
}

export const AiComboScreen: React.FC<AiComboScreenProps> = ({
  squadName,
  groupSize,
  budgetPerHead,
  vegCount,
  nonVegCount,
  jainCount,
  isGenerating,
  recommendations,
  selectedComboId,
  onBack,
  onChangeGroupSize,
  onChangeBudget,
  onAdjustDiet,
  onGenerate,
  onSelectCombo,
}) => {
  const totalBudget = groupSize * budgetPerHead;

  return (
    <div className="app-screen combo-screen">
      <header className="screen-topbar">
        <button type="button" className="icon-nav-btn" onClick={onBack} aria-label="Back to Home">
          <ArrowLeft size={18} />
        </button>
        <div className="screen-topbar-title">
          <h2>AI Budget Combo Builder</h2>
          <p>{squadName}</p>
        </div>
        <span className="mcp-chip-mini">
          <Sparkles size={11} /> MCP
        </span>
      </header>

      {/* Builder Controls Card */}
      <section className="builder-card">
        {/* Group Size */}
        <div className="builder-row">
          <div>
            <span className="builder-label">
              <Users size={14} /> Squad Size
            </span>
            <p className="builder-sub">Friends splitting this order</p>
          </div>
          <div className="stepper">
            <button
              type="button"
              onClick={() => onChangeGroupSize(Math.max(2, groupSize - 1))}
              aria-label="Decrease group size"
            >
              <Minus size={14} />
            </button>
            <strong>{groupSize}</strong>
            <button
              type="button"
              onClick={() => onChangeGroupSize(Math.min(10, groupSize + 1))}
              aria-label="Increase group size"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Budget Slider */}
        <div className="builder-budget-block">
          <div className="builder-budget-head">
            <span className="builder-label">Max Budget per Head</span>
            <span className="budget-readout">
              ₹{budgetPerHead} <small>(Total ₹{totalBudget})</small>
            </span>
          </div>
          <input
            type="range"
            min={110}
            max={300}
            step={10}
            value={budgetPerHead}
            onChange={(e) => onChangeBudget(Number(e.target.value))}
            className="budget-slider"
            aria-label="Budget per head"
          />
          <div className="budget-ticks">
            <span>₹110</span>
            <span>₹150</span>
            <span>₹220</span>
            <span>₹300</span>
          </div>
        </div>

        {/* Dietary Split */}
        <div className="diet-split-block">
          <span className="builder-label">Dietary Split (Auto-balances to {groupSize})</span>
          <div className="diet-pills-grid">
            <div className="diet-control veg">
              <div className="diet-dot-label">
                <span className="diet-dot veg" /> Veg
              </div>
              <div className="mini-stepper">
                <button type="button" onClick={() => onAdjustDiet('veg', -1)} aria-label="Decrease Veg">
                  −
                </button>
                <strong>{vegCount}</strong>
                <button type="button" onClick={() => onAdjustDiet('veg', 1)} aria-label="Increase Veg">
                  +
                </button>
              </div>
            </div>

            <div className="diet-control nonveg">
              <div className="diet-dot-label">
                <span className="diet-dot nonveg" /> Non-Veg
              </div>
              <div className="mini-stepper">
                <button
                  type="button"
                  onClick={() => onAdjustDiet('nonveg', -1)}
                  aria-label="Decrease Non-Veg"
                >
                  −
                </button>
                <strong>{nonVegCount}</strong>
                <button
                  type="button"
                  onClick={() => onAdjustDiet('nonveg', 1)}
                  aria-label="Increase Non-Veg"
                >
                  +
                </button>
              </div>
            </div>

            <div className="diet-control jain">
              <div className="diet-dot-label">
                <span className="diet-dot jain" /> Jain
              </div>
              <div className="mini-stepper">
                <button type="button" onClick={() => onAdjustDiet('jain', -1)} aria-label="Decrease Jain">
                  −
                </button>
                <strong>{jainCount}</strong>
                <button type="button" onClick={() => onAdjustDiet('jain', 1)} aria-label="Increase Jain">
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn-primary-full"
          onClick={onGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <>
              <Loader2 size={16} className="spin" />
              Querying Swiggy MCP &amp; Optimizing…
            </>
          ) : (
            <>
              <Sparkles size={16} />
              Find Best AI Squad Combos
            </>
          )}
        </button>
      </section>

      {/* Recommendations List */}
      <section className="screen-section">
        <div className="section-head">
          <h2>AI Ranked Combos ({recommendations.length})</h2>
          <span className="section-pill ok">Coupon Included</span>
        </div>

        {isGenerating ? (
          <div className="ai-skeleton-card">
            <div className="shimmer-line w-60" />
            <div className="shimmer-line w-90" />
            <div className="shimmer-line w-45" />
            <p className="ai-step-caption">
              Calling <code>search_restaurants</code> → <code>get_menu</code> on{' '}
              <code>mcp.swiggy.com/food</code>…
            </p>
          </div>
        ) : (
          <div className="combo-list">
            {recommendations.map((combo) => {
              const isSelected = selectedComboId === combo.id;
              return (
                <article
                  key={combo.id}
                  className={`combo-card ${combo.rank === 1 ? 'top-pick' : ''} ${
                    isSelected ? 'selected' : ''
                  }`}
                >
                  <div className="combo-card-top">
                    <div
                      className="rest-badge"
                      style={{ background: combo.restaurant.accentColor }}
                    >
                      {combo.restaurant.initials}
                    </div>
                    <div className="combo-rest-info">
                      <div className="combo-badge-row">
                        <span className={`combo-rank-badge rank-${combo.rank}`}>
                          {combo.badge}
                        </span>
                        <span className="rating-pill">
                          <Star size={10} fill="currentColor" /> {combo.restaurant.rating}
                        </span>
                      </div>
                      <h3>{combo.restaurant.name}</h3>
                      <p>
                        <Clock size={11} /> {combo.restaurant.deliveryMins} mins •{' '}
                        {combo.restaurant.distanceKm} km from gate
                      </p>
                    </div>
                    <div className="combo-price-col">
                      <strong className="per-head-price">₹{Math.round(combo.perHead)}</strong>
                      <small>/person</small>
                    </div>
                  </div>

                  <p className="combo-ai-note">
                    <Sparkles size={12} /> {combo.aiReason}
                  </p>

                  {/* Compact Item Breakdown */}
                  <ul className="combo-items-preview">
                    {combo.items.slice(0, 5).map((entry, idx) => (
                      <li key={`${combo.id}-${idx}`}>
                        <span className={`diet-dot ${entry.diet}`} />
                        <span className="combo-item-name">{entry.menuItem.name}</span>
                        <span className="combo-item-who">{entry.assignedLabel}</span>
                        <span className="combo-item-price">₹{entry.menuItem.price}</span>
                      </li>
                    ))}
                    {combo.items.length > 5 && (
                      <li className="more-items-note">
                        +{combo.items.length - 5} more items matched to your squad
                      </li>
                    )}
                  </ul>

                  <div className="combo-footer-math">
                    <div>
                      <span className="savings-chip">
                        <TrendingDown size={11} /> Save ₹{combo.totalSavings} vs solo
                      </span>
                      <span className="coupon-inline">
                        {combo.couponCode !== 'NONE'
                          ? `${combo.couponCode} (−₹${combo.couponDiscount})`
                          : 'No coupon needed'}
                      </span>
                    </div>
                    <span className="total-inline">Total ₹{combo.grandTotal}</span>
                  </div>

                  <button
                    type="button"
                    className={`btn-combo-select ${combo.rank === 1 ? 'primary' : ''}`}
                    onClick={() => onSelectCombo(combo)}
                  >
                    {isSelected ? (
                      <>
                        <CheckCircle2 size={15} /> Loaded in Cart — Continue
                      </>
                    ) : (
                      <>Load into Shared Cart</>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

