export type ScreenId = 'home' | 'combo' | 'cart' | 'split';

export type DietType = 'veg' | 'nonveg' | 'jain';

export type McpServerId = 'food' | 'im';

export type McpToolName =
  | 'search_restaurants'
  | 'get_menu'
  | 'update_cart'
  | 'apply_coupon'
  | 'get_bill_breakdown'
  | 'place_order'
  | 'instamart_search'
  | 'instamart_update_cart';

export interface McpTraceEntry {
  id: string;
  timestamp: string;
  server: McpServerId;
  endpoint: string;
  tool: McpToolName;
  method: 'tools/call';
  status: 'ok' | 'pending' | 'error';
  latencyMs: number;
  summary: string;
  requestPayload: Record<string, unknown>;
  responsePayload: Record<string, unknown>;
}

export interface CampusPreset {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  groupSize: number;
  budgetPerHead: number;
  vegCount: number;
  nonVegCount: number;
  jainCount: number;
  timeHint: string;
  tag: string;
  gradient: string;
  squadName: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  shortDesc: string;
  price: number;
  diet: DietType;
  category: string;
  rating: number;
  isBestseller?: boolean;
  calories?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviewCount: string;
  deliveryMins: number;
  distanceKm: number;
  packagingFee: number;
  deliveryFee: number;
  offerTag: string;
  accentColor: string;
  initials: string;
  menu: MenuItem[];
}

export interface SquadMember {
  id: string;
  name: string;
  initials: string;
  color: string;
  diet: DietType;
  isHost?: boolean;
  upiHandle: string;
  hasPaid: boolean;
  paidAt?: string;
  statusNote?: string;
}

export interface CartItem {
  id: string;
  source: 'food' | 'im';
  sourceId: string;
  name: string;
  price: number;
  quantity: number;
  diet: DietType;
  assignedToMemberId: string | 'shared';
  restaurantName?: string;
  badge?: string;
}

export interface InstamartItem {
  id: string;
  name: string;
  volume: string;
  price: number;
  mrp: number;
  tag: string;
  emoji: string;
  diet: DietType;
}

export interface CouponOffer {
  code: string;
  title: string;
  description: string;
  minOrder: number;
  type: 'flat' | 'percent' | 'free_delivery';
  value: number;
  maxDiscount?: number;
  tag: string;
}

export interface AiComboRecommendation {
  id: string;
  rank: number;
  badge: string;
  restaurant: Restaurant;
  items: {
    menuItem: MenuItem;
    assignedLabel: string;
    diet: DietType;
  }[];
  foodSubtotal: number;
  packagingFee: number;
  deliveryFee: number;
  platformFee: number;
  gstAmount: number;
  couponCode: string;
  couponDiscount: number;
  grandTotal: number;
  perHead: number;
  soloEquivalent: number;
  totalSavings: number;
  aiReason: string;
  withinBudget: boolean;
}

export interface MemberSplitBreakdown {
  member: SquadMember;
  foodSubtotal: number;
  instamartSubtotal: number;
  rawItemTotal: number;
  packagingShare: number;
  gstShare: number;
  deliveryShare: number;
  platformShare: number;
  couponShare: number;
  roundingAdjustment: number;
  finalAmount: number;
  items: { name: string; qty: number; sharePrice: number; isShared: boolean; source: 'food' | 'im' }[];
  upiLink: string;
}

export interface BillBreakdown {
  foodSubtotal: number;
  instamartSubtotal: number;
  packagingFee: number;
  deliveryFee: number;
  platformFee: number;
  gstAmount: number;
  appliedCoupon: CouponOffer | null;
  couponDiscount: number;
  grandTotal: number;
  perHeadAverage: number;
  soloEstimatedTotal: number;
  groupSavings: number;
  memberSplits: MemberSplitBreakdown[];
}

export interface OrderConfirmation {
  orderId: string;
  instamartSubOrderId?: string;
  placedAt: string;
  etaMins: number;
  restaurantName: string;
  deliveryPartnerName: string;
  deliveryPartnerRating: number;
  totalAmount: number;
  paymentMode: string;
  hasInstamart: boolean;
}

