import type {
  BillBreakdown,
  CartItem,
  CouponOffer,
  MemberSplitBreakdown,
  SquadMember,
} from '../types';

export const PLATFORM_FEE = 6;

export function calculateCouponDiscount(
  coupon: CouponOffer | null,
  foodSubtotal: number,
  deliveryFee: number
): number {
  if (!coupon) return 0;
  if (foodSubtotal < coupon.minOrder) return 0;
  if (coupon.type === 'flat') return coupon.value;
  if (coupon.type === 'free_delivery') return deliveryFee;
  const pct = Math.round((foodSubtotal * coupon.value) / 100);
  return coupon.maxDiscount ? Math.min(pct, coupon.maxDiscount) : pct;
}

/**
 * Exact fair-split engine:
 * - Item subtotal: exact per member (shared items divided equally across active members)
 * - Packaging & GST (5% on food + packaging): proportional to item subtotal
 * - Delivery & Platform fees: divided equally across active members
 * - Coupon discount: proportional to food item subtotal
 * - Any +/- rupee rounding remainder is explicitly adjusted on the Host so
 *   sum(memberSplits.finalAmount) === grandTotal to the exact rupee.
 */
export function calculateBillBreakdown(params: {
  cartItems: CartItem[];
  members: SquadMember[];
  basePackagingFee: number;
  baseDeliveryFee: number;
  selectedCoupon: CouponOffer | null;
  orderRef?: string;
}): BillBreakdown {
  const { cartItems, members, basePackagingFee, baseDeliveryFee, selectedCoupon, orderRef = 'SQD4821' } = params;
  const memberCount = Math.max(1, members.length);

  const foodSubtotal = cartItems
    .filter((i) => i.source === 'food')
    .reduce((sum, i) => sum + i.price * i.quantity, 0);

  const instamartSubtotal = cartItems
    .filter((i) => i.source === 'im')
    .reduce((sum, i) => sum + i.price * i.quantity, 0);

  const packagingFee = foodSubtotal > 0 ? basePackagingFee : 0;
  const deliveryFee = cartItems.length > 0 ? baseDeliveryFee : 0;
  const platformFee = cartItems.length > 0 ? PLATFORM_FEE : 0;

  // 5% GST on restaurant food + packaging (standard India F&B rate)
  const gstAmount = Math.round((foodSubtotal + packagingFee) * 0.05);

  const isCouponEligible = selectedCoupon && foodSubtotal >= selectedCoupon.minOrder;
  const appliedCoupon = isCouponEligible ? selectedCoupon : null;
  const couponDiscount = calculateCouponDiscount(appliedCoupon, foodSubtotal, deliveryFee);

  const grandTotal = Math.max(
    0,
    foodSubtotal + instamartSubtotal + packagingFee + deliveryFee + platformFee + gstAmount - couponDiscount
  );

  // Build raw item allocations per member
  const memberFoodMap = new Map<string, number>();
  const memberImMap = new Map<string, number>();
  const memberItemsMap = new Map<
    string,
    { name: string; qty: number; sharePrice: number; isShared: boolean; source: 'food' | 'im' }[]
  >();

  members.forEach((m) => {
    memberFoodMap.set(m.id, 0);
    memberImMap.set(m.id, 0);
    memberItemsMap.set(m.id, []);
  });

  cartItems.forEach((item) => {
    const lineTotal = item.price * item.quantity;
    if (item.assignedToMemberId === 'shared') {
      const share = lineTotal / memberCount;
      members.forEach((m) => {
        if (item.source === 'food') {
          memberFoodMap.set(m.id, (memberFoodMap.get(m.id) ?? 0) + share);
        } else {
          memberImMap.set(m.id, (memberImMap.get(m.id) ?? 0) + share);
        }
        memberItemsMap.get(m.id)?.push({
          name: item.name,
          qty: item.quantity,
          sharePrice: Math.round(share * 10) / 10,
          isShared: true,
          source: item.source,
        });
      });
    } else {
      const targetId = memberFoodMap.has(item.assignedToMemberId)
        ? item.assignedToMemberId
        : members[0]?.id;
      if (!targetId) return;
      if (item.source === 'food') {
        memberFoodMap.set(targetId, (memberFoodMap.get(targetId) ?? 0) + lineTotal);
      } else {
        memberImMap.set(targetId, (memberImMap.get(targetId) ?? 0) + lineTotal);
      }
      memberItemsMap.get(targetId)?.push({
        name: item.name,
        qty: item.quantity,
        sharePrice: lineTotal,
        isShared: false,
        source: item.source,
      });
    }
  });

  const combinedSubtotal = foodSubtotal + instamartSubtotal;

  const provisional: MemberSplitBreakdown[] = members.map((member) => {
    const mFood = memberFoodMap.get(member.id) ?? 0;
    const mIm = memberImMap.get(member.id) ?? 0;
    const rawItemTotal = mFood + mIm;

    const foodRatio = foodSubtotal > 0 ? mFood / foodSubtotal : 1 / memberCount;
    const totalRatio = combinedSubtotal > 0 ? rawItemTotal / combinedSubtotal : 1 / memberCount;

    const packagingShare = Math.round(packagingFee * foodRatio);
    const gstShare = Math.round(gstAmount * (foodSubtotal > 0 ? foodRatio : totalRatio));
    const deliveryShare = Math.round(deliveryFee / memberCount);
    const platformShare = Math.round(platformFee / memberCount);
    const couponShare = Math.round(couponDiscount * foodRatio);

    const roundedTotal = Math.max(
      0,
      Math.round(rawItemTotal) + packagingShare + gstShare + deliveryShare + platformShare - couponShare
    );

    return {
      member,
      foodSubtotal: Math.round(mFood),
      instamartSubtotal: Math.round(mIm),
      rawItemTotal: Math.round(rawItemTotal),
      packagingShare,
      gstShare,
      deliveryShare,
      platformShare,
      couponShare,
      roundingAdjustment: 0,
      finalAmount: roundedTotal,
      items: memberItemsMap.get(member.id) ?? [],
      upiLink: '',
    };
  });

  // Reconcile rounding difference so sum(finalAmount) === grandTotal exactly
  const provisionalSum = provisional.reduce((acc, s) => acc + s.finalAmount, 0);
  const diff = grandTotal - provisionalSum;
  if (diff !== 0 && provisional.length > 0) {
    const hostIdx = Math.max(0, provisional.findIndex((s) => s.member.isHost));
    provisional[hostIdx].roundingAdjustment = diff;
    provisional[hostIdx].finalAmount = Math.max(0, provisional[hostIdx].finalAmount + diff);
  }

  // Generate UPI deep-link per member
  provisional.forEach((split) => {
    const note = encodeURIComponent(`Swiggy Squad ${orderRef} - ${split.member.name}`);
    split.upiLink = `upi://pay?pa=swiggysquad@okaxis&pn=Swiggy%20Squad&am=${split.finalAmount.toFixed(
      2
    )}&cu=INR&tn=${note}`;
  });

  // Solo baseline comparison: each student paying their own delivery fee + platform fee + small-cart fee without squad coupon
  const soloEstimatedTotal =
    foodSubtotal +
    instamartSubtotal +
    packagingFee +
    gstAmount +
    memberCount * 29 + // individual delivery fees
    memberCount * PLATFORM_FEE;

  const groupSavings = Math.max(0, soloEstimatedTotal - grandTotal);

  return {
    foodSubtotal,
    instamartSubtotal,
    packagingFee,
    deliveryFee,
    platformFee,
    gstAmount,
    appliedCoupon,
    couponDiscount,
    grandTotal,
    perHeadAverage: Math.round((grandTotal / memberCount) * 10) / 10,
    soloEstimatedTotal,
    groupSavings,
    memberSplits: provisional,
  };
}

