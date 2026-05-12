// Y'atous mock data — seed db.json
export type KYCLevel = 0 | 1 | 2 | 3;
export type KYCStatus = "verified" | "pending" | "rejected";
export type MemberTier = "Bronze" | "Silver" | "Gold";
export type CycleStatus = "open" | "active" | "completed" | "cancelled";
export type PaymentMethod = "wave" | "orange-money" | "free-money";
export type PaymentStatus = "completed" | "pending" | "failed";
export type OrderStatus = "pending" | "paid" | "processing" | "shipped" | "delivered" | "cancelled";
export type SaleMode = "cash" | "cycle" | "both";
export type PaymentFrequency = "weekly" | "semi-monthly" | "monthly";
export type PaymentType = "deposit" | "installment" | "cash";
export type Category = "Cuisine & Maison" | "Mode & Accessoires" | "Petite Électronique";
export type Tag = "flash" | "tendance" | "nouveau" | "presque-complet" | "stock";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  avatar: string | null;
  kycLevel: KYCLevel;
  region: string | null;
  birthDate: string | null;
  kyc: { status: KYCStatus; verifiedAt: string | null };
  tier: MemberTier;
  trustScore: number;
  joinedAt: string;
  stats: {
    cyclesCompleted: number;
    cyclesActive: number;
    paymentsOnTime: number;
    paymentsLate: number;
    cashOrders: number;
  };
}

export interface Product {
  slug: string;
  name: string;
  category: Category;
  image: string;
  price: number;
  deposit: number;
  installment: number;
  frequency: PaymentFrequency;
  periods: number;
  groupSize: number;
  spotsLeft: number;
  beneficiariesPerPeriod: number;
  deliveryWeeks: [number, number];
  tags: Tag[];
  description: string;
  saleMode: SaleMode;
  active: boolean;
}

export interface Installment {
  period: number;
  amount: number;
  paidAt: string;
  reference: string;
  status: PaymentStatus;
}

export interface Membership {
  id: string;
  cycleId: string;
  userId: string;
  depositPaid: boolean;
  depositRef: string | null;
  depositAmount: number;
  joinedAt: string;
  installments: Installment[];
  receivedProduct: boolean;
  scheduledPeriod: number | null;
}

export interface Cycle {
  id: string;
  productSlug: string;
  status: CycleStatus;
  frequency: PaymentFrequency;
  groupSize: number;
  membersCount: number;
  members: string[];
  beneficiaryOrder: string[];
  currentPeriod: number;
  startDate: string | null;
  endDate: string | null;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  type: "cash" | "cycle";
  productSlug: string;
  quantity: number;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentRef: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  userId: string;
  type: PaymentType;
  amount: number;
  method: PaymentMethod;
  reference: string;
  status: PaymentStatus;
  relatedId: string;
  paidAt: string;
}

const iso = (d: string) => new Date(d).toISOString();

