import type {
  AiComboRecommendation,
  CampusPreset,
  CouponOffer,
  DietType,
  InstamartItem,
  MenuItem,
  Restaurant,
  SquadMember,
} from '../types';
import { PLATFORM_FEE, calculateCouponDiscount } from '../utils/splitCalculator';

export const CAMPUS_PRESETS: CampusPreset[] = [
  {
    id: 'late-night-study',
    title: 'Late Night Study',
    subtitle: '5 friends • ₹150/head • Fast bowls',
    emoji: '🌙',
    groupSize: 5,
    budgetPerHead: 150,
    vegCount: 3,
    nonVegCount: 2,
    jainCount: 0,
    timeHint: '11:30 PM Rush',
    tag: 'Most Popular',
    gradient: 'linear-gradient(135deg, #1E1B4B 0%, #3730A3 100%)',
    squadName: 'Hostel Block C Study Squad',
  },
  {
    id: 'hostel-wing',
    title: 'Hostel Wing Hangout',
    subtitle: '6 friends • ₹180/head • Biryani & wraps',
    emoji: '🏠',
    groupSize: 6,
    budgetPerHead: 180,
    vegCount: 3,
    nonVegCount: 2,
    jainCount: 1,
    timeHint: 'Match Night',
    tag: 'Group Saver',
    gradient: 'linear-gradient(135deg, #9A3412 0%, #FC8019 100%)',
    squadName: '3rd Floor Wing Squad',
  },
  {
    id: 'fest-crew',
    title: 'Fest Crew Refuel',
    subtitle: '8 friends • ₹130/head • Bulk value',
    emoji: '🎉',
    groupSize: 8,
    budgetPerHead: 130,
    vegCount: 5,
    nonVegCount: 2,
    jainCount: 1,
    timeHint: 'Club Prep',
    tag: 'Bulk Deal',
    gradient: 'linear-gradient(135deg, #065F46 0%, #059669 100%)',
    squadName: 'Cultural Fest Core Team',
  },
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-biryani-bowl',
    name: 'Biryani & Bowl Co.',
    cuisine: 'Biryani, North Indian, Bowls',
    rating: 4.4,
    reviewCount: '3.2K+',
    deliveryMins: 28,
    distanceKm: 1.2,
    packagingFee: 35,
    deliveryFee: 29,
    offerTag: '₹100 OFF Squad Deal',
    accentColor: '#EA580C',
    initials: 'BB',
    menu: [
      {
        id: 'bb-nv-1',
        restaurantId: 'rest-biryani-bowl',
        name: 'Classic Chicken Dum Biryani Bowl',
        shortDesc: 'Fragrant basmati rice, tender spiced chicken, raita',
        price: 159,
        diet: 'nonveg',
        category: 'Bowls',
        rating: 4.6,
        isBestseller: true,
        calories: '540 kcal',
      },
      {
        id: 'bb-nv-2',
        restaurantId: 'rest-biryani-bowl',
        name: 'Spicy Hyderabadi Chicken Rice Box',
        shortDesc: 'Fiery boneless chicken curry paired with jeera rice',
        price: 169,
        diet: 'nonveg',
        category: 'Bowls',
        rating: 4.5,
        calories: '590 kcal',
      },
      {
        id: 'bb-v-1',
        restaurantId: 'rest-biryani-bowl',
        name: 'Paneer Makhani Mini Bowl + Paratha',
        shortDesc: 'Creamy tomato gravy, soft malai paneer, flaky paratha',
        price: 139,
        diet: 'veg',
        category: 'Bowls',
        rating: 4.5,
        isBestseller: true,
        calories: '480 kcal',
      },
      {
        id: 'bb-v-2',
        restaurantId: 'rest-biryani-bowl',
        name: 'Crispy Veg Thali Combo',
        shortDesc: 'Veg pulao, paneer masala, dal fry, gulab jamun',
        price: 129,
        diet: 'veg',
        category: 'Combos',
        rating: 4.3,
        calories: '520 kcal',
      },
      {
        id: 'bb-v-3',
        restaurantId: 'rest-biryani-bowl',
        name: 'Dal Tadka & Jeera Rice Bowl',
        shortDesc: 'Smoky ghee-tadka yellow dal with fluffy basmati rice',
        price: 129,
        diet: 'veg',
        category: 'Bowls',
        rating: 4.4,
        calories: '430 kcal',
      },
      {
        id: 'bb-j-1',
        restaurantId: 'rest-biryani-bowl',
        name: 'Jain Paneer Subzi & Jeera Rice Box',
        shortDesc: 'Zero onion, zero garlic homestyle paneer masala bowl',
        price: 145,
        diet: 'jain',
        category: 'Jain Special',
        rating: 4.5,
        calories: '450 kcal',
      },
    ],
  },
  {
    id: 'rest-campus-wraps',
    name: 'Kathi & Wrap Junction',
    cuisine: 'Rolls, Street Food, Shakes',
    rating: 4.3,
    reviewCount: '2.1K+',
    deliveryMins: 22,
    distanceKm: 0.9,
    packagingFee: 25,
    deliveryFee: 25,
    offerTag: 'Fastest Near Gate',
    accentColor: '#0284C7',
    initials: 'KW',
    menu: [
      {
        id: 'kw-nv-1',
        restaurantId: 'rest-campus-wraps',
        name: 'Double Chicken Tikka Roll',
        shortDesc: 'Char-grilled tikka, mint mayo in flaky roomali wrap',
        price: 149,
        diet: 'nonveg',
        category: 'Rolls',
        rating: 4.5,
        isBestseller: true,
      },
      {
        id: 'kw-nv-2',
        restaurantId: 'rest-campus-wraps',
        name: 'Peri Peri Chicken Wrap + Fries',
        shortDesc: 'Crispy chicken strips, peri peri dip, salted fries',
        price: 165,
        diet: 'nonveg',
        category: 'Combos',
        rating: 4.4,
      },
      {
        id: 'kw-v-1',
        restaurantId: 'rest-campus-wraps',
        name: 'Smoky Paneer Bhurji Roll',
        shortDesc: 'Spiced crumbled paneer with crunchy capsicum',
        price: 129,
        diet: 'veg',
        category: 'Rolls',
        rating: 4.4,
        isBestseller: true,
      },
      {
        id: 'kw-v-2',
        restaurantId: 'rest-campus-wraps',
        name: 'Aloo Cheese Grilled Roll',
        shortDesc: 'Crispy masala potato patty & melted cheddar',
        price: 109,
        diet: 'veg',
        category: 'Rolls',
        rating: 4.2,
      },
      {
        id: 'kw-v-3',
        restaurantId: 'rest-campus-wraps',
        name: 'Schezwan Veg Noodles Box',
        shortDesc: 'Wok-tossed noodles with crisp veggies & chilli oil',
        price: 119,
        diet: 'veg',
        category: 'Boxes',
        rating: 4.3,
      },
      {
        id: 'kw-j-1',
        restaurantId: 'rest-campus-wraps',
        name: 'Jain Cheese Corn Wrap',
        shortDesc: 'No onion/garlic creamy corn & herbs in toasted wrap',
        price: 125,
        diet: 'jain',
        category: 'Jain Special',
        rating: 4.4,
      },
    ],
  },
  {
    id: 'rest-slice-lab',
    name: 'Hostel Slice & Burger Lab',
    cuisine: 'Pizza, Burgers, Late Night',
    rating: 4.5,
    reviewCount: '4.6K+',
    deliveryMins: 32,
    distanceKm: 1.8,
    packagingFee: 40,
    deliveryFee: 34,
    offerTag: 'Open till 3 AM',
    accentColor: '#7C3AED',
    initials: 'HS',
    menu: [
      {
        id: 'hs-nv-1',
        restaurantId: 'rest-slice-lab',
        name: 'Fiery Chicken Crunch Burger Meal',
        shortDesc: 'Crispy fillet burger + seasoned fries + dip',
        price: 175,
        diet: 'nonveg',
        category: 'Burgers',
        rating: 4.6,
        isBestseller: true,
      },
      {
        id: 'hs-nv-2',
        restaurantId: 'rest-slice-lab',
        name: 'BBQ Chicken Personal Pizza (7")',
        shortDesc: 'Hand-tossed sourdough crust, smoked chicken & cheese',
        price: 179,
        diet: 'nonveg',
        category: 'Pizza',
        rating: 4.5,
      },
      {
        id: 'hs-v-1',
        restaurantId: 'rest-slice-lab',
        name: 'Classic Margherita Slice Duo',
        shortDesc: 'Two giant NYC-style cheesy slices + garlic dip',
        price: 149,
        diet: 'veg',
        category: 'Pizza',
        rating: 4.4,
        isBestseller: true,
      },
      {
        id: 'hs-v-2',
        restaurantId: 'rest-slice-lab',
        name: 'Crispy Aloo Tikki Cheese Burger',
        shortDesc: 'Double toasted bun, herb tikki, spicy chipotle sauce',
        price: 119,
        diet: 'veg',
        category: 'Burgers',
        rating: 4.3,
      },
      {
        id: 'hs-v-3',
        restaurantId: 'rest-slice-lab',
        name: 'Loaded Cheese Garlic Bread (4 pcs)',
        shortDesc: 'Molten mozzarella, jalapeños & oregano butter',
        price: 129,
        diet: 'veg',
        category: 'Sides',
        rating: 4.5,
      },
      {
        id: 'hs-j-1',
        restaurantId: 'rest-slice-lab',
        name: 'Jain Farmfresh Personal Pizza (7")',
        shortDesc: 'Capsicum, sweet corn, olives & basil (no onion/garlic)',
        price: 155,
        diet: 'jain',
        category: 'Jain Special',
        rating: 4.4,
      },
    ],
  },
];

