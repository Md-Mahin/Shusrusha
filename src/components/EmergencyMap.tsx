import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  Ambulance,
  Phone,
  ShieldCheck,
  Compass,
  Maximize2,
  LocateFixed,
  Loader2
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export type HospitalInfo = {
  id: string;
  name: string;
  address: string;
  distance: string;
  icu: number;
  ccu: number;
  status: "Available" | "Limited";
  phone: string;
  googleMapsUrl: string;
  coordinates: [number, number];
  eta: string;
  trafficCondition: "Clear" | "Moderate" | "Congested";
  recommended?: boolean;
  affordable?: boolean;
  testing?: string;
  rating?: number;
  emergencyFee?: number;
};

export type AmbulanceInfo = {
  id: string;
  shortName: string;
  fullName: string;
  plateNumber: string;
  type: "ALS (Advanced Life Support)" | "BLS (Basic Life Support)" | "Mobile ICU" | "NeoCare (NICU)";
  specifications: string;
  isAvailable: boolean;
  statusLabel: string;
  driverName: string;
  medicalOfficer: string;
  phone: string;
  speed: string;
  estimatedFare: string;
  rating?: number;
  waypoints: [number, number][];
};

// Coordinate data for Central Dhaka Emergency Hub
export const SOS_LOCATION: [number, number] = [23.7380, 90.3955]; // Shahbagh / Medical Corridor

export const DEMO_HOSPITALS: HospitalInfo[] = [
  {
    id: "dmch",
    name: "Dhaka Medical College Hospital",
    address: "Secretariat Road, Dhaka",
    distance: "2.4 km",
    icu: 5,
    ccu: 3,
    status: "Available",
    phone: "+880 2-9990001",
    googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Dhaka+Medical+College+Hospital+Dhaka",
    coordinates: [23.7258, 90.3975],
    eta: "5 mins",
    trafficCondition: "Clear",
    recommended: true,
    affordable: true,
    testing: "CBC, ECG, X-Ray, CT",
    rating: 4.7,
    emergencyFee: 500,
  },
  {
    id: "square",
    name: "Square Hospital",
    address: "18/F Bir Uttam Qazi Nuruzzaman Sarak, West Panthapath, Dhaka",
    distance: "4.1 km",
    icu: 2,
    ccu: 1,
    status: "Limited",
    phone: "+880 2-9990002",
    googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Square+Hospital+Dhaka",
    coordinates: [23.7531, 90.3817],
    eta: "11 mins",
    trafficCondition: "Moderate",
    recommended: true,
    testing: "MRI, CT, Troponin, Echo",
    rating: 4.8,
    emergencyFee: 1500,
  },
  {
    id: "evercare",
    name: "Evercare Hospital",
    address: "Plot 81, Block E, Bashundhara R/A, Dhaka",
    distance: "7.8 km",
    icu: 0,
    ccu: 2,
    status: "Limited",
    phone: "+880 2-9990003",
    googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Evercare+Hospital+Dhaka",
    coordinates: [23.8103, 90.4312],
    eta: "28 mins",
    trafficCondition: "Congested",
    testing: "Full Trauma & Cardiac Lab",
    rating: 4.9,
    emergencyFee: 2200,
  },
  {
    id: "bsmmu",
    name: "BSMMU (PG Hospital) Emergency",
    address: "Shahbagh Avenue, Dhaka",
    distance: "1.2 km",
    icu: 4,
    ccu: 2,
    status: "Available",
    phone: "+880 2-9990004",
    googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=BSMMU+Shahbagh+Dhaka",
    coordinates: [23.7390, 90.3958],
    eta: "3 mins",
    trafficCondition: "Clear",
    recommended: true,
    affordable: true,
    testing: "CBC, PCR, ECG, X-Ray",
    rating: 4.6,
    emergencyFee: 400,
  },
];

// High-Density Real-World Dhaka Arterial Road Centerlines
const ROAD_SQUARE_TO_SHAHBAGH: [number, number][] = [
  [23.7534, 90.3816], // Square Hospital Emergency Gate (West Panthapath)
  [23.7531, 90.3828], // Panthapath West
  [23.7527, 90.3845], // Panthapath near Green Rd junction
  [23.7523, 90.3860], // Panthapath & Green Road Crossing
  [23.7519, 90.3876], // Panthapath East
  [23.7515, 90.3892], // Panthapath opposite Bashundhara City
  [23.7511, 90.3908], // Panthapath approaching SAARC Fountain
  [23.7508, 90.3922], // SAARC Fountain Roundabout
  [23.7495, 90.3925], // Kazi Nazrul Islam Ave (VIP Road Southbound)
  [23.7479, 90.3930], // Banglamotor Overpass Ramp
  [23.7466, 90.3934], // Banglamotor Intersection
  [23.7450, 90.3941], // Approaching InterContinental Dhaka
  [23.7431, 90.3948], // InterContinental curve
  [23.7412, 90.3952], // Ruposhi Bangla / Dhaka Club edge
  [23.7396, 90.3955], // BSMMU East Gate / Shahbagh Thana
  [23.7380, 90.3956], // Shahbagh Intersection (SOS Origin Hub)
];