export const USERS: User[] = [
  { id: "usr_001", firstName: "Fatou", lastName: "Diallo", phone: "+221 77 123 45 67", email: "fatou.diallo@example.sn", city: "Dakar", avatar: null, kycLevel: 2, region: "Dakar-Plateau", birthDate: "1992-03-15", kyc: { status: "verified", verifiedAt: iso("2024-08-12") }, tier: "Silver", trustScore: 82, joinedAt: iso("2024-06-04"), stats: { cyclesCompleted: 2, cyclesActive: 1, paymentsOnTime: 18, paymentsLate: 2, cashOrders: 1 } },
  { id: "usr_002", firstName: "Moussa", lastName: "Sarr", phone: "+221 76 988 22 11", email: "m.sarr@example.sn", city: "Thiès", avatar: null, kycLevel: 2, region: "Thiès", birthDate: "1988-11-02", kyc: { status: "verified", verifiedAt: iso("2024-09-01") }, tier: "Bronze", trustScore: 61, joinedAt: iso("2024-07-22"), stats: { cyclesCompleted: 1, cyclesActive: 2, paymentsOnTime: 10, paymentsLate: 4, cashOrders: 0 } },
  { id: "usr_003", firstName: "Aïcha", lastName: "Mbaye", phone: "+221 78 555 90 12", email: "aicha.mbaye@example.sn", city: "Dakar", avatar: null, kycLevel: 2, region: "Dakar-Almadies", birthDate: "1995-07-19", kyc: { status: "verified", verifiedAt: iso("2024-05-30") }, tier: "Gold", trustScore: 97, joinedAt: iso("2024-04-10"), stats: { cyclesCompleted: 3, cyclesActive: 1, paymentsOnTime: 28, paymentsLate: 0, cashOrders: 2 } },
  { id: "usr_004", firstName: "Cheikh", lastName: "Ndoye", phone: "+221 70 441 87 33", email: "cheikh.ndoye@example.sn", city: "Pikine", avatar: null, kycLevel: 1, region: null, birthDate: null, kyc: { status: "pending", verifiedAt: null }, tier: "Bronze", trustScore: 40, joinedAt: iso("2025-01-08"), stats: { cyclesCompleted: 0, cyclesActive: 0, paymentsOnTime: 0, paymentsLate: 0, cashOrders: 0 } },
  { id: "usr_005", firstName: "Mariama", lastName: "Ba", phone: "+221 77 312 66 44", email: "mariama.ba@example.sn", city: "Saint-Louis", avatar: null, kycLevel: 2, region: "Saint-Louis", birthDate: "1990-12-22", kyc: { status: "verified", verifiedAt: iso("2024-10-14") }, tier: "Silver", trustScore: 74, joinedAt: iso("2024-09-19"), stats: { cyclesCompleted: 1, cyclesActive: 1, paymentsOnTime: 13, paymentsLate: 1, cashOrders: 0 } },
  { id: "usr_006", firstName: "Ousmane", lastName: "Faye", phone: "+221 77 200 11 22", email: "o.faye@example.sn", city: "Dakar", avatar: null, kycLevel: 3, region: "Dakar-Plateau", birthDate: "1985-02-10", kyc: { status: "verified", verifiedAt: iso("2025-02-01") }, tier: "Gold", trustScore: 95, joinedAt: iso("2024-03-01"), stats: { cyclesCompleted: 4, cyclesActive: 0, paymentsOnTime: 30, paymentsLate: 0, cashOrders: 3 } },
  { id: "usr_007", firstName: "Awa", lastName: "Diop", phone: "+221 78 880 55 33", email: "awa.diop@example.sn", city: "Mbour", avatar: null, kycLevel: 0, region: null, birthDate: null, kyc: { status: "pending", verifiedAt: null }, tier: "Bronze", trustScore: 50, joinedAt: iso("2025-04-25"), stats: { cyclesCompleted: 0, cyclesActive: 0, paymentsOnTime: 0, paymentsLate: 0, cashOrders: 0 } },
];