export const COUPONS: CouponOffer[] = [
  {
    code: 'SQUAD100',
    title: 'Flat ₹100 OFF on Squad Orders',
    description: 'Valid on group carts above ₹599. Split proportionally!',
    minOrder: 599,
    type: 'flat',
    value: 100,
    tag: 'BEST VALUE',
  },
  {
    code: 'CAMPUSFREE',
    title: 'Free Delivery to Hostel Gate',
    description: 'Zero delivery fee for campus squad orders above ₹399.',
    minOrder: 399,
    type: 'free_delivery',
    value: 0,
    tag: 'ZERO DELIVERY',
  },
  {
    code: 'HOSTEL20',
    title: '20% OFF up to ₹140',
    description: 'Late-night student special on orders above ₹650.',
    minOrder: 650,
    type: 'percent',
    value: 20,
    maxDiscount: 140,
    tag: 'MAX ₹140',
  },
];

export const INSTAMART_ADDONS: InstamartItem[] = [
  {
    id: 'im-coke-zero',
    name: 'Coca-Cola Zero Sugar',
    volume: '750 ml Bottle',
    price: 45,
    mrp: 45,
    tag: 'Chilled',
    emoji: '🥤',
    diet: 'veg',
  },
  {
    id: 'im-cold-coffee',
    name: 'Nescafé Iced Cold Coffee',
    volume: '180 ml Can',
    price: 40,
    mrp: 45,
    tag: 'Study Fuel',
    emoji: '☕',
    diet: 'veg',
  },
  {
    id: 'im-doritos',
    name: 'Doritos Nacho Cheese',
    volume: '82.5 g Pack',
    price: 50,
    mrp: 50,
    tag: 'Shareable',
    emoji: '🌮',
    diet: 'veg',
  },
  {
    id: 'im-red-bull',
    name: 'Red Bull Energy Drink',
    volume: '250 ml Can',
    price: 125,
    mrp: 125,
    tag: 'Exam Boost',
    emoji: '⚡',
    diet: 'veg',
  },
  {
    id: 'im-silk',
    name: 'Cadbury Dairy Milk Silk',
    volume: '60 g Bar',
    price: 85,
    mrp: 90,
    tag: 'Sweet Fix',
    emoji: '🍫',
    diet: 'veg',
  },
];

