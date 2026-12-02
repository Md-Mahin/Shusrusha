export type PortalRole = "patient" | "doctor" | "pharmacy" | "supplier" | "ambulance";

export type AvatarTheme = "emerald" | "blue" | "indigo" | "rose" | "amber";

export const AVATAR_THEMES: Record<
  AvatarTheme,
  { label: string; bgClass: string; textClass: string; ringClass: string; hex: string }
> = {
  emerald: {
    label: "Emerald",
    bgClass: "bg-[#DFF5EE]",
    textClass: "text-[#087F68]",
    ringClass: "ring-[#087F68]",
    hex: "#087F68",
  },
  blue: {
    label: "Ocean Blue",
    bgClass: "bg-sky-100",
    textClass: "text-sky-700",
    ringClass: "ring-sky-600",
    hex: "#0284C7",
  },
  indigo: {
    label: "Indigo",
    bgClass: "bg-indigo-100",
    textClass: "text-indigo-700",
    ringClass: "ring-indigo-600",
    hex: "#4F46E5",
  },
  rose: {
    label: "Crimson Rose",
    bgClass: "bg-rose-100",
    textClass: "text-rose-700",
    ringClass: "ring-rose-600",
    hex: "#E11D48",
  },
  amber: {
    label: "Warm Amber",
    bgClass: "bg-amber-100",
    textClass: "text-amber-800",
    ringClass: "ring-amber-600",
    hex: "#D97706",
  },
};

export interface UserProfileData {
  role: PortalRole;
  accountName: string;
  accountType: string;
  avatarInitials: string;
  avatarTheme: AvatarTheme;
  avatarImage?: string;
  email: string;
  phone: string;
  address: string;
  bio: string;
  // Role-specific structured details
  bloodGroup?: string;
  emergencyContact?: string;
  licenseOrReg?: string;
  primaryZoneOrRoom?: string;
  vehicleOrUnitType?: string;
  // Preferences
  smsAlerts: boolean;
  verifiedStatusVisible: boolean;
}

export const DEFAULT_PROFILES: Record<PortalRole, UserProfileData> = {
  patient: {
    role: "patient",
    accountName: "Mahin",
    accountType: "Patient",
    avatarInitials: "M",
    avatarTheme: "emerald",
    email: "mahin.patient@shusrusha.bd",
    phone: "+880 1711-000123",
    address: "House 18, Road 9/A, Dhanmondi, Dhaka",
    bio: "Regular outpatient profile with digital medical record sync enabled.",
    bloodGroup: "O+",
    emergencyContact: "+880 1711-998877",
    primaryZoneOrRoom: "Dhanmondi Sector",
    smsAlerts: true,
    verifiedStatusVisible: true,
  },
  doctor: {
    role: "doctor",
    accountName: "Dr. Ayesha Rahman",
    accountType: "Consultant Cardiologist",
    avatarInitials: "AR",
    avatarTheme: "emerald",
    email: "ayesha.cardiology@shusrusha.bd",
    phone: "+880 1812-345678",
    address: "Room 402, Outpatient Cardiology Wing, Shahbagh, Dhaka",
    bio: "FCPS Cardiology, MD · Outpatient Rounds & Telemedicine Consultations.",
    licenseOrReg: "BMDC #A-48291",
    primaryZoneOrRoom: "Room 402, Cardiology Wing",
    smsAlerts: true,
    verifiedStatusVisible: true,
  },
  pharmacy: {
    role: "pharmacy",
    accountName: "MediCare Pharmacy",
    accountType: "Pharmacy",
    avatarInitials: "MP",
    avatarTheme: "emerald",
    email: "orders@medicare-dhaka.bd",
    phone: "+880 1911-223344",
    address: "Plot 24, Satmasjid Road, Dhanmondi, Dhaka",
    bio: "24/7 DGDA-certified dispensary with cold-chain insulin storage.",
    licenseOrReg: "DGDA-DHK-2094",
    primaryZoneOrRoom: "Dhanmondi Delivery Zone (5 km)",
    smsAlerts: true,
    verifiedStatusVisible: true,
  },
  supplier: {
    role: "supplier",
    accountName: "HealthCare Distributors",
    accountType: "Supplier",
    avatarInitials: "HD",
    avatarTheme: "blue",
    email: "dispatch@healthcaredist.bd",
    phone: "+880 1611-778899",
    address: "Depot 04, Tejgaon Industrial Area, Dhaka",
    bio: "B2B wholesale pharmaceutical fulfillment across 4 Dhaka pharmacy clusters.",
    licenseOrReg: "DGDA #WH-8842",
    primaryZoneOrRoom: "Central Dhaka Logistics Depot",
    smsAlerts: true,
    verifiedStatusVisible: true,
  },
  ambulance: {
    role: "ambulance",
    accountName: "RapidResponse Unit 04",
    accountType: "Emergency ICU Ambulance",
    avatarInitials: "A4",
    avatarTheme: "rose",
    email: "unit04@rapidresponse.bd",
    phone: "+880 1700-000104",
    address: "Dhanmondi 27 Emergency Stand, Dhaka",
    bio: "Mobile ICU transport equipped with Hamilton T1 ventilator & O2 manifold.",
    licenseOrReg: "Dhaka Metro-Cha 11-8842",
    primaryZoneOrRoom: "Dhanmondi / DMCH Corridor",
    vehicleOrUnitType: "Mobile ICU (ALS)",
    smsAlerts: true,
    verifiedStatusVisible: true,
  },
};

const STORAGE_PREFIX = "shusrusha_profile_v1_";
export const PROFILE_UPDATED_EVENT = "shusrusha-profile-updated";

export function loadUserProfile(
  role: PortalRole,
  fallbackOverrides?: Partial<Pick<UserProfileData, "accountName" | "accountType" | "avatarInitials">>
): UserProfileData {
  const base: UserProfileData = {
    ...DEFAULT_PROFILES[role],
    ...(fallbackOverrides?.accountName ? { accountName: fallbackOverrides.accountName } : {}),
    ...(fallbackOverrides?.accountType ? { accountType: fallbackOverrides.accountType } : {}),
    ...(fallbackOverrides?.avatarInitials ? { avatarInitials: fallbackOverrides.avatarInitials } : {}),
  };

  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${role}`);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<UserProfileData>;
    return { ...base, ...parsed, role };
  } catch {
    return base;
  }
}

export function saveUserProfile(profile: UserProfileData): void {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${profile.role}`, JSON.stringify(profile));
    window.dispatchEvent(new CustomEvent(PROFILE_UPDATED_EVENT, { detail: profile }));
  } catch {
    // Ignore storage quota errors in private mode
  }
}

export function resetUserProfile(role: PortalRole): UserProfileData {
  const defaults = { ...DEFAULT_PROFILES[role] };
  try {
    localStorage.removeItem(`${STORAGE_PREFIX}${role}`);
    window.dispatchEvent(new CustomEvent(PROFILE_UPDATED_EVENT, { detail: defaults }));
  } catch {
    // Ignore storage errors
  }
  return defaults;
}