export const PRODUCTS: Product[] = [
  { slug: "air-fryer-5l", name: "Air Fryer 5L", category: "Cuisine & Maison", image: "🍳", price: 65000, deposit: 13000, installment: 8500, frequency: "weekly", periods: 6, groupSize: 6, spotsLeft: 2, beneficiariesPerPeriod: 1, deliveryWeeks: [2, 6], tags: ["flash", "tendance", "presque-complet"], description: "Friteuse à air chaud 5L, sans huile.", saleMode: "both", active: true },
  { slug: "ecouteurs-bt-pro", name: "Écouteurs Bluetooth Pro", category: "Petite Électronique", image: "🎧", price: 35000, deposit: 7000, installment: 5500, frequency: "weekly", periods: 5, groupSize: 5, spotsLeft: 3, beneficiariesPerPeriod: 1, deliveryWeeks: [1, 5], tags: ["flash", "tendance", "stock"], description: "Écouteurs sans fil ANC.", saleMode: "both", active: true },
  { slug: "smartwatch-classic", name: "Smartwatch Classic", category: "Petite Électronique", image: "⌚", price: 75000, deposit: 15000, installment: 10000, frequency: "weekly", periods: 6, groupSize: 6, spotsLeft: 4, beneficiariesPerPeriod: 1, deliveryWeeks: [2, 6], tags: ["nouveau"], description: "Montre connectée fitness.", saleMode: "cycle", active: true },
  { slug: "hijab-soie-premium", name: "Hijab Soie Premium", category: "Mode & Accessoires", image: "🧕", price: 22000, deposit: 0, installment: 0, frequency: "weekly", periods: 0, groupSize: 0, spotsLeft: 0, beneficiariesPerPeriod: 0, deliveryWeeks: [1, 2], tags: ["flash", "presque-complet", "stock"], description: "Hijab en soie 100%.", saleMode: "cash", active: true },
  { slug: "enceinte-bluetooth-xl", name: "Enceinte Bluetooth XL", category: "Petite Électronique", image: "🔊", price: 95000, deposit: 19000, installment: 12500, frequency: "weekly", periods: 7, groupSize: 7, spotsLeft: 5, beneficiariesPerPeriod: 1, deliveryWeeks: [3, 7], tags: ["tendance"], description: "Enceinte portable 40W.", saleMode: "both", active: true },
  { slug: "blender-inox-1500w", name: "Blender Inox 1500W", category: "Cuisine & Maison", image: "🥤", price: 55000, deposit: 11000, installment: 7500, frequency: "weekly", periods: 6, groupSize: 6, spotsLeft: 3, beneficiariesPerPeriod: 1, deliveryWeeks: [2, 6], tags: ["nouveau", "stock"], description: "Blender puissant inox.", saleMode: "both", active: true },
  { slug: "sac-cuir-camel", name: "Sac Cuir Camel", category: "Mode & Accessoires", image: "👜", price: 48000, deposit: 0, installment: 0, frequency: "weekly", periods: 0, groupSize: 0, spotsLeft: 0, beneficiariesPerPeriod: 0, deliveryWeeks: [1, 2], tags: ["flash", "tendance", "presque-complet"], description: "Sac en cuir véritable.", saleMode: "cash", active: true },
  { slug: "powerbank-20000", name: "Power Bank 20 000 mAh", category: "Petite Électronique", image: "🔋", price: 28000, deposit: 5600, installment: 4500, frequency: "weekly", periods: 5, groupSize: 5, spotsLeft: 4, beneficiariesPerPeriod: 1, deliveryWeeks: [1, 5], tags: ["flash", "nouveau", "stock"], description: "Batterie externe 20000mAh.", saleMode: "both", active: true },
];

export const CYCLES: Cycle[] = [
  { id: "cyc_001", productSlug: "air-fryer-5l", status: "active", frequency: "weekly", groupSize: 6, membersCount: 4, members: ["usr_001", "usr_002", "usr_003", "usr_005"], beneficiaryOrder: ["usr_003", "usr_001", "usr_005", "usr_002"], currentPeriod: 3, startDate: iso("2025-03-10"), endDate: null, createdAt: iso("2025-02-25") },
  { id: "cyc_002", productSlug: "ecouteurs-bt-pro", status: "open", frequency: "weekly", groupSize: 5, membersCount: 2, members: ["usr_001", "usr_006"], beneficiaryOrder: [], currentPeriod: 0, startDate: null, endDate: null, createdAt: iso("2025-04-05") },
  { id: "cyc_003", productSlug: "smartwatch-classic", status: "open", frequency: "weekly", groupSize: 6, membersCount: 2, members: ["usr_003", "usr_005"], beneficiaryOrder: [], currentPeriod: 0, startDate: null, endDate: null, createdAt: iso("2025-04-10") },
  { id: "cyc_004", productSlug: "enceinte-bluetooth-xl", status: "open", frequency: "weekly", groupSize: 7, membersCount: 2, members: ["usr_002", "usr_006"], beneficiaryOrder: [], currentPeriod: 0, startDate: null, endDate: null, createdAt: iso("2025-04-15") },
  { id: "cyc_005", productSlug: "blender-inox-1500w", status: "active", frequency: "weekly", groupSize: 6, membersCount: 3, members: ["usr_001", "usr_003", "usr_005"], beneficiaryOrder: ["usr_003", "usr_001", "usr_005"], currentPeriod: 2, startDate: iso("2025-03-25"), endDate: null, createdAt: iso("2025-03-12") },
  { id: "cyc_006", productSlug: "powerbank-20000", status: "open", frequency: "weekly", groupSize: 5, membersCount: 1, members: ["usr_002"], beneficiaryOrder: [], currentPeriod: 0, startDate: null, endDate: null, createdAt: iso("2025-04-28") },
  { id: "cyc_007", productSlug: "air-fryer-5l", status: "completed", frequency: "weekly", groupSize: 6, membersCount: 6, members: ["usr_001", "usr_003", "usr_006", "usr_002", "usr_005", "usr_004"], beneficiaryOrder: ["usr_006", "usr_003", "usr_001", "usr_005", "usr_002", "usr_004"], currentPeriod: 6, startDate: iso("2024-11-10"), endDate: iso("2025-01-21"), createdAt: iso("2024-10-25") },
];

