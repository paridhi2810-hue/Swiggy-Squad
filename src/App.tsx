import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  RotateCcw,
  Shield,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type {
  AiComboRecommendation,
  CampusPreset,
  CartItem,
  CouponOffer,
  InstamartItem,
  McpTraceEntry,
  OrderConfirmation,
  ScreenId,
  SquadMember,
} from './types';
import {
  CAMPUS_PRESETS,
  COUPONS,
  RESTAURANTS,
  SIMULATED_FRIEND_JOINS,
  buildMembersFromCounts,
  generateAiCombos,
} from './data/mockCampusData';
import { calculateBillBreakdown } from './utils/splitCalculator';
import { createMcpTrace } from './mcp/swiggyMcpClient';
import { HomeScreen } from './components/screens/HomeScreen';
import { AiComboScreen } from './components/screens/AiComboScreen';
import { LiveCartScreen } from './components/screens/LiveCartScreen';
import { UpiSplitScreen } from './components/screens/UpiSplitScreen';
import { McpTracePanel } from './components/McpTracePanel';

const INITIAL_PRESET = CAMPUS_PRESETS[0]; // Late Night Study: 5 friends, ₹150/head, 3V/2NV

const STEP_NAV: { id: ScreenId; num: string; label: string }[] = [
  { id: 'home', num: '1', label: 'Start Squad' },
  { id: 'combo', num: '2', label: 'AI Combo' },
  { id: 'cart', num: '3', label: 'Live Cart' },
  { id: 'split', num: '4', label: 'UPI Split' },
];

