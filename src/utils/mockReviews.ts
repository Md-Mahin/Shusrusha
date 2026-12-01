export type ReviewCategory = "pharmacy" | "supplier" | "ambulance" | "doctor" | "hospital";

export interface ReviewItem {
  id: string;
  targetId: string;
  targetName: string;
  category: ReviewCategory;
  targetSubtext: string;
  rating: number; // 1 to 5
  authorName: string;
  authorRole: "Doctor" | "Patient";
  date: string;
  title: string;
  comment: string;
  tags: string[];
  verifiedBadge?: string;
  isCurrentUser?: boolean;
  criteriaRatings?: {
    label: string;
    score: number;
  }[];
}

export interface ReviewableEntity {
  id: string;
  name: string;
  category: ReviewCategory;
  subtitle: string;
  location: string;
  averageRating: number;
  totalReviews: number;
  badge: string;
  criteriaLabels: string[];
}

export const REVIEWABLE_ENTITIES: ReviewableEntity[] = [
  // Pharmacies
  {
    id: "pharm-lazz",
    name: "Lazz Pharma (Dhanmondi Branch)",
    category: "pharmacy",
    subtitle: "24/7 Model Pharmacy & Hospital Dispensary",
    location: "Dhanmondi 32, Dhaka",
    averageRating: 4.8,
    totalReviews: 124,
    badge: "Verified Model Pharmacy",
    criteriaLabels: ["Authentic Medicine", "Fair Pricing", "Cold Chain Storage", "Staff Professionalism"]
  },
  {
    id: "pharm-tamanna",
    name: "Tamanna Pharmacy (Banani)",
    category: "pharmacy",
    subtitle: "Emergency & Critical Care Medicines",
    location: "Road 11, Banani, Dhaka",
    averageRating: 4.7,
    totalReviews: 89,
    badge: "Licensed Dispensary",
    criteriaLabels: ["Authentic Medicine", "Fair Pricing", "Cold Chain Storage", "Staff Professionalism"]
  },
  {
    id: "pharm-greenlife",
    name: "Green Life Hospital Dispensary",
    category: "pharmacy",
    subtitle: "In-Hospital 24/7 Emergency Pharmacy",
    location: "Green Road, Dhaka",
    averageRating: 4.6,
    totalReviews: 67,
    badge: "Hospital Approved",
    criteriaLabels: ["Authentic Medicine", "Fair Pricing", "Cold Chain Storage", "Staff Professionalism"]
  },

  // Medicine Suppliers / Companies
  {
    id: "supp-square",
    name: "Square Pharmaceuticals Ltd.",
    category: "supplier",
    subtitle: "Manufacturer & National Distribution Hub",
    location: "Uttara Depot, Dhaka",
    averageRating: 4.9,
    totalReviews: 310,
    badge: "WHO-GMP Certified",
    criteriaLabels: ["Batch Purity", "Supply Consistency", "Barcode Track-and-Trace", "Expiry Compliance"]
  },
  {
    id: "supp-beximco",
    name: "Beximco Pharma Distribution Depot",
    category: "supplier",
    subtitle: "Bulk Pharmaceutical Logistics & Cold Storage",
    location: "Tejgaon Industrial Area, Dhaka",
    averageRating: 4.8,
    totalReviews: 245,
    badge: "ISO 9001 Certified",
    criteriaLabels: ["Batch Purity", "Supply Consistency", "Barcode Track-and-Trace", "Expiry Compliance"]
  },
  {
    id: "supp-incepta",
    name: "Incepta Vaccine & Biotech Depot",
    category: "supplier",
    subtitle: "Vaccine Cold-Chain & Biological Logistics",
    location: "Savar Depot, Dhaka",
    averageRating: 4.9,
    totalReviews: 180,
    badge: "Cold-Chain Certified",
    criteriaLabels: ["Batch Purity", "Supply Consistency", "Barcode Track-and-Trace", "Expiry Compliance"]
  },

  // Ambulances
  {
    id: "amb-icu-04",
    name: "RapidResponse ICU Ambulance (Unit 04)",
    category: "ambulance",
    subtitle: "Critical Care Transport with Ventilator & Defibrillator",
    location: "Dhanmondi / DMCH Corridor",
    averageRating: 4.9,
    totalReviews: 92,
    badge: "Advanced Life Support (ALS)",
    criteriaLabels: ["Arrival Speed (ETA)", "Oxygen Availability", "Vehicle Hygiene", "Fair Transparent Fare"]
  },
  {
    id: "amb-alif-cardiac",
    name: "Alif Emergency Cardiac Ambulance",
    category: "ambulance",
    subtitle: "Dedicated Cardiac Monitor & Paramedic Escort",
    location: "Mohakhali / Square Hospital Zone",
    averageRating: 4.7,
    totalReviews: 78,
    badge: "Cardiac Life Support",
    criteriaLabels: ["Arrival Speed (ETA)", "Oxygen Availability", "Vehicle Hygiene", "Fair Transparent Fare"]
  },
  {
    id: "amb-redcrescent",
    name: "Red Crescent Basic Life Support (Unit 12)",
    category: "ambulance",
    subtitle: "Non-AC / AC Fast Emergency Transit",
    location: "Mirpur 10 Station, Dhaka",
    averageRating: 4.8,
    totalReviews: 140,
    badge: "Emergency Certified",
    criteriaLabels: ["Arrival Speed (ETA)", "Oxygen Availability", "Vehicle Hygiene", "Fair Transparent Fare"]
  },

  // Doctors
  {
    id: "doc-ayesha",
    name: "Dr. Ayesha Rahman, MBBS, FCPS",
    category: "doctor",
    subtitle: "Consultant Cardiologist & Heart Failure Specialist",
    location: "National Heart Foundation / Shusrusha Tele-Clinic",
    averageRating: 4.9,
    totalReviews: 215,
    badge: "Verified Specialist",
    criteriaLabels: ["Diagnostic Accuracy", "Patient Bedside Manner", "Rational Medication", "Availability"]
  },
  {
    id: "doc-tanvir",
    name: "Dr. Tanvir Ahmed, MBBS, MD",
    category: "doctor",
    subtitle: "Assistant Professor & Internal Medicine Specialist",
    location: "Dhaka Medical College Hospital",
    averageRating: 4.8,
    totalReviews: 176,
    badge: "Verified Specialist",
    criteriaLabels: ["Diagnostic Accuracy", "Patient Bedside Manner", "Rational Medication", "Availability"]
  },

  // Hospitals
  {
    id: "hosp-dmch",
    name: "Dhaka Medical College Hospital",
    category: "hospital",
    subtitle: "Public Tertiary & Emergency Trauma Center",
    location: "Secretariat Road, Dhaka",
    averageRating: 4.7,
    totalReviews: 410,
    badge: "Recommended · Affordable",
    criteriaLabels: ["Emergency Speed", "Bed Availability", "Affordability", "Testing Lab"]
  },
  {
    id: "hosp-square",
    name: "Square Hospital",
    category: "hospital",
    subtitle: "Private Tertiary & Cardiac Care",
    location: "West Panthapath, Dhaka",
    averageRating: 4.8,
    totalReviews: 325,
    badge: "Recommended Hospital",
    criteriaLabels: ["Emergency Speed", "Bed Availability", "Affordability", "Testing Lab"]
  }
];