export const ORDERS: Order[] = [
  { id: "ord_001", userId: "usr_006", type: "cash", productSlug: "hijab-soie-premium", quantity: 1, amount: 22000, paymentMethod: "wave", paymentRef: "WV-44811", status: "delivered", createdAt: iso("2025-04-02"), updatedAt: iso("2025-04-05") },
  { id: "ord_002", userId: "usr_003", type: "cash", productSlug: "sac-cuir-camel", quantity: 1, amount: 48000, paymentMethod: "orange-money", paymentRef: "OM-99021", status: "shipped", createdAt: iso("2025-04-20"), updatedAt: iso("2025-04-22") },
  { id: "ord_003", userId: "usr_001", type: "cash", productSlug: "powerbank-20000", quantity: 1, amount: 28000, paymentMethod: "wave", paymentRef: "WV-50114", status: "processing", createdAt: iso("2025-05-02"), updatedAt: iso("2025-05-03") },
  { id: "ord_004", userId: "usr_006", type: "cash", productSlug: "ecouteurs-bt-pro", quantity: 1, amount: 35000, paymentMethod: "free-money", paymentRef: "FM-10204", status: "paid", createdAt: iso("2025-05-06"), updatedAt: iso("2025-05-06") },
  { id: "ord_005", userId: "usr_005", type: "cash", productSlug: "hijab-soie-premium", quantity: 2, amount: 44000, paymentMethod: "wave", paymentRef: "WV-51120", status: "pending", createdAt: iso("2025-05-08"), updatedAt: iso("2025-05-08") },
  { id: "ord_006", userId: "usr_002", type: "cash", productSlug: "blender-inox-1500w", quantity: 1, amount: 55000, paymentMethod: "orange-money", paymentRef: "OM-10330", status: "cancelled", createdAt: iso("2025-04-12"), updatedAt: iso("2025-04-13") },
];

export const PAYMENTS: Payment[] = [
  { id: "pay_001", userId: "usr_001", type: "deposit", amount: 13000, method: "wave", reference: "WV-40001", status: "completed", relatedId: "cyc_001", paidAt: iso("2025-02-28") },
  { id: "pay_002", userId: "usr_002", type: "deposit", amount: 13000, method: "orange-money", reference: "OM-40002", status: "completed", relatedId: "cyc_001", paidAt: iso("2025-03-01") },
  { id: "pay_003", userId: "usr_003", type: "deposit", amount: 13000, method: "wave", reference: "WV-40003", status: "completed", relatedId: "cyc_001", paidAt: iso("2025-03-02") },
  { id: "pay_004", userId: "usr_005", type: "deposit", amount: 13000, method: "free-money", reference: "FM-40004", status: "completed", relatedId: "cyc_001", paidAt: iso("2025-03-04") },
  { id: "pay_005", userId: "usr_001", type: "installment", amount: 8500, method: "wave", reference: "WV-41001", status: "completed", relatedId: "cyc_001", paidAt: iso("2025-03-17") },
  { id: "pay_006", userId: "usr_003", type: "installment", amount: 8500, method: "wave", reference: "WV-41002", status: "completed", relatedId: "cyc_001", paidAt: iso("2025-03-17") },
  { id: "pay_007", userId: "usr_002", type: "installment", amount: 8500, method: "orange-money", reference: "OM-41003", status: "completed", relatedId: "cyc_001", paidAt: iso("2025-03-19") },
  { id: "pay_008", userId: "usr_005", type: "installment", amount: 8500, method: "free-money", reference: "FM-41004", status: "completed", relatedId: "cyc_001", paidAt: iso("2025-03-18") },
  { id: "pay_009", userId: "usr_001", type: "installment", amount: 8500, method: "wave", reference: "WV-42001", status: "completed", relatedId: "cyc_001", paidAt: iso("2025-03-24") },
  { id: "pay_010", userId: "usr_003", type: "installment", amount: 8500, method: "wave", reference: "WV-42002", status: "completed", relatedId: "cyc_001", paidAt: iso("2025-03-24") },
  { id: "pay_011", userId: "usr_001", type: "deposit", amount: 11000, method: "wave", reference: "WV-43001", status: "completed", relatedId: "cyc_005", paidAt: iso("2025-03-20") },
  { id: "pay_012", userId: "usr_003", type: "deposit", amount: 11000, method: "wave", reference: "WV-43002", status: "completed", relatedId: "cyc_005", paidAt: iso("2025-03-22") },
  { id: "pay_013", userId: "usr_005", type: "deposit", amount: 11000, method: "free-money", reference: "FM-43003", status: "completed", relatedId: "cyc_005", paidAt: iso("2025-03-24") },
  { id: "pay_014", userId: "usr_006", type: "cash", amount: 22000, method: "wave", reference: "WV-44811", status: "completed", relatedId: "ord_001", paidAt: iso("2025-04-02") },
  { id: "pay_015", userId: "usr_003", type: "cash", amount: 48000, method: "orange-money", reference: "OM-99021", status: "completed", relatedId: "ord_002", paidAt: iso("2025-04-20") },
  { id: "pay_016", userId: "usr_001", type: "cash", amount: 28000, method: "wave", reference: "WV-50114", status: "completed", relatedId: "ord_003", paidAt: iso("2025-05-02") },
  { id: "pay_017", userId: "usr_006", type: "cash", amount: 35000, method: "free-money", reference: "FM-10204", status: "completed", relatedId: "ord_004", paidAt: iso("2025-05-06") },
];