export function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [showMcpPanel, setShowMcpPanel] = useState<boolean>(true);
  const [squadCode, setSquadCode] = useState<string>('HOSTEL-C9');
  const [squadName, setSquadName] = useState<string>(INITIAL_PRESET.squadName);

  // AI Builder parameters
  const [groupSize, setGroupSize] = useState<number>(INITIAL_PRESET.groupSize);
  const [budgetPerHead, setBudgetPerHead] = useState<number>(INITIAL_PRESET.budgetPerHead);
  const [vegCount, setVegCount] = useState<number>(INITIAL_PRESET.vegCount);
  const [nonVegCount, setNonVegCount] = useState<number>(INITIAL_PRESET.nonVegCount);
  const [jainCount, setJainCount] = useState<number>(INITIAL_PRESET.jainCount);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Recommendations & Active Cart
  const [recommendations, setRecommendations] = useState<AiComboRecommendation[]>(() =>
    generateAiCombos({
      groupSize: INITIAL_PRESET.groupSize,
      budgetPerHead: INITIAL_PRESET.budgetPerHead,
      vegCount: INITIAL_PRESET.vegCount,
      nonVegCount: INITIAL_PRESET.nonVegCount,
      jainCount: INITIAL_PRESET.jainCount,
    })
  );
  const [selectedComboId, setSelectedComboId] = useState<string | null>(null);
  const [activeRestaurantId, setActiveRestaurantId] = useState<string>(RESTAURANTS[0].id);
  const [members, setMembers] = useState<SquadMember[]>(() =>
    buildMembersFromCounts(
      INITIAL_PRESET.vegCount,
      INITIAL_PRESET.nonVegCount,
      INITIAL_PRESET.jainCount
    )
  );
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedCoupon, setSelectedCoupon] = useState<CouponOffer | null>(COUPONS[0]);
  const [simulatedJoinIdx, setSimulatedJoinIdx] = useState<number>(0);
  const [hasSearchedIm, setHasSearchedIm] = useState<boolean>(false);

  // Checkout & Confirmation
  const [orderConfirmation, setOrderConfirmation] = useState<OrderConfirmation | null>(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState<boolean>(false);

  // MCP Trace Log & Toast
  const [traces, setTraces] = useState<McpTraceEntry[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const bootLoggedRef = useRef<boolean>(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const pushTrace = useCallback((entry: McpTraceEntry) => {
    setTraces((prev) => [entry, ...prev].slice(0, 60));
  }, []);

  const activeRestaurant = useMemo(
    () => RESTAURANTS.find((r) => r.id === activeRestaurantId) ?? RESTAURANTS[0],
    [activeRestaurantId]
  );

  // Seed cart from a combo cleanly
  const loadComboIntoState = useCallback(
    (combo: AiComboRecommendation, emitTrace = true) => {
      const nextMembers = buildMembersFromCounts(
        combo.items.filter((x) => x.diet === 'veg').length,
        combo.items.filter((x) => x.diet === 'nonveg').length,
        combo.items.filter((x) => x.diet === 'jain').length
      );

      const nextCart: CartItem[] = combo.items.map((entry, idx) => ({
        id: `cart-${entry.menuItem.id}-${idx}`,
        source: 'food',
        sourceId: entry.menuItem.id,
        name: entry.menuItem.name,
        price: entry.menuItem.price,
        quantity: 1,
        diet: entry.diet,
        assignedToMemberId: nextMembers[idx]?.id ?? nextMembers[0]?.id ?? 'mem-1',
        restaurantName: combo.restaurant.name,
      }));

      const matchedCoupon =
        COUPONS.find((c) => c.code === combo.couponCode) ?? COUPONS[0];

      setActiveRestaurantId(combo.restaurant.id);
      setSelectedComboId(combo.id);
      setMembers(nextMembers);
      setCartItems(nextCart);
      setSelectedCoupon(matchedCoupon);
      setSimulatedJoinIdx(0);
      setOrderConfirmation(null);

      if (emitTrace) {
        pushTrace(
          createMcpTrace({
            server: 'food',
            tool: 'update_cart',
            summary: `Synced ${nextCart.length} name-tagged items from ${combo.restaurant.name}`,
            args: {
              cart_id: 'sqd_4821',
              restaurant_id: combo.restaurant.id,
              items: nextCart.map((i) => ({
                item_id: i.sourceId,
                qty: i.quantity,
                member_tag: nextMembers.find((m) => m.id === i.assignedToMemberId)?.name,
              })),
            },
            result: {
              cart_id: 'sqd_4821',
              item_count: nextCart.length,
              food_subtotal_inr: combo.foodSubtotal,
            },
            baseLatencyMs: 120,
          })
        );

        pushTrace(
          createMcpTrace({
            server: 'food',
            tool: 'apply_coupon',
            summary: `Auto-applied ${matchedCoupon.code} (−₹${combo.couponDiscount})`,
            args: {
              cart_id: 'sqd_4821',
              coupon_code: matchedCoupon.code,
            },
            result: {
              applied: true,
              coupon_code: matchedCoupon.code,
              discount_inr: combo.couponDiscount,
              split_strategy: 'proportional_by_food_subtotal',
            },
            baseLatencyMs: 95,
          })
        );

        pushTrace(
          createMcpTrace({
            server: 'food',
            tool: 'get_bill_breakdown',
            summary: `₹${combo.grandTotal} total (₹${Math.round(combo.perHead)}/head)`,
            args: { cart_id: 'sqd_4821', group_size: nextMembers.length },
            result: {
              food_subtotal: combo.foodSubtotal,
              packaging_fee: combo.packagingFee,
              delivery_fee: combo.deliveryFee,
              platform_fee: combo.platformFee,
              gst_5_pct: combo.gstAmount,
              coupon_discount: -combo.couponDiscount,
              grand_total: combo.grandTotal,
              per_head_avg: combo.perHead,
            },
            baseLatencyMs: 110,
          })
        );
      }
    },
    [pushTrace]
  );

  // Initial boot setup (populate default cart silently + 1 discovery MCP trace)
  useEffect(() => {
    if (bootLoggedRef.current) return;
    bootLoggedRef.current = true;
    const defaultCombo = recommendations[0];
    if (defaultCombo) {
      loadComboIntoState(defaultCombo, false);
    }
    pushTrace(
      createMcpTrace({
        server: 'food',
        tool: 'search_restaurants',
        summary: 'Campus discovery near Hostel Block C (3 squad-friendly kitchens)',
        args: {
          lat: 19.1334,
          lng: 72.9133,
          zone: 'HOSTEL_GATE_CAMPUS',
          open_now: true,
          tags: ['group_combos', 'late_night'],
        },
        result: {
          count: RESTAURANTS.length,
          restaurants: RESTAURANTS.map((r) => ({
            id: r.id,
            name: r.name,
            rating: r.rating,
            eta_mins: r.deliveryMins,
          })),
        },
        baseLatencyMs: 135,
      })
    );
  }, [loadComboIntoState, pushTrace, recommendations]);

  const bill = useMemo(
    () =>
      calculateBillBreakdown({
        cartItems,
        members,
        basePackagingFee: activeRestaurant.packagingFee,
        baseDeliveryFee: activeRestaurant.deliveryFee,
        selectedCoupon,
        orderRef: squadCode,
      }),
    [cartItems, members, activeRestaurant, selectedCoupon, squadCode]
  );

  // Rebalance dietary counts when groupSize changes
  const handleChangeGroupSize = (nextSize: number) => {
    const clamped = Math.max(2, Math.min(10, nextSize));
    const diff = clamped - groupSize;
    setGroupSize(clamped);
    if (diff > 0) {
      setVegCount((v) => v + diff);
    } else if (diff < 0) {
      let rem = -diff;
      let v = vegCount;
      let nv = nonVegCount;
      let j = jainCount;
      while (rem > 0) {
        if (v >= nv && v >= j && v > 0) v--;
        else if (nv >= j && nv > 0) nv--;
        else if (j > 0) j--;
        else break;
        rem--;
      }
      setVegCount(v);
      setNonVegCount(nv);
      setJainCount(j);
    }
  };

  const handleAdjustDiet = (diet: 'veg' | 'nonveg' | 'jain', delta: number) => {
    const nextCounts = { veg: vegCount, nonveg: nonVegCount, jain: jainCount };
    const candidate = nextCounts[diet] + delta;
    if (candidate < 0 || candidate > groupSize) return;
    nextCounts[diet] = candidate;

    // Auto-balance another diet bucket so total always equals groupSize
    const otherDiets = (['veg', 'nonveg', 'jain'] as const).filter((d) => d !== diet);
    if (delta > 0) {
      const donor = otherDiets.find((d) => nextCounts[d] > 0);
      if (!donor) return;
      nextCounts[donor] -= 1;
    } else {
      nextCounts[otherDiets[0]] += 1;
    }

    setVegCount(nextCounts.veg);
    setNonVegCount(nextCounts.nonveg);
    setJainCount(nextCounts.jain);
  };

  const runAiGeneration = useCallback(
    (params?: {
      g: number;
      b: number;
      v: number;
      nv: number;
      j: number;
      label?: string;
    }) => {
      const g = params?.g ?? groupSize;
      const b = params?.b ?? budgetPerHead;
      const v = params?.v ?? vegCount;
      const nv = params?.nv ?? nonVegCount;
      const j = params?.j ?? jainCount;

      setIsGenerating(true);

      pushTrace(
        createMcpTrace({
          server: 'food',
          tool: 'search_restaurants',
          summary: `Filtering kitchens for ${g} friends • ≤₹${b}/head`,
          args: {
            group_size: g,
            max_budget_per_head_inr: b,
            diet_mix: { veg: v, non_veg: nv, jain: j },
            preset: params?.label ?? 'custom',
          },
          result: {
            matched_restaurants: RESTAURANTS.map((r) => r.id),
            total_budget_cap_inr: g * b,
          },
          baseLatencyMs: 145,
        })
      );

      window.setTimeout(() => {
        const nextRecs = generateAiCombos({
          groupSize: g,
          budgetPerHead: b,
          vegCount: v,
          nonVegCount: nv,
          jainCount: j,
        });
        setRecommendations(nextRecs);
        setSelectedComboId(null);
        setIsGenerating(false);

        const top = nextRecs[0];
        pushTrace(
          createMcpTrace({
            server: 'food',
            tool: 'get_menu',
            summary: `Fetched menus & built ${nextRecs.length} budget combos (Top: ₹${Math.round(
              top.perHead
            )}/head)`,
            args: {
              restaurant_ids: RESTAURANTS.map((r) => r.id),
              diet_filter: ['veg', 'nonveg', ...(j > 0 ? ['jain'] : [])],
            },
            result: {
              top_pick: {
                restaurant: top.restaurant.name,
                per_head_inr: Math.round(top.perHead),
                coupon_code: top.couponCode,
                savings_vs_solo_inr: top.totalSavings,
              },
            },
            baseLatencyMs: 190,
          })
        );
      }, 650);
    },
    [groupSize, budgetPerHead, vegCount, nonVegCount, jainCount, pushTrace]
  );

  const handleSelectPreset = (preset: CampusPreset) => {
    setSquadName(preset.squadName);
    setGroupSize(preset.groupSize);
    setBudgetPerHead(preset.budgetPerHead);
    setVegCount(preset.vegCount);
    setNonVegCount(preset.nonVegCount);
    setJainCount(preset.jainCount);
    setSquadCode(
      preset.id === 'late-night-study'
        ? 'HOSTEL-C9'
        : preset.id === 'hostel-wing'
        ? 'WING-3F'
        : 'FEST-CORE'
    );
    setActiveScreen('combo');
    runAiGeneration({
      g: preset.groupSize,
      b: preset.budgetPerHead,
      v: preset.vegCount,
      nv: preset.nonVegCount,
      j: preset.jainCount,
      label: preset.title,
    });
  };

  const handleStartCustomSquad = () => {
    setActiveScreen('combo');
    runAiGeneration();
  };

  const handleSelectCombo = (combo: AiComboRecommendation) => {
    loadComboIntoState(combo, true);
    setActiveScreen('cart');
    showToast(`Loaded ${combo.restaurant.name} combo into Live Cart!`);
  };

  const handleSimulateFriendJoin = () => {
    const nextFriend = SIMULATED_FRIEND_JOINS[simulatedJoinIdx];
    if (!nextFriend) return;

    const newMemberId = `mem-join-${simulatedJoinIdx + 1}`;
    const newMember: SquadMember = {
      id: newMemberId,
      name: nextFriend.name,
      initials: nextFriend.initials,
      color: nextFriend.color,
      diet: nextFriend.diet,
      upiHandle: nextFriend.upiHandle,
      hasPaid: false,
      statusNote: nextFriend.note,
    };

    const newItem: CartItem = {
      id: `cart-sim-${simulatedJoinIdx + 1}-${Date.now()}`,
      source: 'food',
      sourceId: `sim-item-${simulatedJoinIdx + 1}`,
      name: nextFriend.itemName,
      price: nextFriend.itemPrice,
      quantity: 1,
      diet: nextFriend.diet,
      assignedToMemberId: newMemberId,
      restaurantName: activeRestaurant.name,
    };

    const nextMembers = [...members, newMember];
    const nextCart = [...cartItems, newItem];
    setMembers(nextMembers);
    setCartItems(nextCart);
    setSimulatedJoinIdx((i) => i + 1);

    const updatedBill = calculateBillBreakdown({
      cartItems: nextCart,
      members: nextMembers,
      basePackagingFee: activeRestaurant.packagingFee,
      baseDeliveryFee: activeRestaurant.deliveryFee,
      selectedCoupon,
      orderRef: squadCode,
    });

    pushTrace(
      createMcpTrace({
        server: 'food',
        tool: 'update_cart',
        summary: `${nextFriend.name} joined & added ${nextFriend.itemName} (₹${nextFriend.itemPrice})`,
        args: {
          cart_id: 'sqd_4821',
          action: 'add_item',
          member: { name: nextFriend.name, upi: nextFriend.upiHandle },
          item: { name: nextFriend.itemName, price_inr: nextFriend.itemPrice, qty: 1 },
        },
        result: {
          active_members: nextMembers.length,
          new_grand_total_inr: updatedBill.grandTotal,
          new_per_head_avg: updatedBill.perHeadAverage,
        },
        baseLatencyMs: 112,
      })
    );

    showToast(`${nextFriend.name} joined & added ${nextFriend.itemName}!`);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    const nextCart = cartItems
      .map((item) =>
        item.id === itemId ? { ...item, quantity: item.quantity + delta } : item
      )
      .filter((item) => item.quantity > 0);

    if (nextCart.length === 0) {
      showToast('Keep at least 1 item in your Squad Cart');
      return;
    }

    const changed = cartItems.find((i) => i.id === itemId);
    setCartItems(nextCart);

    if (changed) {
      pushTrace(
        createMcpTrace({
          server: changed.source === 'im' ? 'im' : 'food',
          tool: changed.source === 'im' ? 'instamart_update_cart' : 'update_cart',
          summary: `${delta > 0 ? 'Increased' : 'Reduced'} ${changed.name}`,
          args: {
            cart_id: 'sqd_4821',
            item_id: changed.sourceId,
            delta,
          },
          result: {
            item_count: nextCart.reduce((s, i) => s + i.quantity, 0),
          },
          baseLatencyMs: 88,
        })
      );
    }
  };

  const handleAddInstamart = (addon: InstamartItem, splitShared: boolean) => {
    if (!hasSearchedIm) {
      setHasSearchedIm(true);
      pushTrace(
        createMcpTrace({
          server: 'im',
          tool: 'instamart_search',
          summary: 'Loaded chilled late-night snacks near Hostel Pod',
          args: {
            query: 'cold drinks snacks study night',
            pod_id: 'IM_CAMPUS_POD_04',
          },
          result: {
            eta_mins: 9,
            items_returned: 5,
          },
          baseLatencyMs: 104,
        })
      );
    }

    const existing = cartItems.find((i) => i.source === 'im' && i.sourceId === addon.id);
    const nextCart = existing
      ? cartItems.map((i) =>
          i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      : [
          ...cartItems,
          {
            id: `im-${addon.id}-${Date.now()}`,
            source: 'im' as const,
            sourceId: addon.id,
            name: addon.name,
            price: addon.price,
            quantity: 1,
            diet: addon.diet,
            assignedToMemberId: splitShared ? ('shared' as const) : members[0]?.id ?? 'mem-1',
            badge: 'Instamart',
          },
        ];

    setCartItems(nextCart);

    pushTrace(
      createMcpTrace({
        server: 'im',
        tool: 'instamart_update_cart',
        summary: `Added ${addon.name} (₹${addon.price}) • Split equally ÷${members.length}`,
        args: {
          cart_id: 'sqd_im_4821',
          sku_id: addon.id,
          qty_added: 1,
          split_mode: splitShared ? 'equal_all_members' : 'host',
        },
        result: {
          added: true,
          unit_price_inr: addon.price,
          per_friend_delta_inr: Math.round((addon.price / members.length) * 10) / 10,
        },
        baseLatencyMs: 96,
      })
    );

    showToast(`Added ${addon.name} (÷${members.length} split)!`);
  };

  const handleApplyCoupon = (coupon: CouponOffer) => {
    setSelectedCoupon(coupon);
    const updatedBill = calculateBillBreakdown({
      cartItems,
      members,
      basePackagingFee: activeRestaurant.packagingFee,
      baseDeliveryFee: activeRestaurant.deliveryFee,
      selectedCoupon: coupon,
      orderRef: squadCode,
    });

    pushTrace(
      createMcpTrace({
        server: 'food',
        tool: 'apply_coupon',
        summary: `Switched coupon to ${coupon.code} (−₹${updatedBill.couponDiscount})`,
        args: { cart_id: 'sqd_4821', coupon_code: coupon.code },
        result: {
          applied: true,
          discount_inr: updatedBill.couponDiscount,
          new_grand_total_inr: updatedBill.grandTotal,
        },
        baseLatencyMs: 92,
      })
    );

    showToast(`Applied ${coupon.code} — Saved ₹${updatedBill.couponDiscount}!`);
  };

  const handleProceedToSplit = () => {
    pushTrace(
      createMcpTrace({
        server: 'food',
        tool: 'get_bill_breakdown',
        summary: `Locked Auto UPI Split for ${members.length} friends (₹${bill.grandTotal})`,
        args: {
          cart_id: 'sqd_4821',
          split_mode: 'proportional_exact_rupee',
          members: members.map((m) => m.name),
        },
        result: {
          grand_total_inr: bill.grandTotal,
          shares: bill.memberSplits.map((s) => ({
            member: s.member.name,
            upi: s.member.upiHandle,
            amount_inr: s.finalAmount,
          })),
        },
        baseLatencyMs: 128,
      })
    );
    setActiveScreen('split');
  };

  const finalizeOrder = useCallback(
    (finalMembers: SquadMember[]) => {
      if (isPlacingOrder || orderConfirmation) return;
      setIsPlacingOrder(true);

      const hasIm = cartItems.some((i) => i.source === 'im');
      const orderId = `SWG-${Math.floor(482100 + Math.random() * 900)}`;
      const imSubId = hasIm ? `IM-${Math.floor(9120 + Math.random() * 90)}` : undefined;

      window.setTimeout(() => {
        pushTrace(
          createMcpTrace({
            server: 'food',
            tool: 'place_order',
            summary: `All ${finalMembers.length}/${finalMembers.length} UPI shares settled → Order #${orderId}`,
            args: {
              cart_id: 'sqd_4821',
              payment_mode: 'SQUAD_AUTO_UPI_POOL',
              settled_members: finalMembers.length,
              total_amount_inr: bill.grandTotal,
              sync_instamart_suborder: hasIm,
              drop_location: 'Hostel Block C, Main Gate',
            },
            result: {
              order_id: orderId,
              instamart_sub_order_id: imSubId ?? null,
              status: 'CONFIRMED',
              eta_mins: activeRestaurant.deliveryMins,
              delivery_partner: 'Vikram Singh',
            },
            baseLatencyMs: 210,
          })
        );

        setOrderConfirmation({
          orderId,
          instamartSubOrderId: imSubId,
          placedAt: new Date().toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          etaMins: activeRestaurant.deliveryMins,
          restaurantName: activeRestaurant.name,
          deliveryPartnerName: 'Vikram Singh',
          deliveryPartnerRating: 4.9,
          totalAmount: bill.grandTotal,
          paymentMode: 'Auto UPI Split Pool',
          hasInstamart: hasIm,
        });
        setIsPlacingOrder(false);
        showToast('All Paid! Squad Order Placed 🎉');
      }, 650);
    },
    [activeRestaurant, bill.grandTotal, cartItems, isPlacingOrder, orderConfirmation, pushTrace, showToast]
  );

  const handleMarkMemberPaid = (memberId: string, viaLabel = 'UPI Link') => {
    const timeStr = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const nextMembers = members.map((m) =>
      m.id === memberId ? { ...m, hasPaid: true, paidAt: timeStr, statusNote: viaLabel } : m
    );
    setMembers(nextMembers);

    const paidNow = nextMembers.find((m) => m.id === memberId);
    const paidCount = nextMembers.filter((m) => m.hasPaid).length;
    if (paidNow) {
      showToast(`${paidNow.name} paid! (${paidCount}/${nextMembers.length})`);
    }

    if (nextMembers.every((m) => m.hasPaid)) {
      finalizeOrder(nextMembers);
    }
  };

  const handleSimulateNextPaid = () => {
    const nextUnpaid = members.find((m) => !m.hasPaid);
    if (!nextUnpaid) return;
    handleMarkMemberPaid(nextUnpaid.id, 'Simulated UPI Success');
  };

  const handlePayAllDemo = () => {
    const timeStr = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const nextMembers = members.map((m) => ({
      ...m,
      hasPaid: true,
      paidAt: m.paidAt ?? timeStr,
      statusNote: 'Settled via UPI Pool',
    }));
    setMembers(nextMembers);
    finalizeOrder(nextMembers);
  };

  const handleResetDemo = () => {
    setSquadName(INITIAL_PRESET.squadName);
    setSquadCode('HOSTEL-C9');
    setGroupSize(INITIAL_PRESET.groupSize);
    setBudgetPerHead(INITIAL_PRESET.budgetPerHead);
    setVegCount(INITIAL_PRESET.vegCount);
    setNonVegCount(INITIAL_PRESET.nonVegCount);
    setJainCount(INITIAL_PRESET.jainCount);
    setHasSearchedIm(false);
    setOrderConfirmation(null);
    setIsPlacingOrder(false);
    const freshCombos = generateAiCombos({
      groupSize: INITIAL_PRESET.groupSize,
      budgetPerHead: INITIAL_PRESET.budgetPerHead,
      vegCount: INITIAL_PRESET.vegCount,
      nonVegCount: INITIAL_PRESET.nonVegCount,
      jainCount: INITIAL_PRESET.jainCount,
    });
    setRecommendations(freshCombos);
    loadComboIntoState(freshCombos[0], false);
    setActiveScreen('home');
    setTraces([
      createMcpTrace({
        server: 'food',
        tool: 'search_restaurants',
        summary: 'Session reset — campus discovery ready near Hostel Block C',
        args: { zone: 'HOSTEL_GATE_CAMPUS', open_now: true },
        result: { count: RESTAURANTS.length },
        baseLatencyMs: 118,
      }),
    ]);
    showToast('Demo reset to Step 1');
  };

  return (
    <div className="workspace-shell">
      {/* Compact Top Presenter Toolbar */}
      <header className="presenter-bar">
        <div className="presenter-brand">
          <div className="brand-dot-logo">S</div>
          <div>
            <span className="presenter-title">Swiggy Squad</span>
            <span className="presenter-pill-local">
              <Lock size={10} /> localhost only
            </span>
          </div>
        </div>

        <nav className="step-nav" aria-label="Prototype journey steps">
          {STEP_NAV.map((step) => (
            <button
              key={step.id}
              type="button"
              className={`step-pill ${activeScreen === step.id ? 'active' : ''}`}
              onClick={() => setActiveScreen(step.id)}
            >
              <span className="step-num">{step.num}</span>
              <span className="step-label">{step.label}</span>
            </button>
          ))}
        </nav>

        <div className="presenter-actions">
          <button
            type="button"
            className="toolbar-btn"
            onClick={handleResetDemo}
            title="Reset demo state"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
          <button
            type="button"
            className={`toolbar-btn mcp-toggle ${showMcpPanel ? 'active' : ''}`}
            onClick={() => setShowMcpPanel((v) => !v)}
          >
            <Terminal size={14} />
            <span>{showMcpPanel ? 'Hide MCP' : 'MCP Trace'}</span>
            <span className="trace-count-badge">{traces.length}</span>
          </button>
        </div>
      </header>

      {/* Main Split Stage: Mobile App + Toggleable MCP Trace Panel */}
      <main className={`demo-stage ${showMcpPanel ? 'with-panel' : 'solo'}`}>
        <div className="phone-stage">
          <div className="phone-frame" role="region" aria-label="Swiggy Squad Mobile Prototype">
            {/* Phone Notch Status Bar */}
            <div className="phone-statusbar">
              <span className="sb-time">23:32</span>
              <div className="phone-notch" />
              <div className="sb-icons">
                <span className="sb-signal">5G</span>
                <span className="sb-battery" />
              </div>
            </div>

            {/* Active App Screen */}
            <div className="phone-viewport">
              {activeScreen === 'home' && (
                <HomeScreen
                  squadCode={squadCode}
                  squadName={squadName}
                  onSelectPreset={handleSelectPreset}
                  onStartCustomSquad={handleStartCustomSquad}
                  onOpenCartPreview={() => setActiveScreen('cart')}
                />
              )}

              {activeScreen === 'combo' && (
                <AiComboScreen
                  squadName={squadName}
                  groupSize={groupSize}
                  budgetPerHead={budgetPerHead}
                  vegCount={vegCount}
                  nonVegCount={nonVegCount}
                  jainCount={jainCount}
                  isGenerating={isGenerating}
                  recommendations={recommendations}
                  selectedComboId={selectedComboId}
                  onBack={() => setActiveScreen('home')}
                  onChangeGroupSize={handleChangeGroupSize}
                  onChangeBudget={setBudgetPerHead}
                  onAdjustDiet={handleAdjustDiet}
                  onGenerate={() => runAiGeneration()}
                  onSelectCombo={handleSelectCombo}
                />
              )}

              {activeScreen === 'cart' && (
                <LiveCartScreen
                  squadName={squadName}
                  squadCode={squadCode}
                  restaurantName={activeRestaurant.name}
                  members={members}
                  cartItems={cartItems}
                  bill={bill}
                  budgetPerHead={budgetPerHead}
                  selectedCoupon={selectedCoupon}
                  canSimulateMoreFriends={simulatedJoinIdx < SIMULATED_FRIEND_JOINS.length}
                  onBack={() => setActiveScreen('combo')}
                  onSimulateFriendJoin={handleSimulateFriendJoin}
                  onUpdateQty={handleUpdateQty}
                  onAddInstamart={handleAddInstamart}
                  onApplyCoupon={handleApplyCoupon}
                  onProceedToSplit={handleProceedToSplit}
                />
              )}

              {activeScreen === 'split' && (
                <UpiSplitScreen
                  squadName={squadName}
                  bill={bill}
                  orderConfirmation={orderConfirmation}
                  isPlacingOrder={isPlacingOrder}
                  onBack={() => setActiveScreen('cart')}
                  onMarkMemberPaid={handleMarkMemberPaid}
                  onSimulateNextPaid={handleSimulateNextPaid}
                  onPayAllDemo={handlePayAllDemo}
                  onResetDemo={handleResetDemo}
                />
              )}
            </div>

            {/* Subtle Toast Notification Inside Phone */}
            {toast && (
              <div className="phone-toast" role="status">
                <CheckCircle2 size={14} />
                <span>{toast}</span>
              </div>
            )}

            <div className="phone-home-indicator" />
          </div>

          <p className="stage-caption">
            <Shield size={12} /> Confidential Campus Challenge Prototype • Simulated deterministic Swiggy MCP mode
          </p>
        </div>

        {showMcpPanel && (
          <McpTracePanel
            traces={traces}
            onClear={() => setTraces([])}
            onClose={() => setShowMcpPanel(false)}
          />
        )}
      </main>
    </div>
  );
}

export default App;