const ROAD_SHAHBAGH_TO_DMCH: [number, number][] = [
  [23.7380, 90.3956], // Shahbagh Roundabout
  [23.7371, 90.3970], // Kazi Nazrul Islam Ave along Ramna Park
  [23.7358, 90.3988], // Ramna Park South perimeter
  [23.7345, 90.4005], // Matsya Bhaban approach
  [23.7335, 90.4018], // Matsya Bhaban Intersection
  [23.7318, 90.4026], // High Court / Topkhana Road connector
  [23.7302, 90.4035], // Supreme Court / High Court Main Gate
  [23.7290, 90.4028], // High Court Mazar road
  [23.7278, 90.4014], // Doyel Chattar Roundabout (Curzon Hall)
  [23.7269, 90.3998], // Curzon Hall / Shahidullah Hall avenue
  [23.7262, 90.3988], // Secretariat Road East
  [23.7259, 90.3980], // Secretariat Road approach
  [23.7258, 90.3975], // DMCH Emergency Gate
];

const ROAD_FARMGATE_TO_DHANMONDI: [number, number][] = [
  [23.7588, 90.3892], // Farmgate Ananda Cinema / Overpass
  [23.7578, 90.3885], // Green Road North Entrance
  [23.7565, 90.3878], // Green Road near Tejturi Bazar
  [23.7550, 90.3870], // Green Road near Central Hospital
  [23.7535, 90.3862], // Green Life Medical College Hospital
  [23.7523, 90.3853], // Green Road & Panthapath Crossing
  [23.7527, 90.3845], // Panthapath Westbound
  [23.7531, 90.3828], // Near Square Hospital
  [23.7534, 90.3816], // Panthapath West
  [23.7525, 90.3795], // Panthapath link to Mirpur Road
  [23.7516, 90.3773], // Russell Square / Dhanmondi 32 bridge
  [23.7495, 90.3755], // Dhanmondi Lake link
];

const ROAD_DHANMONDI_TO_SHAHBAGH: [number, number][] = [
  [23.7516, 90.3773], // Russell Square
  [23.7498, 90.3785], // Mirpur Road / Shukrabad
  [23.7478, 90.3795], // Mirpur Road / Sobhanbagh
  [23.7455, 90.3805], // Kalabagan Bus Stand
  [23.7432, 90.3818], // Mirpur Road near Dhanmondi 8
  [23.7410, 90.3830], // Mirpur Road approaching Science Lab
  [23.7395, 90.3842], // Science Lab Intersection
  [23.7392, 90.3868], // Elephant Road Eastbound
  [23.7391, 90.3895], // Katabon Intersection
  [23.7388, 90.3925], // Katabon - Shahbagh Avenue
  [23.7380, 90.3956], // Shahbagh Roundabout
];

const ROAD_SHAHBAGH_TO_BSMMU: [number, number][] = [
  [23.7380, 90.3956],
  [23.7385, 90.3957],
  [23.7390, 90.3958],
];

const ROAD_SHAHBAGH_TO_EVERCARE: [number, number][] = [
  [23.7380, 90.3956], // Shahbagh
  [23.7466, 90.3934], // Banglamotor
  [23.7508, 90.3922], // SAARC Fountain
  [23.7588, 90.3892], // Farmgate
  [23.7660, 90.3940], // Bijoy Sarani Link
  [23.7740, 90.4000], // Jahangir Gate / Cantonment edge
  [23.7780, 90.4040], // Mohakhali Flyover entry
  [23.7840, 90.4100], // Mohakhali Wireless gate
  [23.7920, 90.4180], // Gulshan 1 Link
  [23.8010, 90.4230], // Pragati Sarani Northbound
  [23.8070, 90.4270], // Kuril Flyover ramp / Jamuna Future Park
  [23.8100, 90.4295], // Bashundhara Main Gate
  [23.8103, 90.4312], // Evercare Hospital (Bashundhara R/A)
];

// Helper to make a smooth bidirectional round-trip along real streets
function makeBidirectionalPath(forwardPath: [number, number][]): [number, number][] {
  const reversePath = [...forwardPath].reverse().slice(1, -1);
  return [...forwardPath, ...reversePath];
}

// Traffic Corridor Routes with Dhaka GPS Waypoints following exact road centerlines
const TRAFFIC_CORRIDORS: {
  id: string;
  name: string;
  color: string;
  status: "Clear Corridor" | "Moderate Traffic" | "Heavy Congestion";
  speed: string;
  eta: string;
  path: [number, number][];
}[] = [
  {
    id: "corridor-dmch",
    name: "Corridor Alpha (Shahbagh -> DMCH via Secretariat Rd)",
    color: "#059669", // Emerald Green
    status: "Clear Corridor",
    speed: "38 km/h",
    eta: "5 mins",
    path: ROAD_SHAHBAGH_TO_DMCH,
  },
  {
    id: "corridor-bsmmu",
    name: "Direct Slip (Shahbagh -> BSMMU Emergency Wing)",
    color: "#10B981", // Green
    status: "Clear Corridor",
    speed: "35 km/h",
    eta: "3 mins",
    path: ROAD_SHAHBAGH_TO_BSMMU,
  },
  {
    id: "corridor-square",
    name: "Corridor Beta (Shahbagh -> Square via Panthapath)",
    color: "#D97706", // Amber
    status: "Moderate Traffic",
    speed: "20 km/h",
    eta: "11 mins",
    path: [...ROAD_SQUARE_TO_SHAHBAGH].reverse(),
  },
  {
    id: "corridor-evercare",
    name: "Corridor Gamma (Shahbagh -> Evercare via Mohakhali/Kuril)",
    color: "#DC2626", // Red
    status: "Heavy Congestion",
    speed: "11 km/h",
    eta: "28 mins",
    path: ROAD_SHAHBAGH_TO_EVERCARE,
  },
];