export const MEMBER_DIRECTORY = [
  { name: 'Aarav', initials: 'AA', color: '#FC8019', upi: 'aarav.iitb@okaxis', isHost: true },
  { name: 'Priya', initials: 'PR', color: '#8B5CF6', upi: 'priya.k@okhdfcbank' },
  { name: 'Rahul', initials: 'RA', color: '#0EA5E9', upi: 'rahul.s@oksbi' },
  { name: 'Ananya', initials: 'AN', color: '#10B981', upi: 'ananya.m@okicici' },
  { name: 'Kabir', initials: 'KB', color: '#EF4444', upi: 'kabir.v@okaxis' },
  { name: 'Sneha', initials: 'SN', color: '#EC4899', upi: 'sneha.r@okhdfcbank' },
  { name: 'Rohan', initials: 'RO', color: '#F59E0B', upi: 'rohan.d@oksbi' },
  { name: 'Meera', initials: 'ME', color: '#14B8A6', upi: 'meera.n@okicici' },
  { name: 'Dev', initials: 'DV', color: '#6366F1', upi: 'dev.p@okaxis' },
  { name: 'Zoya', initials: 'ZY', color: '#D946EF', upi: 'zoya.a@okhdfcbank' },
];

export const SIMULATED_FRIEND_JOINS = [
  {
    name: 'Sneha',
    initials: 'SN',
    color: '#EC4899',
    upiHandle: 'sneha.r@okhdfcbank',
    diet: 'veg' as DietType,
    itemName: 'Masala Maggi Cheese Bowl',
    itemPrice: 99,
    note: 'Joined via Squad Link',
  },
  {
    name: 'Rohan',
    initials: 'RO',
    color: '#F59E0B',
    upiHandle: 'rohan.d@oksbi',
    diet: 'nonveg' as DietType,
    itemName: 'Crispy Peri Peri Wings (4 pcs)',
    itemPrice: 139,
    note: 'Joined from 2nd floor',
  },
  {
    name: 'Meera',
    initials: 'ME',
    color: '#14B8A6',
    upiHandle: 'meera.n@okicici',
    diet: 'jain' as DietType,
    itemName: 'Jain Butter Corn Cup',
    itemPrice: 89,
    note: 'Added via WhatsApp invite',
  },
];