export const MEMBERSHIPS: Membership[] = [
  { id: "mem_001", cycleId: "cyc_001", userId: "usr_001", depositPaid: true, depositRef: "WV-40001", depositAmount: 13000, joinedAt: iso("2025-02-28"), installments: [{ period: 1, amount: 8500, paidAt: iso("2025-03-17"), reference: "WV-41001", status: "completed" }, { period: 2, amount: 8500, paidAt: iso("2025-03-24"), reference: "WV-42001", status: "completed" }], receivedProduct: false, scheduledPeriod: 2 },
  { id: "mem_002", cycleId: "cyc_001", userId: "usr_002", depositPaid: true, depositRef: "OM-40002", depositAmount: 13000, joinedAt: iso("2025-03-01"), installments: [{ period: 1, amount: 8500, paidAt: iso("2025-03-19"), reference: "OM-41003", status: "completed" }], receivedProduct: false, scheduledPeriod: 4 },
  { id: "mem_003", cycleId: "cyc_001", userId: "usr_003", depositPaid: true, depositRef: "WV-40003", depositAmount: 13000, joinedAt: iso("2025-03-02"), installments: [{ period: 1, amount: 8500, paidAt: iso("2025-03-17"), reference: "WV-41002", status: "completed" }, { period: 2, amount: 8500, paidAt: iso("2025-03-24"), reference: "WV-42002", status: "completed" }], receivedProduct: true, scheduledPeriod: 1 },
  { id: "mem_004", cycleId: "cyc_001", userId: "usr_005", depositPaid: true, depositRef: "FM-40004", depositAmount: 13000, joinedAt: iso("2025-03-04"), installments: [{ period: 1, amount: 8500, paidAt: iso("2025-03-18"), reference: "FM-41004", status: "completed" }], receivedProduct: false, scheduledPeriod: 3 },
];

export const productBySlug = (slug: string) => PRODUCTS.find(p => p.slug === slug);
export const userById = (id: string) => USERS.find(u => u.id === id);
export const cycleById = (id: string) => CYCLES.find(c => c.id === id);

// ============= EXTENSIONS =============

export type RefundStatus = "requested" | "approved" | "processed" | "rejected";
export interface Refund {
  id: string;
  userId: string;
  orderId: string | null;
  cycleId: string | null;
  amount: number;
  reason: string;
  status: RefundStatus;
  requestedAt: string;
  processedAt: string | null;
  method: PaymentMethod;
}