export const DEMO_AMBULANCES: AmbulanceInfo[] = [
  {
    id: "amb-101",
    shortName: "ALS-01",
    fullName: "Shusrusha ALS-01 (Rapid Response)",
    plateNumber: "Dhaka Metro-Chha 71-4092",
    type: "ALS (Advanced Life Support)",
    specifications: "Transport Ventilator, Biphasic Defibrillator, 12-Lead ECG Monitor, Oxygen Pipeline, Syringe Drivers",
    isAvailable: true,
    statusLabel: "Available (En-Route on Panthapath/VIP Rd)",
    driverName: "Md. Jahangir Alam",
    medicalOfficer: "Paramedic Kabir Hossain (EMT-P)",
    phone: "+880 1700-000101",
    speed: "36 km/h",
    estimatedFare: "৳ 1,500",
    rating: 4.9,
    waypoints: makeBidirectionalPath(ROAD_SQUARE_TO_SHAHBAGH),
  },
  {
    id: "amb-204",
    shortName: "BLS-04",
    fullName: "Shusrusha BLS-04 (Trauma Dispatch)",
    plateNumber: "Dhaka Metro-Chha 53-8821",
    type: "BLS (Basic Life Support)",
    specifications: "Spine Board, Vacuum Splint, 2x 10L High-Pressure O2 Tanks, Portable Suction, First Response Trauma Kit",
    isAvailable: false,
    statusLabel: "Dispatched (Transporting via Secretariat Rd to DMCH)",
    driverName: "Md. Rafiqul Islam",
    medicalOfficer: "EMT Tanvir Ahmed (Trauma Lead)",
    phone: "+880 1800-000204",
    speed: "32 km/h",
    estimatedFare: "৳ 1,000",
    rating: 4.6,
    waypoints: makeBidirectionalPath(ROAD_SHAHBAGH_TO_DMCH),
  },
  {
    id: "amb-309",
    shortName: "ICU-09",
    fullName: "Shusrusha Mobile ICU-09",
    plateNumber: "Dhaka Metro-Chha 92-1145",
    type: "Mobile ICU",
    specifications: "In-Transit Critical Care Bed, Blood Gas Analyzer, Physician-on-board, Arterial Monitoring, Cardiac Support",
    isAvailable: true,
    statusLabel: "Available (Cruising Green Road/Panthapath Corridor)",
    driverName: "Md. Dulal Mia",
    medicalOfficer: "Dr. Anisur Rahman (Critical Care Specialist)",
    phone: "+880 1900-000309",
    speed: "28 km/h",
    estimatedFare: "৳ 2,200",
    rating: 4.8,
    waypoints: makeBidirectionalPath(ROAD_FARMGATE_TO_DHANMONDI),
  },
  {
    id: "amb-412",
    shortName: "NICU-12",
    fullName: "Shusrusha NeoCare-12 (Neonatal)",
    plateNumber: "Dhaka Metro-Chha 64-3012",
    type: "NeoCare (NICU)",
    specifications: "Mobile Isolette Infant Incubator, Baby T-Piece Resuscitator, Temperature Servo Control, Neonatal O2",
    isAvailable: true,
    statusLabel: "Available (Mirpur Rd & Dhanmondi Sector)",
    driverName: "Md. Monir Hossain",
    medicalOfficer: "Dr. Nusrat Jahan & Sr. Nurse Shirin",
    phone: "+880 1600-000412",
    speed: "30 km/h",
    estimatedFare: "৳ 2,000",
    rating: 4.7,
    waypoints: makeBidirectionalPath(ROAD_DHANMONDI_TO_SHAHBAGH),
  },
];

// Distance between two GPS points in kilometers (Great-Circle / Haversine)
export function getGpsDistance(p1: [number, number], p2: [number, number]): number {
  const dLat = (p2[0] - p1[0]) * (Math.PI / 180);
  const dLng = (p2[1] - p1[1]) * (Math.PI / 180);
  const lat1 = p1[0] * (Math.PI / 180);
  const lat2 = p2[0] * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return 6371 * c;
}

export type AmbulanceTier = "ALS" | "BLS" | "Mobile ICU" | "NeoCare";

export const AMBULANCE_TIERS: AmbulanceTier[] = ["ALS", "BLS", "Mobile ICU", "NeoCare"];

export function getAmbulanceTier(type: AmbulanceInfo["type"]): AmbulanceTier {
  switch (type) {
    case "ALS (Advanced Life Support)":
      return "ALS";
    case "BLS (Basic Life Support)":
      return "BLS";
    case "Mobile ICU":
      return "Mobile ICU";
    case "NeoCare (NICU)":
      return "NeoCare";
  }
}

// Distance-weighted kinematics interpolation for constant-velocity movement along road centerlines
export function calculatePositionAlongRoute(
  waypoints: [number, number][],
  progress: number
): [number, number] {
  if (waypoints.length === 0) return [0, 0];
  if (waypoints.length === 1) return waypoints[0];

  const distances: number[] = [0];
  for (let i = 0; i < waypoints.length - 1; i++) {
    const d = getGpsDistance(waypoints[i], waypoints[i + 1]);
    distances.push(distances[i] + d);
  }

  const totalDistance = distances[distances.length - 1];
  if (totalDistance === 0) return waypoints[0];

  const loopProgress = ((progress % 1) + 1) % 1;
  const targetDistance = loopProgress * totalDistance;

  let seg = 0;
  while (seg < distances.length - 2 && distances[seg + 1] < targetDistance) {
    seg++;
  }

  const segStartDist = distances[seg];
  const segEndDist = distances[seg + 1];
  const segLength = segEndDist - segStartDist;

  if (segLength === 0) return waypoints[seg];

  const frac = (targetDistance - segStartDist) / segLength;
  const p1 = waypoints[seg];
  const p2 = waypoints[seg + 1];

  const lat = p1[0] + (p2[0] - p1[0]) * frac;
  const lng = p1[1] + (p2[1] - p1[1]) * frac;

  return [lat, lng];
}