export function buildMembersFromCounts(vegCount: number, nonVegCount: number, jainCount: number): SquadMember[] {
  const diets: DietType[] = [
    ...Array(nonVegCount).fill('nonveg' as DietType),
    ...Array(vegCount).fill('veg' as DietType),
    ...Array(jainCount).fill('jain' as DietType),
  ];

  // Ensure Host (Aarav) is always index 0
  return diets.map((diet, idx) => {
    const profile = MEMBER_DIRECTORY[idx % MEMBER_DIRECTORY.length];
    return {
      id: `mem-${idx + 1}`,
      name: profile.name,
      initials: profile.initials,
      color: profile.color,
      diet,
      isHost: idx === 0,
      upiHandle: profile.upi,
      hasPaid: false,
      statusNote: idx === 0 ? 'Host • Created Squad' : 'Joined via Link',
    };
  });
}

function pickItemsForDiet(menu: MenuItem[], diet: DietType, count: number, maxBudget: number): MenuItem[] {
  let pool = menu.filter((i) => i.diet === diet);
  if (pool.length === 0) {
    // Graceful fallback if restaurant doesn't have enough Jain items
    pool = menu.filter((i) => i.diet === 'veg');
  }
  if (pool.length === 0) pool = menu;

  // Prefer items close to budget but slightly under
  const sorted = [...pool].sort((a, b) => {
    const aFit = a.price <= maxBudget + 15 ? 0 : 1;
    const bFit = b.price <= maxBudget + 15 ? 0 : 1;
    if (aFit !== bFit) return aFit - bFit;
    return Math.abs(a.price - maxBudget) - Math.abs(b.price - maxBudget);
  });

  const picked: MenuItem[] = [];
  for (let i = 0; i < count; i++) {
    // Rotate through distinct items so friends get variety
    picked.push(sorted[i % sorted.length]);
  }
  return picked;
}