export type FraudSeverity = "low" | "medium" | "high";
export type FraudStatus = "open" | "investigating" | "confirmed" | "dismissed";
export interface FraudFlag {
  id: string;
  userId: string;
  type: "multi-account" | "payment-anomaly" | "late-cascade" | "device-shared" | "velocity";
  severity: FraudSeverity;
  status: FraudStatus;
  description: string;
  detectedAt: string;
  evidence: string[];
}

export type TicketStatus = "new" | "in-progress" | "waiting-customer" | "resolved" | "closed";
export type TicketPriority = "low" | "normal" | "high" | "urgent";
export interface SAVTicket {
  id: string;
  orderId: string;
  userId: string;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  updatedAt: string;
  assignedTo: string | null;
  messages: { author: string; body: string; at: string }[];
}

export type AdminRole = "super-admin" | "admin" | "ops" | "support" | "finance" | "moderator";
export interface TeamMember {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: AdminRole;
  active: boolean;
  twoFA: boolean;
  lastLogin: string;
}

export interface KYCDocument {
  id: string;
  userId: string;
  type: "id-card" | "selfie" | "proof-address" | "income";
  fileName: string;
  uploadedAt: string;
  status: KYCStatus;
}

export interface Promotion {
  productSlug: string;
  discountPct: number;
  startsAt: string;
  endsAt: string;
}

const isoX = (d: string) => new Date(d).toISOString();

export const REFUNDS: Refund[] = [
  { id: "rf_001", userId: "usr_002", orderId: "ord_003", cycleId: null, amount: 35000, reason: "Produit défectueux", status: "processed", requestedAt: isoX("2025-04-12"), processedAt: isoX("2025-04-15"), method: "wave" },
  { id: "rf_002", userId: "usr_004", orderId: null, cycleId: "cyc_007", amount: 13000, reason: "Sortie cycle anticipée", status: "approved", requestedAt: isoX("2025-04-20"), processedAt: null, method: "orange-money" },
  { id: "rf_003", userId: "usr_001", orderId: "ord_001", cycleId: null, amount: 22000, reason: "Erreur de commande", status: "requested", requestedAt: isoX("2025-05-01"), processedAt: null, method: "wave" },
  { id: "rf_004", userId: "usr_005", orderId: "ord_002", cycleId: null, amount: 8500, reason: "Doublon paiement", status: "rejected", requestedAt: isoX("2025-04-18"), processedAt: isoX("2025-04-19"), method: "free-money" },
];

export const FRAUDS: FraudFlag[] = [
  { id: "frd_001", userId: "usr_004", type: "late-cascade", severity: "high", status: "investigating", description: "3 retards consécutifs sur 30 jours", detectedAt: isoX("2025-04-22"), evidence: ["Trust score 40", "2 cycles abandonnés"] },
  { id: "frd_002", userId: "usr_007", type: "multi-account", severity: "medium", status: "open", description: "Empreinte device partagée avec usr_004", detectedAt: isoX("2025-05-02"), evidence: ["IP 41.82.xx.xx", "Device hash identique"] },
  { id: "frd_003", userId: "usr_002", type: "payment-anomaly", severity: "low", status: "dismissed", description: "Paiement depuis nouveau pays", detectedAt: isoX("2025-04-08"), evidence: ["Géoloc Mali"] },
  { id: "frd_004", userId: "usr_004", type: "velocity", severity: "medium", status: "open", description: "5 tentatives de connexion en 2 min", detectedAt: isoX("2025-05-08"), evidence: ["IP rotation"] },
];

export const SAV_TICKETS: SAVTicket[] = [
  { id: "sav_001", orderId: "ord_001", userId: "usr_006", subject: "Couleur incorrecte", description: "Reçu un hijab bleu au lieu de noir.", status: "new", priority: "normal", createdAt: isoX("2025-05-09"), updatedAt: isoX("2025-05-09"), assignedTo: null, messages: [{ author: "usr_006", body: "Couleur incorrecte reçue", at: isoX("2025-05-09") }] },
  { id: "sav_002", orderId: "ord_002", userId: "usr_001", subject: "Bouton défectueux Air Fryer", description: "Bouton power ne répond plus.", status: "in-progress", priority: "high", createdAt: isoX("2025-05-04"), updatedAt: isoX("2025-05-08"), assignedTo: "tm_002", messages: [] },
  { id: "sav_003", orderId: "ord_003", userId: "usr_002", subject: "Écouteurs grésillent", description: "Son de mauvaise qualité.", status: "waiting-customer", priority: "normal", createdAt: isoX("2025-04-30"), updatedAt: isoX("2025-05-05"), assignedTo: "tm_003", messages: [] },
  { id: "sav_004", orderId: "ord_001", userId: "usr_006", subject: "Demande facture", description: "Besoin facture pour comptabilité.", status: "resolved", priority: "low", createdAt: isoX("2025-04-25"), updatedAt: isoX("2025-04-26"), assignedTo: "tm_003", messages: [] },
  { id: "sav_005", orderId: "ord_002", userId: "usr_001", subject: "Livraison retardée", description: "Pas reçu après 10j.", status: "closed", priority: "urgent", createdAt: isoX("2025-04-15"), updatedAt: isoX("2025-04-22"), assignedTo: "tm_002", messages: [] },
];