const INITIAL_REVIEWS: ReviewItem[] = [
  // 1. Doctor (Dr. Ayesha Rahman) reviewing pharmacy
  {
    id: "rev-1",
    targetId: "pharm-lazz",
    targetName: "Lazz Pharma (Dhanmondi Branch)",
    category: "pharmacy",
    targetSubtext: "24/7 Model Pharmacy",
    rating: 5,
    authorName: "Dr. Ayesha Rahman",
    authorRole: "Doctor",
    date: "Yesterday",
    title: "Cold-chain insulin & enoxaparin storage verified",
    comment:
      "I regularly direct cardiac and post-angioplasty patients to this branch for blood thinners and injectable insulin. They always verify batch numbers and keep medicines at strict 2°C–8°C.",
    tags: ["Cold Chain Storage", "Authentic Medicine", "Professional Staff"],
    verifiedBadge: "Verified Doctor Clinical Review",
    criteriaRatings: [
      { label: "Authentic Medicine", score: 5 },
      { label: "Fair Pricing", score: 5 },
      { label: "Cold Chain Storage", score: 5 },
      { label: "Staff Professionalism", score: 5 }
    ]
  },
  // 2. Patient (Mahin) reviewing pharmacy
  {
    id: "rev-2",
    targetId: "pharm-lazz",
    targetName: "Lazz Pharma (Dhanmondi Branch)",
    category: "pharmacy",
    targetSubtext: "24/7 Model Pharmacy",
    rating: 5,
    authorName: "Mahin (Patient)",
    authorRole: "Patient",
    date: "2 days ago",
    title: "Found emergency pediatric syrup at 2:30 AM",
    comment:
      "My child had sudden respiratory wheezing late night. The pharmacist checked the digital stock on Shusrusha and handed over the exact inhaler with clear dosage instructions. Very transparent MRP billing.",
    tags: ["24/7 Emergency", "Fair Pricing", "Accurate Stock"],
    verifiedBadge: "Verified Patient Review",
    criteriaRatings: [
      { label: "Authentic Medicine", score: 5 },
      { label: "Fair Pricing", score: 5 },
      { label: "Cold Chain Storage", score: 4 },
      { label: "Staff Professionalism", score: 5 }
    ]
  },
  // 3. Doctor (Dr. Ayesha Rahman) reviewing medicine supplier
  {
    id: "rev-3",
    targetId: "supp-square",
    targetName: "Square Pharmaceuticals Ltd.",
    category: "supplier",
    targetSubtext: "Manufacturer & National Distribution Hub",
    rating: 5,
    authorName: "Dr. Ayesha Rahman",
    authorRole: "Doctor",
    date: "Nov 28, 2026",
    title: "Batch purity and bioavailability standards are excellent",
    comment:
      "Square's Ace Plus, Seclo, and Ciprocin have demonstrated consistent clinical therapeutic efficacy across my in-patient ward. Zero issues with crystallization or defective foil seals.",
    tags: ["WHO-GMP Certified", "Batch Purity", "Fast Distribution"],
    verifiedBadge: "Verified Doctor Clinical Review",
    criteriaRatings: [
      { label: "Batch Purity", score: 5 },
      { label: "Supply Consistency", score: 5 },
      { label: "Barcode Track-and-Trace", score: 5 },
      { label: "Expiry Compliance", score: 5 }
    ]
  },
  // 4. Patient (Mahin) reviewing ambulance
  {
    id: "rev-4",
    targetId: "amb-icu-04",
    targetName: "RapidResponse ICU Ambulance (Unit 04)",
    category: "ambulance",
    targetSubtext: "Critical Care Transport",
    rating: 5,
    authorName: "Mahin (Patient)",
    authorRole: "Patient",
    date: "Nov 27, 2026",
    title: "Reached in 8 minutes with fully working oxygen flowmeter",
    comment:
      "During my father's acute chest pain incident in Dhanmondi, Unit 04 arrived within 8 minutes. Paramedic Mohammad Kabir kept continuous SpO2 and blood pressure monitoring throughout the ride to DMCH. Metered fare was charged with zero harassment.",
    tags: ["Rapid Arrival", "Full Oxygen Support", "Clean Vehicle", "Honest Meter Fare"],
    verifiedBadge: "Verified Patient Review",
    criteriaRatings: [
      { label: "Arrival Speed (ETA)", score: 5 },
      { label: "Oxygen Availability", score: 5 },
      { label: "Vehicle Hygiene", score: 5 },
      { label: "Fair Transparent Fare", score: 5 }
    ]
  },
  // 5. Patient (Mahin) reviewing doctor (Dr. Ayesha Rahman)
  {
    id: "rev-5",
    targetId: "doc-ayesha",
    targetName: "Dr. Ayesha Rahman, MBBS, FCPS",
    category: "doctor",
    targetSubtext: "Consultant Cardiologist",
    rating: 5,
    authorName: "Mahin (Patient)",
    authorRole: "Patient",
    date: "Nov 26, 2026",
    title: "Compassionate explanation and precise ECG diagnosis",
    comment:
      "Dr. Ayesha took 25 minutes to thoroughly review my father's Holter monitor and echocardiogram. She explained the difference between benign palpitations and arrhythmia in simple words. Avoided unnecessary antibiotics.",
    tags: ["Accurate Diagnosis", "Empathy & Patience", "Minimal Meds"],
    verifiedBadge: "Verified Patient Review",
    criteriaRatings: [
      { label: "Diagnostic Accuracy", score: 5 },
      { label: "Patient Bedside Manner", score: 5 },
      { label: "Rational Medication", score: 5 },
      { label: "Availability", score: 4 }
    ]
  },
  // 6. Patient (Mahin) reviewing medicine supplier
  {
    id: "rev-6",
    targetId: "supp-square",
    targetName: "Square Pharmaceuticals Ltd.",
    category: "supplier",
    targetSubtext: "Manufacturer & National Distribution Hub",
    rating: 5,
    authorName: "Mahin (Patient)",
    authorRole: "Patient",
    date: "Nov 25, 2026",
    title: "Tamper-proof blister packaging and instant barcode verification",
    comment:
      "The scratch seal on Ace Plus cartons scanned immediately as an authentic WHO-GMP certified batch in the Shusrusha app. Very reassuring for patient safety.",
    tags: ["WHO-GMP Certified", "Batch Purity", "Tamper-Proof"],
    verifiedBadge: "Verified Patient Review",
    criteriaRatings: [
      { label: "Batch Purity", score: 5 },
      { label: "Supply Consistency", score: 5 },
      { label: "Barcode Track-and-Trace", score: 5 },
      { label: "Expiry Compliance", score: 5 }
    ]
  },
  // 7. Patient (Mahin) reviewing Hospital
  {
    id: "rev-7",
    targetId: "hosp-dmch",
    targetName: "Dhaka Medical College Hospital",
    category: "hospital",
    targetSubtext: "Public Tertiary & Emergency Trauma Center",
    rating: 5,
    authorName: "Mahin (Patient)",
    authorRole: "Patient",
    date: "Nov 22, 2026",
    title: "Fast emergency triage and affordable CBC & X-Ray testing",
    comment:
      "ER triage was quick and transparent. CBC and X-Ray testing were done on-site at very affordable rates.",
    tags: ["Emergency Speed", "Affordability", "Testing Lab"],
    verifiedBadge: "Verified Patient Review",
    criteriaRatings: [
      { label: "Emergency Speed", score: 5 },
      { label: "Bed Availability", score: 4 },
      { label: "Affordability", score: 5 },
      { label: "Testing Lab", score: 5 }
    ]
  }
];