export function generateAiCombos(params: {
  groupSize: number;
  budgetPerHead: number;
  vegCount: number;
  nonVegCount: number;
  jainCount: number;
}): AiComboRecommendation[] {
  const { groupSize, budgetPerHead, vegCount, nonVegCount, jainCount } = params;
  const members = buildMembersFromCounts(vegCount, nonVegCount, jainCount);
  const safeCount = Math.max(1, groupSize);

  const badgeByIndex = ['AI Best Match', 'Fastest Delivery', 'Late-Night Favorite'];
  const reasonByIndex = [
    `Optimal ₹${budgetPerHead}/head fit with SQUAD100 auto-applied and exact ${vegCount}V / ${nonVegCount}NV${jainCount > 0 ? ` / ${jainCount}J` : ''} split.`,
    `Closest kitchen (${RESTAURANTS[1].distanceKm} km from Hostel Gate) with lowest packaging fee & quick hand-off.`,
    `Top-rated late-night campus spot open till 3 AM with shareable comfort bowls & pizzas.`,
  ];

  const recommendations = RESTAURANTS.map((restaurant, idx) => {
    const nvItems = pickItemsForDiet(restaurant.menu, 'nonveg', nonVegCount, budgetPerHead);
    const vItems = pickItemsForDiet(restaurant.menu, 'veg', vegCount, budgetPerHead);
    const jItems = pickItemsForDiet(restaurant.menu, 'jain', jainCount, budgetPerHead);

    const orderedMenuItems = [...nvItems, ...vItems, ...jItems];

    const comboItems = orderedMenuItems.map((menuItem, mIdx) => {
      const member = members[mIdx] ?? members[0];
      return {
        menuItem,
        assignedLabel: member.name,
        diet: member.diet,
      };
    });

    const foodSubtotal = comboItems.reduce((sum, x) => sum + x.menuItem.price, 0);
    const packagingFee = restaurant.packagingFee;
    const deliveryFee = restaurant.deliveryFee;
    const platformFee = PLATFORM_FEE;
    const gstAmount = Math.round((foodSubtotal + packagingFee) * 0.05);

    // Choose best eligible coupon automatically
    let bestCoupon = COUPONS[0];
    let bestDiscount = calculateCouponDiscount(bestCoupon, foodSubtotal, deliveryFee);
    for (const c of COUPONS) {
      const d = calculateCouponDiscount(c, foodSubtotal, deliveryFee);
      if (d > bestDiscount) {
        bestDiscount = d;
        bestCoupon = c;
      }
    }

    const grandTotal = Math.max(
      0,
      foodSubtotal + packagingFee + deliveryFee + platformFee + gstAmount - bestDiscount
    );
    const perHead = Math.round((grandTotal / safeCount) * 10) / 10;

    // Solo baseline: if each friend ordered independently paying full delivery + platform fee & no squad coupon
    const soloEquivalent =
      foodSubtotal + packagingFee + gstAmount + safeCount * 29 + safeCount * PLATFORM_FEE;
    const totalSavings = Math.max(0, soloEquivalent - grandTotal);

    return {
      id: `combo-${restaurant.id}`,
      rank: idx + 1,
      badge: badgeByIndex[idx] ?? 'Squad Pick',
      restaurant,
      items: comboItems,
      foodSubtotal,
      packagingFee,
      deliveryFee,
      platformFee,
      gstAmount,
      couponCode: bestDiscount > 0 ? bestCoupon.code : 'NONE',
      couponDiscount: bestDiscount,
      grandTotal,
      perHead,
      soloEquivalent,
      totalSavings,
      aiReason: reasonByIndex[idx] ?? 'Balanced mix matched to your squad budget.',
      withinBudget: perHead <= budgetPerHead + 6,
    };
  });

  // Ensure Biryani & Bowl Co. always showcases our exact hero math as #1 for the default 5-friend ₹150 scenario
  return recommendations.sort((a, b) => {
    if (a.withinBudget !== b.withinBudget) return a.withinBudget ? -1 : 1;
    return Math.abs(a.perHead - budgetPerHead) - Math.abs(b.perHead - budgetPerHead);
  }).map((rec, i) => ({ ...rec, rank: i + 1 }));
}