export const TEAM: TeamMember[] = [
  { id: "tm_001", firstName: "Admin", lastName: "Y'atous", email: "admin@yatous.sn", role: "super-admin", active: true, twoFA: true, lastLogin: isoX("2025-05-12") },
  { id: "tm_002", firstName: "Khady", lastName: "Sow", email: "khady.sow@yatous.sn", role: "ops", active: true, twoFA: true, lastLogin: isoX("2025-05-11") },
  { id: "tm_003", firstName: "Ibrahima", lastName: "Niang", email: "i.niang@yatous.sn", role: "support", active: true, twoFA: false, lastLogin: isoX("2025-05-10") },
  { id: "tm_004", firstName: "Sokhna", lastName: "Gueye", email: "sokhna.g@yatous.sn", role: "finance", active: true, twoFA: true, lastLogin: isoX("2025-05-09") },
  { id: "tm_005", firstName: "Mamadou", lastName: "Cissé", email: "m.cisse@yatous.sn", role: "moderator", active: false, twoFA: false, lastLogin: isoX("2025-04-28") },
];

export const KYC_DOCS: KYCDocument[] = [
  { id: "doc_001", userId: "usr_001", type: "id-card", fileName: "CNI_recto.jpg", uploadedAt: isoX("2024-08-10"), status: "verified" },
  { id: "doc_002", userId: "usr_001", type: "selfie", fileName: "selfie.jpg", uploadedAt: isoX("2024-08-10"), status: "verified" },
  { id: "doc_003", userId: "usr_004", type: "id-card", fileName: "CNI_recto.jpg", uploadedAt: isoX("2025-01-08"), status: "pending" },
  { id: "doc_004", userId: "usr_004", type: "selfie", fileName: "selfie.jpg", uploadedAt: isoX("2025-01-08"), status: "pending" },
  { id: "doc_005", userId: "usr_007", type: "id-card", fileName: "passeport.jpg", uploadedAt: isoX("2025-04-26"), status: "pending" },
  { id: "doc_006", userId: "usr_006", type: "id-card", fileName: "CNI.jpg", uploadedAt: isoX("2024-03-01"), status: "verified" },
  { id: "doc_007", userId: "usr_006", type: "proof-address", fileName: "facture_senelec.pdf", uploadedAt: isoX("2025-01-15"), status: "verified" },
  { id: "doc_008", userId: "usr_006", type: "income", fileName: "bulletin_paie.pdf", uploadedAt: isoX("2025-01-30"), status: "verified" },
];

export const PROMOTIONS: Promotion[] = [
  { productSlug: "ecouteurs-bt-pro", discountPct: 15, startsAt: isoX("2025-05-01"), endsAt: isoX("2025-05-31") },
  { productSlug: "powerbank-20000", discountPct: 20, startsAt: isoX("2025-05-05"), endsAt: isoX("2025-05-20") },
];

export const orderById = (id: string) => ORDERS.find(o => o.id === id);
export const ticketsByOrder = (orderId: string) => SAV_TICKETS.filter(t => t.orderId === orderId);
export const refundsByUser = (userId: string) => REFUNDS.filter(r => r.userId === userId);
export const fraudsByUser = (userId: string) => FRAUDS.filter(f => f.userId === userId);
export const docsByUser = (userId: string) => KYC_DOCS.filter(d => d.userId === userId);
export const promoBySlug = (slug: string) => PROMOTIONS.find(p => p.productSlug === slug);