interface EmergencyMapProps {
  onSelectHospital?: (hospital: HospitalInfo) => void;
  focusedHospitalId?: string | null;
  focusedAmbulanceId?: string | null;
  onSelectAmbulance?: (ambulance: AmbulanceInfo) => void;
  ambulanceFilter?: "all" | "available";
  onAmbulanceFilterChange?: (filter: "all" | "available") => void;
  hideFleetDrawer?: boolean;
  onLocationChange?: (coords: [number, number], mode: "demo" | "gps") => void;
}

export default function EmergencyMap({
  onSelectHospital,
  focusedHospitalId,
  focusedAmbulanceId,
  onSelectAmbulance,
  ambulanceFilter,
  onAmbulanceFilterChange,
  hideFleetDrawer = false,
  onLocationChange
}: EmergencyMapProps) {
  const { t, isBn } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const ambulanceMarkersRef = useRef<Record<string, L.Marker>>({});
  const hospitalMarkersRef = useRef<Record<string, L.Marker>>({});
  const userMarkerRef = useRef<L.Marker | null>(null);

  const [selectedAmbulance, setSelectedAmbulance] = useState<AmbulanceInfo | null>(null);
  const [internalFilter, setInternalFilter] = useState<"all" | "available" | "traffic">("all");
  const activeFilter = ambulanceFilter ?? internalFilter;
  const setFilter = (next: "all" | "available") => {
    setInternalFilter(next);
    onAmbulanceFilterChange?.(next);
  };
  const [preferredTiers, setPreferredTiers] = useState<AmbulanceTier[]>([]);
  const [simulationTick, setSimulationTick] = useState(0);

  // Live GPS vs Fixed Demo Location States
  const [userLocation, setUserLocation] = useState<[number, number]>(SOS_LOCATION);
  const [locationMode, setLocationMode] = useState<"demo" | "gps">("demo");
  const [isLocating, setIsLocating] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  const handleFindMyLocation = () => {
    if (!navigator.geolocation) {
      setGpsError(t("Geolocation is not supported by your browser.", "আপনার ব্রাউজার জিওলোকেশন সমর্থন করে না।"));
      return;
    }

    setIsLocating(true);
    setGpsError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords: [number, number] = [pos.coords.latitude, pos.coords.longitude];
        setUserLocation(coords);
        setLocationMode("gps");
        setIsLocating(false);

        // Update live user marker location & popup
        if (userMarkerRef.current) {
          userMarkerRef.current.setLatLng(coords);
          userMarkerRef.current.bindPopup(`
            <div style="font-family: Inter, sans-serif; padding: 4px;">
              <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
                <span style="display: inline-block; width: 8px; height: 8px; border-radius: 9999px; background: #10B981;"></span>
                <strong style="color: #172D2A; font-size: 13px;">${t("Your Real-Time GPS Location", "আপনার রিয়েল-টাইম GPS অবস্থান")}</strong>
              </div>
              <p style="color: #64748B; font-size: 11px; margin: 0;">Lat: ${coords[0].toFixed(5)}, Lng: ${coords[1].toFixed(5)}</p>
              <p style="color: #087F68; font-size: 11px; font-weight: 600; margin-top: 4px;">${t("Verified Device Location Locked", "যাচাইকৃত ডিভাইস অবস্থান লক করা হয়েছে")}</p>
            </div>
          `).openPopup();
        }

        // Pan and zoom map to actual user coordinates
        if (mapInstanceRef.current) {
          mapInstanceRef.current.flyTo(coords, 15, { duration: 1.2 });
        }

        onLocationChange?.(coords, "gps");
      },
      (err) => {
        setIsLocating(false);
        let msg = t("Could not retrieve your current location.", "আপনার বর্তমান অবস্থান পাওয়া যায়নি।");
        if (err.code === err.PERMISSION_DENIED) {
          msg = t("Location permission denied. Please allow location access in your browser.", "অবস্থানের অনুমতি বাতিল হয়েছে। অনুগ্রহ করে ব্রাউজারে অনুমতি দিন।");
        } else if (err.code === err.TIMEOUT) {
          msg = t("Location request timed out. Please try again.", "অবস্থান নির্ণয়ের সময় শেষ হয়েছে। আবার চেষ্টা করুন।");
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          msg = t("GPS location is currently unavailable.", "GPS অবস্থান বর্তমানে পাওয়া যাচ্ছে না।");
        }
        setGpsError(msg);
        setTimeout(() => setGpsError(null), 6000);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Create Leaflet Map centered on central Dhaka
    const map = L.map(mapContainerRef.current, {
      center: [23.752, 90.397],
      zoom: 13,
      zoomControl: true,
      scrollWheelZoom: true,
    });
    mapInstanceRef.current = map;

    // OpenStreetMap (OSM) Standard Tile Layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // 1. Add User SOS Location Marker
    const sosIcon = L.divIcon({
      className: "custom-sos-icon",
      html: `
        <div style="position: relative; display: flex; align-items: center; justify-content: center; width: 44px; height: 44px;">
          <div style="position: absolute; width: 36px; height: 36px; border-radius: 9999px; background: rgba(8, 127, 104, 0.25); animation: ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="width: 28px; height: 28px; border-radius: 9999px; background: #087F68; border: 3px solid white; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3); display: flex; align-items: center; justify-content: center; color: white;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <div style="position: absolute; bottom: -18px; background: #087F68; color: white; font-size: 10px; font-weight: 700; padding: 1px 7px; border-radius: 9999px; white-space: nowrap; box-shadow: 0 2px 5px rgba(0,0,0,0.2);">
            ${t("You (SOS Point)", "আপনি (SOS পয়েন্ট)")}
          </div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 22],
    });

    const userMarker = L.marker(SOS_LOCATION, { icon: sosIcon }).addTo(map);
    userMarkerRef.current = userMarker;
    userMarker.bindPopup(`
      <div style="font-family: Inter, sans-serif; padding: 2px;">
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
          <span style="display: inline-block; width: 8px; height: 8px; border-radius: 9999px; background: #087F68;"></span>
          <strong style="color: #172D2A; font-size: 13px;">${t("Your Incident Location", "আপনার বর্তমান অবস্থান")}</strong>
        </div>
        <p style="color: #64748B; font-size: 11px; margin: 0;">${t("Shahbagh Intersection, Central Dhaka", "শাহবাগ মোড়, মধ্য ঢাকা")}</p>
        <p style="color: #087F68; font-size: 11px; font-weight: 600; margin-top: 4px;">${t("GPS Signal Locked · High Priority", "GPS সিগন্যাল যুক্ত · উচ্চ অগ্রাধিকার")}</p>
      </div>
    `);

    // 2. Add Traffic Corridors (Polylines)
    TRAFFIC_CORRIDORS.forEach((corridor) => {
      // Glow background line for contrast
      L.polyline(corridor.path, {
        color: "#ffffff",
        weight: 8,
        opacity: 0.9,
        lineCap: "round",
        lineJoin: "round",
      }).addTo(map);

      // Main traffic colored polyline
      const routeLine = L.polyline(corridor.path, {
        color: corridor.color,
        weight: 5,
        opacity: 0.9,
        dashArray: corridor.status === "Heavy Congestion" ? "8, 8" : undefined,
      }).addTo(map);

      routeLine.bindTooltip(
        `<div style="font-family: Inter, sans-serif; font-size: 11px; padding: 2px 4px;">
          <strong>${corridor.name}</strong><br/>
          <span style="color:${corridor.color}; font-weight: 600;">${corridor.status}</span> · ${corridor.speed} · ETA: ${corridor.eta}
        </div>`,
        { sticky: true }
      );
    });

    // 3. Add Hospital Markers
    DEMO_HOSPITALS.forEach((hospital) => {
      const isAvailable = hospital.status === "Available";
      const badgeColor = isAvailable ? "#087F68" : "#E11D48";

      const hospitalIcon = L.divIcon({
        className: "custom-hospital-icon",
        html: `
          <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer; transition: transform 0.2s ease;">
            <div style="width: 38px; height: 38px; border-radius: 12px; background: white; border: 2.5px solid ${badgeColor}; box-shadow: 0 10px 18px -3px rgba(0,0,0,0.25); display: flex; align-items: center; justify-content: center; color: ${badgeColor};">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z"/>
              </svg>
            </div>
            <div style="margin-top: -6px; background: ${badgeColor}; color: white; font-size: 9px; font-weight: 800; padding: 1px 6px; border-radius: 9999px; box-shadow: 0 2px 4px rgba(0,0,0,0.2); white-space: nowrap;">
              ${hospital.icu + hospital.ccu} ${t("BEDS", "শয্যা")}
            </div>
          </div>
        `,
        iconSize: [38, 48],
        iconAnchor: [19, 36],
      });

      const hMarker = L.marker(hospital.coordinates, { icon: hospitalIcon }).addTo(map);

      hMarker.bindPopup(`
        <div style="font-family: Inter, sans-serif; min-width: 220px; padding: 4px;">
          <div style="font-size: 14px; font-weight: 700; color: #172D2A; margin-bottom: 2px;">
            ${hospital.name}
          </div>
          <div style="font-size: 11px; color: #64748B; margin-bottom: 8px;">
            ${hospital.address} · <b>${hospital.distance}</b> (${t("ETA:", "সময়:")} ${hospital.eta})
          </div>

          <div style="display: flex; gap: 6px; margin-bottom: 10px;">
            <span style="font-size: 10px; background: #EFF6FF; color: #1D4ED8; font-weight: 600; padding: 3px 6px; border-radius: 6px;">
              ICU: ${hospital.icu} ${t("beds", "শয্যা")}
            </span>
            <span style="font-size: 10px; background: #FAF5FF; color: #7E22CE; font-weight: 600; padding: 3px 6px; border-radius: 6px;">
              CCU: ${hospital.ccu} ${t("beds", "শয্যা")}
            </span>
            <span style="font-size: 10px; background: ${isAvailable ? '#ECFDF5' : '#FFF1F2'}; color: ${isAvailable ? '#047857' : '#BE123C'}; font-weight: 600; padding: 3px 6px; border-radius: 6px;">
              ${isAvailable ? t("Available", "উপলব্ধ") : t("Limited", "সীমিত")}
            </span>
          </div>

          <div style="display: flex; gap: 6px;">
            <a href="tel:${hospital.phone.replace(/[^0-9+]/g, '')}"
               style="flex: 1; text-align: center; text-decoration: none; font-size: 11px; font-weight: 600; background: #F1F5F9; color: #334155; padding: 6px 8px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; gap: 4px;">
              📞 ${t("Call", "কল")} ${hospital.phone}
            </a>
            <a href="${hospital.googleMapsUrl}" target="_blank" rel="noopener noreferrer"
               style="flex: 1; text-align: center; text-decoration: none; font-size: 11px; font-weight: 600; background: #087F68; color: white; padding: 6px 8px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; gap: 4px;">
              🗺️ ${t("Directions", "দিকনির্দেশনা")}
            </a>
          </div>
        </div>
      `);

      hMarker.on("click", () => {
        onSelectHospital?.(hospital);
      });

      hospitalMarkersRef.current[hospital.id] = hMarker;
    });

    // 4. Add Initial Ambulance Markers
    DEMO_AMBULANCES.forEach((amb) => {
      const initialPos = amb.waypoints[0];
      const isAvail = amb.isAvailable;
      const themeColor = isAvail ? "#087F68" : "#E11D48";

      const ambIcon = L.divIcon({
        className: `custom-ambulance-${amb.id}`,
        html: `
          <div style="position: relative; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; cursor: pointer;">
            <div style="position: absolute; width: 34px; height: 34px; border-radius: 9999px; background: ${themeColor}33; animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;"></div>
            <div style="width: 28px; height: 28px; border-radius: 9999px; background: ${themeColor}; border: 2.5px solid white; box-shadow: 0 8px 16px -2px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1 .4-1 1v9c0 .6.4 1 1 1h2"/>
                <circle cx="7" cy="17" r="2"/>
                <path d="M9 17h6"/>
                <circle cx="17" cy="17" r="2"/>
              </svg>
            </div>
            <div style="position: absolute; top: -14px; background: #0F172A; color: white; font-size: 8px; font-weight: 800; padding: 1px 5px; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.3); white-space: nowrap;">
              ${amb.shortName}
            </div>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      });

      const aMarker = L.marker(initialPos, { icon: ambIcon }).addTo(map);

      const tier = getAmbulanceTier(amb.type);
      aMarker.bindPopup(`
        <div style="font-family: Inter, sans-serif; min-width: 220px; padding: 4px;">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 2px;">
            <strong style="color: #172D2A; font-size: 13px;">${amb.fullName}</strong>
            <div style="display: flex; align-items: center; gap: 4px; flex-shrink: 0;">
              <span style="font-size: 9px; font-weight: 700; padding: 2px 6px; border-radius: 9999px; background: #F1F5F9; color: #334155;">
                ${tier}
              </span>
              <span style="font-size: 9px; font-weight: 700; padding: 2px 6px; border-radius: 9999px; background: ${isAvail ? '#ECFDF5' : '#FFF1F2'}; color: ${isAvail ? '#047857' : '#BE123C'};">
                ${isAvail ? t('AVAILABLE', 'উপলব্ধ') : t('DISPATCHED', 'প্রেরিত')}
              </span>
            </div>
          </div>
          <div style="font-size: 11px; color: #64748B; margin-bottom: 8px;">
            ${amb.plateNumber}
          </div>
          <div style="font-size: 11px; color: #334155; margin-bottom: 2px;">
            ${t('Driver:', 'চালক:')} <b>${amb.driverName}</b>
          </div>
          <div style="font-size: 11px; color: #087F68; margin-bottom: 8px;">
            ${t('Medical Crew:', 'মেডিকেল টিম:')} <b>${amb.medicalOfficer}</b>
          </div>
          <a href="tel:${amb.phone.replace(/[^0-9+]/g, '')}"
             style="display: block; text-align: center; text-decoration: none; font-size: 11px; font-weight: 600; background: #087F68; color: white; padding: 6px 10px; border-radius: 8px;">
            📞 ${t('Direct Call:', 'সরাসরি কল:')} ${amb.phone}
          </a>
        </div>
      `);

      aMarker.on("click", () => {
        setSelectedAmbulance(amb);
        onSelectAmbulance?.(amb);
      });

      ambulanceMarkersRef.current[amb.id] = aMarker;
    });

    // Invalidate size once DOM paints to avoid partial tile rendering
    setTimeout(() => {
      map.invalidateSize();
    }, 250);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      ambulanceMarkersRef.current = {};
      hospitalMarkersRef.current = {};
    };
  }, [isBn]);

  // Real-time animation loop for moving ongoing demo ambulances
  useEffect(() => {
    const timer = setInterval(() => {
      setSimulationTick((prev) => prev + 1);
    }, 80);

    return () => clearInterval(timer);
  }, []);

  // Update ambulance marker coordinates on each tick
  useEffect(() => {
    DEMO_AMBULANCES.forEach((amb, idx) => {
      const marker = ambulanceMarkersRef.current[amb.id];
      if (!marker) return;

      // Realistic ambulance speed: smooth ~30-40 km/h steady visual cruising pace
      const speedMultiplier = 0.00008 * (idx % 2 === 0 ? 1.05 : 0.9);
      const progress = simulationTick * speedMultiplier + idx * 0.25;
      const [currentLat, currentLng] = calculatePositionAlongRoute(amb.waypoints, progress);

      marker.setLatLng([currentLat, currentLng]);
    });
  }, [simulationTick]);

  // Handle focus on specific hospital when prop changes
  useEffect(() => {
    if (!focusedHospitalId || !mapInstanceRef.current) return;
    const targetMarker = hospitalMarkersRef.current[focusedHospitalId];
    const hospital = DEMO_HOSPITALS.find((h) => h.id === focusedHospitalId);

    if (hospital && targetMarker) {
      mapInstanceRef.current.flyTo(hospital.coordinates, 15, { duration: 1.2 });
      setTimeout(() => {
        targetMarker.openPopup();
      }, 1250);
    }
  }, [focusedHospitalId]);

  // Handle focus on specific ambulance when prop changes
  useEffect(() => {
    if (!focusedAmbulanceId || !mapInstanceRef.current) return;
    const amb = DEMO_AMBULANCES.find((a) => a.id === focusedAmbulanceId);
    const targetMarker = ambulanceMarkersRef.current[focusedAmbulanceId];
    if (amb && targetMarker) {
      setSelectedAmbulance(amb);
      const latLng = targetMarker.getLatLng();
      mapInstanceRef.current.flyTo(latLng, 15, { duration: 1 });
      setTimeout(() => {
        targetMarker.openPopup();
      }, 1050);
    }
  }, [focusedAmbulanceId]);

  const availableAmbulanceCount = useMemo(
    () => DEMO_AMBULANCES.filter((amb) => amb.isAvailable).length,
    []
  );

  const toggleTierPreference = (tier: AmbulanceTier) => {
    setPreferredTiers((prev) =>
      prev.includes(tier) ? prev.filter((item) => item !== tier) : [...prev, tier]
    );
  };

  // Default sort: Available & nearest first; apply preferences when selected
  const displayedAmbulances = useMemo(() => {
    return DEMO_AMBULANCES.map((amb, idx) => {
      const anchorPos = calculatePositionAlongRoute(amb.waypoints, idx * 0.25);
      return {
        amb,
        tier: getAmbulanceTier(amb.type),
        distanceKm: getGpsDistance(userLocation, anchorPos),
      };
    })
      .filter(({ amb, tier }) => {
        if (activeFilter === "available" && !amb.isAvailable) return false;
        if (preferredTiers.length > 0 && !preferredTiers.includes(tier)) return false;
        return true;
      })
      .sort((a, b) => {
        if (a.amb.isAvailable !== b.amb.isAvailable) {
          return a.amb.isAvailable ? -1 : 1;
        }
        return a.distanceKm - b.distanceKm;
      });
  }, [activeFilter, preferredTiers, userLocation]);

  const focusAmbulanceOnMap = (amb: AmbulanceInfo) => {
    setSelectedAmbulance(amb);
    const marker = ambulanceMarkersRef.current[amb.id];
    if (marker && mapInstanceRef.current) {
      const latLng = marker.getLatLng();
      mapInstanceRef.current.flyTo(latLng, 15, { duration: 1 });
      setTimeout(() => {
        marker.openPopup();
      }, 1050);
    }
  };

  const recenterMap = () => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.flyTo([23.752, 90.397], 13, { duration: 1 });
  };

  return (
    <div className="space-y-4">
      {/* Map Control Bar & Traffic Indicator Header */}
      <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 sm:p-5 shadow-xs space-y-2.5">
        {/* Main Header Row: Title on Left, 4 Buttons Rightmost */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
          <div className="flex items-center gap-2 shrink-0">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <h3 className="font-bold text-[#172D2A] text-base flex items-center gap-1.5 whitespace-nowrap">
              <Compass size={17} className="text-[#087F68]" />
              {t("Live Emergency Radar & Dhaka Traffic Corridors", "লাইভ জরুরি রাডার ও ঢাকা ট্র্যাফিক করিডোর")}
            </h3>
          </div>

          {/* Quick Filter, GPS & Recenter Buttons - Rightmost in Single Line */}
          <div className="flex items-center gap-2 ml-auto shrink-0 flex-nowrap overflow-x-auto max-w-full">
            {locationMode === "demo" ? (
              <button
                onClick={handleFindMyLocation}
                disabled={isLocating}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#087F68] hover:bg-[#066553] active:scale-95 text-white flex items-center gap-1.5 transition shadow-xs cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
                title={t("Detect your device's actual GPS location", "আপনার ডিভাইসের সঠিক GPS অবস্থান শনাক্ত করুন")}
              >
                {isLocating ? (
                  <>
                    <Loader2 size={13} className="animate-spin" />
                    <span>{t("Acquiring GPS...", "GPS খোঁজা হচ্ছে...")}</span>
                  </>
                ) : (
                  <>
                    <LocateFixed size={13} />
                    <span>{t("Find My Current Location", "আমার বর্তমান অবস্থান খুঁজুন")}</span>
                  </>
                )}
              </button>
            ) : (
              <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-300 flex items-center gap-1.5 shadow-2xs whitespace-nowrap shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                {t("Location", "অবস্থান")} ({userLocation[0].toFixed(3)}, {userLocation[1].toFixed(3)})
              </span>
            )}

            <button
              type="button"
              onClick={() => setFilter("all")}
              aria-pressed={activeFilter === "all"}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                activeFilter === "all"
                  ? "bg-[#087F68] text-white shadow-xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {t("All Units", "সকল ইউনিট")} ({DEMO_AMBULANCES.length})
            </button>

            <button
              type="button"
              onClick={() => setFilter("available")}
              aria-pressed={activeFilter === "available"}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                activeFilter === "available"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              }`}
            >
              <ShieldCheck size={13} aria-hidden="true" />
              <span>{t("Available Only", "শুধুমাত্র উপলব্ধ")} ({availableAmbulanceCount})</span>
            </button>

            <button
              onClick={recenterMap}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center gap-1 transition cursor-pointer whitespace-nowrap shrink-0"
              title={t("Recenter Map View", "ম্যাপ কেন্দ্রস্থলে আনুন")}
            >
              <Maximize2 size={13} />
              <span>{t("Recenter", "রিসেন্টার")}</span>
            </button>
          </div>
        </div>

        {/* Subtitle Text - shown only when live GPS lock is active */}
        {locationMode === "gps" && (
          <p className="text-xs text-gray-500 whitespace-nowrap overflow-hidden text-ellipsis">
            {isBn
              ? `লাইভ ডিভাইস GPS অবস্থান যুক্ত (${userLocation[0].toFixed(4)}, ${userLocation[1].toFixed(4)}) এবং রিয়েল-টাইম ট্র্যাফিক করিডোর সক্রিয়।`
              : `Live device GPS location locked (${userLocation[0].toFixed(4)}, ${userLocation[1].toFixed(4)}) with real-time transit telemetry and active corridors.`}
          </p>
        )}

        {/* GPS Error notification if user denies location */}
        {gpsError && (
          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center justify-between gap-2">
            <span>⚠️ {gpsError}</span>
            <button
              onClick={() => setGpsError(null)}
              className="text-amber-900 font-bold hover:underline cursor-pointer"
            >
              {t("Dismiss", "বাতিল")}
            </button>
          </div>
        )}
      </div>

      {/* Leaflet Map Frame */}
      <div className="relative isolate z-0 rounded-2xl overflow-hidden border border-[#E7EFEB] shadow-sm bg-gray-100">
        <div
          ref={mapContainerRef}
          style={{ height: "460px", width: "100%", zIndex: 1 }}
          className="leaflet-touch"
        />

        {/* Floating SOS badge overlay - placed on TOP-RIGHT so it does not block OSM +/- zoom controls */}
        <div className="absolute top-3 right-3 z-[1000] bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl border border-gray-200 shadow-md flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
          </span>
          <span className="text-xs font-bold text-gray-800">
            {t("Live Dhaka Corridor Dispatch Grid", "লাইভ ঢাকা করিডোর ডিসপ্যাচ গ্রিড")}
          </span>
        </div>
      </div>

      {/* Active Ambulances Fleet Drawer / Cards */}
      {!hideFleetDrawer && (
      <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold text-[#172D2A] flex items-center gap-1.5">
              <Ambulance size={16} className="text-[#087F68]" aria-hidden="true" />
              {t("Tracked Fleet: Ongoing Ambulances", "ট্র্যাককৃত বহর: চলমান অ্যাম্বুলেন্স")} ({displayedAmbulances.length})
            </h4>
            <span className="text-[11px] text-gray-500 font-medium">
              · {t("Available & nearest first", "উপলব্ধ ও নিকটতম আগে")}
            </span>
          </div>

          <div
            role="group"
            aria-label={t("Ambulance type preferences", "অ্যাম্বুলেন্স ধরন পছন্দ")}
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setPreferredTiers([])}
              aria-pressed={preferredTiers.length === 0}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                preferredTiers.length === 0
                  ? "bg-[#087F68] text-white shadow-xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {t("All Types", "সব ধরন")}
            </button>
            {AMBULANCE_TIERS.map((tier) => {
              const active = preferredTiers.includes(tier);
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => toggleTierPreference(tier)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#087F68] text-white shadow-xs"
                      : "bg-[#F5FAF8] text-[#087F68] border border-[#D5EADB] hover:bg-emerald-50"
                  }`}
                >
                  {tier}
                </button>
              );
            })}
          </div>
        </div>

        {displayedAmbulances.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/70 p-6 text-center space-y-2">
            <p className="text-sm font-semibold text-gray-700">
              {t("No ambulances match the selected preferences.", "নির্বাচিত পছন্দের সাথে কোনো অ্যাম্বুলেন্স পাওয়া যায়নি।")}
            </p>
            <button
              type="button"
              onClick={() => {
                setPreferredTiers([]);
                setFilter("all");
              }}
              className="px-3 py-1.5 rounded-lg bg-[#087F68] hover:bg-[#066553] text-white text-xs font-semibold transition cursor-pointer"
            >
              {t("Show Default Order", "ডিফল্ট তালিকা দেখুন")}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {displayedAmbulances.map(({ amb, tier }) => {
              const isSelected = selectedAmbulance?.id === amb.id;
              return (
                <div
                  key={amb.id}
                  className={`p-4 rounded-xl border transition ${
                    isSelected
                      ? "border-[#087F68] bg-[#F5FAF8] ring-2 ring-[#087F68]/20"
                      : "border-gray-200 bg-white hover:border-[#087F68]/50 hover:bg-gray-50/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          amb.isAvailable
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        <Ambulance size={18} aria-hidden="true" />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h5 className="font-bold text-gray-900 text-sm">{amb.fullName}</h5>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                            {tier}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              amb.isAvailable
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {amb.isAvailable ? t("Available", "উপলব্ধ") : t("Dispatched", "প্রেরিত")}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {amb.plateNumber} · {t("Fare:", "ভাড়া:")} <span className="font-bold text-[#087F68]">{amb.estimatedFare}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Driver & Medical Personnel */}
                  <div className="mt-3 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                    <div className="space-y-0.5 text-xs text-gray-600">
                      <div>
                        {t("Driver:", "চালক:")} <span className="font-semibold text-gray-800">{amb.driverName}</span>
                      </div>
                      <div>
                        {t("Medical Crew:", "মেডিকেল টিম:")} <span className="font-semibold text-[#087F68]">{amb.medicalOfficer}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => focusAmbulanceOnMap(amb)}
                        className="px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
                      >
                        <Compass size={13} aria-hidden="true" />
                        {t("Track", "ট্র্যাক")}
                      </button>

                      <a
                        href={`tel:${amb.phone.replace(/[^0-9+]/g, "")}`}
                        className="px-3 py-1.5 bg-[#087F68] hover:bg-[#066553] text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition shadow-xs"
                      >
                        <Phone size={13} aria-hidden="true" />
                        {t("Call", "কল")} {amb.phone}
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      )}
    </div>
  );
}