export function canRoleReviewCategory(role: "Doctor" | "Patient" | "Ambulance" | string, category: ReviewCategory): boolean {
  if (role === "Ambulance") {
    // Ambulance services are strictly service providers and CANNOT submit reviews for anything!
    return false;
  }
  if (role === "Doctor") {
    // Doctors are only permitted to review pharmacies and suppliers (batch quality, cold-chain).
    // Doctors CANNOT review ambulances or fellow doctors.
    return category === "pharmacy" || category === "supplier";
  }
  if (role === "Patient") {
    // Patients have full authority to review all categories.
    return true;
  }
  return false;
}

const STORAGE_KEY = "shusrusha_mock_reviews_store_v3";

export function getStoredReviews(): ReviewItem[] {
  if (typeof window === "undefined") return INITIAL_REVIEWS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_REVIEWS));
      return INITIAL_REVIEWS;
    }
    const parsed: ReviewItem[] = JSON.parse(raw);
    // Sanitize: strip out any invalid reviews where a doctor reviewed an ambulance/doctor, or ambulance reviewed anything
    const sanitized = parsed.filter((r) => {
      if ((r.authorRole as string) === "Ambulance") {
        return false;
      }
      if (r.authorRole === "Doctor" && (r.category === "ambulance" || r.category === "doctor")) {
        return false;
      }
      return true;
    });
    if (sanitized.length !== parsed.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
    }
    return sanitized;
  } catch {
    return INITIAL_REVIEWS;
  }
}

export function saveNewReview(newReview: Omit<ReviewItem, "id" | "date">): ReviewItem {
  // Enforce rule at the data layer: Ambulances cannot review anything, and doctors cannot review ambulances/doctors
  if ((newReview.authorRole as string) === "Ambulance") {
    throw new Error(
      "Access Denied: Ambulance services are service providers and cannot submit reviews for anything."
    );
  }
  if (!canRoleReviewCategory(newReview.authorRole, newReview.category)) {
    throw new Error(
      `Access Denied: ${newReview.authorRole}s are not permitted to review ${newReview.category}s. Only patients can review ambulances and doctors.`
    );
  }

  const existing = getStoredReviews();
  const created: ReviewItem = {
    ...newReview,
    id: `rev-${Date.now()}`,
    date: "Just now",
    isCurrentUser: true
  };

  const updated = [created, ...existing];
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  }
  return created;
}
