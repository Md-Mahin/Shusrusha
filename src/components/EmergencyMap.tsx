import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  Ambulance,
  Phone,
  ShieldCheck,
  Clock,
  Compass,
  Layers,
  Activity,
  Maximize2
} from "lucide-react";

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
  phone: string;
  speed: string;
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
    phone: "+880 2-55165088",
    googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Dhaka+Medical+College+Hospital+Dhaka",
    coordinates: [23.7258, 90.3975],
    eta: "5 mins",
    trafficCondition: "Clear",
  },
  {
    id: "square",
    name: "Square Hospital",
    address: "18/F Bir Uttam Qazi Nuruzzaman Sarak, West Panthapath, Dhaka",
    distance: "4.1 km",
    icu: 2,
    ccu: 1,
    status: "Limited",
    phone: "10616",
    googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Square+Hospital+Dhaka",
    coordinates: [23.7531, 90.3817],
    eta: "11 mins",
    trafficCondition: "Moderate",
  },
  {
    id: "evercare",
    name: "Evercare Hospital",
    address: "Plot 81, Block E, Bashundhara R/A, Dhaka",
    distance: "7.8 km",
    icu: 0,
    ccu: 2,
    status: "Limited",
    phone: "10678",
    googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Evercare+Hospital+Dhaka",
    coordinates: [23.8103, 90.4312],
    eta: "28 mins",
    trafficCondition: "Congested",
  },
  {
    id: "bsmmu",
    name: "BSMMU (PG Hospital) Emergency",
    address: "Shahbagh Avenue, Dhaka",
    distance: "1.2 km",
    icu: 4,
    ccu: 2,
    status: "Available",
    phone: "+880 2-9661051",
    googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=BSMMU+Shahbagh+Dhaka",
    coordinates: [23.7390, 90.3958],
    eta: "3 mins",
    trafficCondition: "Clear",
  },
];

// Traffic Corridor Routes with Dhaka GPS Waypoints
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
    path: [
      [23.7380, 90.3955],
      [23.7360, 90.3960],
      [23.7320, 90.3965],
      [23.7285, 90.3970],
      [23.7258, 90.3975],
    ],
  },
  {
    id: "corridor-bsmmu",
    name: "Direct Slip (Shahbagh -> BSMMU Emergency Wing)",
    color: "#10B981", // Green
    status: "Clear Corridor",
    speed: "35 km/h",
    eta: "3 mins",
    path: [
      [23.7380, 90.3955],
      [23.7385, 90.3957],
      [23.7390, 90.3958],
    ],
  },
  {
    id: "corridor-square",
    name: "Corridor Beta (Shahbagh -> Square via Panthapath)",
    color: "#D97706", // Amber
    status: "Moderate Traffic",
    speed: "20 km/h",
    eta: "11 mins",
    path: [
      [23.7380, 90.3955],
      [23.7430, 90.3940],
      [23.7470, 90.3930],
      [23.7505, 90.3890],
      [23.7520, 90.3850],
      [23.7531, 90.3817],
    ],
  },
  {
    id: "corridor-evercare",
    name: "Corridor Gamma (Shahbagh -> Evercare via Mohakhali/Kuril)",
    color: "#DC2626", // Red
    status: "Heavy Congestion",
    speed: "11 km/h",
    eta: "28 mins",
    path: [
      [23.7380, 90.3955],
      [23.7470, 90.3930],
      [23.7570, 90.3910],
      [23.7780, 90.4040],
      [23.7920, 90.4180],
      [23.8040, 90.4260],
      [23.8103, 90.4312],
    ],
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
    statusLabel: "Available (En-Route to SOS Hub)",
    driverName: "Kabir Hossain (Paramedic)",
    phone: "+880 1713-999001",
    speed: "42 km/h",
    waypoints: [
      [23.7531, 90.3817],
      [23.7505, 90.3890],
      [23.7470, 90.3930],
      [23.7430, 90.3940],
      [23.7380, 90.3955],
      [23.7430, 90.3940],
      [23.7470, 90.3930],
      [23.7505, 90.3890],
      [23.7531, 90.3817],
    ],
  },
  {
    id: "amb-204",
    shortName: "BLS-04",
    fullName: "Shusrusha BLS-04 (Trauma Dispatch)",
    plateNumber: "Dhaka Metro-Chha 53-8821",
    type: "BLS (Basic Life Support)",
    specifications: "Spine Board, Vacuum Splint, 2x 10L High-Pressure O2 Tanks, Portable Suction, First Response Trauma Kit",
    isAvailable: false,
    statusLabel: "Dispatched (Transporting Patient to DMCH)",
    driverName: "Rafiqul Islam",
    phone: "+880 1819-224402",
    speed: "35 km/h",
    waypoints: [
      [23.7380, 90.3955],
      [23.7340, 90.3962],
      [23.7290, 90.3968],
      [23.7258, 90.3975],
      [23.7290, 90.3968],
      [23.7340, 90.3962],
      [23.7380, 90.3955],
    ],
  },
  {
    id: "amb-309",
    shortName: "ICU-09",
    fullName: "Shusrusha Mobile ICU-09",
    plateNumber: "Dhaka Metro-Chha 92-1145",
    type: "Mobile ICU",
    specifications: "In-Transit Critical Care Bed, Blood Gas Analyzer, Physician-on-board, Arterial Monitoring, Cardiac Support",
    isAvailable: true,
    statusLabel: "Available (Standby at Farmgate Point)",
    driverName: "Dr. Anisur Rahman & Paramedics",
    phone: "+880 1912-778803",
    speed: "25 km/h",
    waypoints: [
      [23.7580, 90.3880],
      [23.7540, 90.3875],
      [23.7490, 90.3860],
      [23.7450, 90.3840],
      [23.7490, 90.3860],
      [23.7540, 90.3875],
      [23.7580, 90.3880],
    ],
  },
  {
    id: "amb-412",
    shortName: "NICU-12",
    fullName: "Shusrusha NeoCare-12 (Neonatal)",
    plateNumber: "Dhaka Metro-Chha 64-3012",
    type: "NeoCare (NICU)",
    specifications: "Mobile Isolette Infant Incubator, Baby T-Piece Resuscitator, Temperature Servo Control, Neonatal O2",
    isAvailable: true,
    statusLabel: "Available (Dhanmondi Sector)",
    driverName: "Sr. Nurse Shirin & Driver Monir",
    phone: "+880 1610-554499",
    speed: "30 km/h",
    waypoints: [
      [23.7440, 90.3720],
      [23.7475, 90.3735],
      [23.7510, 90.3760],
      [23.7475, 90.3735],
      [23.7440, 90.3720],
    ],
  },
];

// Calculate smooth position along waypoints
function calculatePositionAlongRoute(
  waypoints: [number, number][],
  progress: number
): [number, number] {
  if (waypoints.length === 0) return [0, 0];
  if (waypoints.length === 1) return waypoints[0];

  const totalSegments = waypoints.length - 1;
  const loopT = ((progress % 1) + 1) % 1;
  const rawIdx = loopT * totalSegments;
  const segmentIdx = Math.min(Math.floor(rawIdx), totalSegments - 1);
  const frac = rawIdx - segmentIdx;

  const [lat1, lng1] = waypoints[segmentIdx];
  const [lat2, lng2] = waypoints[segmentIdx + 1];

  const lat = lat1 + (lat2 - lat1) * frac;
  const lng = lng1 + (lng2 - lng1) * frac;

  return [lat, lng];
}

interface EmergencyMapProps {
  onSelectHospital?: (hospital: HospitalInfo) => void;
  focusedHospitalId?: string | null;
}

export default function EmergencyMap({
  onSelectHospital,
  focusedHospitalId
}: EmergencyMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const ambulanceMarkersRef = useRef<Record<string, L.Marker>>({});
  const hospitalMarkersRef = useRef<Record<string, L.Marker>>({});

  const [selectedAmbulance, setSelectedAmbulance] = useState<AmbulanceInfo | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "available" | "traffic">("all");
  const [simulationTick, setSimulationTick] = useState(0);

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

    // Authenticated CARTO Voyager Basemap Tiles
    const cartoKey = import.meta.env.VITE_CARTO_API_KEY || "cb1_5im4_1_5662989d792199398b0ee498";
    const cartoTileUrl =
      import.meta.env.VITE_CARTO_TILE_URL ||
      `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${cartoKey}`;

    L.tileLayer(cartoTileUrl, {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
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
            You (SOS Point)
          </div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 22],
    });

    const userMarker = L.marker(SOS_LOCATION, { icon: sosIcon }).addTo(map);
    userMarker.bindPopup(`
      <div style="font-family: Inter, sans-serif; padding: 2px;">
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
          <span style="display: inline-block; width: 8px; height: 8px; border-radius: 9999px; background: #087F68;"></span>
          <strong style="color: #172D2A; font-size: 13px;">Your Incident Location</strong>
        </div>
        <p style="color: #64748B; font-size: 11px; margin: 0;">Shahbagh Intersection, Central Dhaka</p>
        <p style="color: #087F68; font-size: 11px; font-weight: 600; margin-top: 4px;">GPS Signal Locked · High Priority</p>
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
              ${hospital.icu + hospital.ccu} BEDS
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
            ${hospital.address} · <b>${hospital.distance}</b> (ETA: ${hospital.eta})
          </div>

          <div style="display: flex; gap: 6px; margin-bottom: 10px;">
            <span style="font-size: 10px; background: #EFF6FF; color: #1D4ED8; font-weight: 600; padding: 3px 6px; border-radius: 6px;">
              ICU: ${hospital.icu} beds
            </span>
            <span style="font-size: 10px; background: #FAF5FF; color: #7E22CE; font-weight: 600; padding: 3px 6px; border-radius: 6px;">
              CCU: ${hospital.ccu} beds
            </span>
            <span style="font-size: 10px; background: ${isAvailable ? '#ECFDF5' : '#FFF1F2'}; color: ${isAvailable ? '#047857' : '#BE123C'}; font-weight: 600; padding: 3px 6px; border-radius: 6px;">
              ${hospital.status}
            </span>
          </div>

          <div style="display: flex; gap: 6px;">
            <a href="tel:${hospital.phone.replace(/[^0-9+]/g, '')}"
               style="flex: 1; text-align: center; text-decoration: none; font-size: 11px; font-weight: 600; background: #F1F5F9; color: #334155; padding: 6px 8px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; gap: 4px;">
              📞 Call ${hospital.phone}
            </a>
            <a href="${hospital.googleMapsUrl}" target="_blank" rel="noopener noreferrer"
               style="flex: 1; text-align: center; text-decoration: none; font-size: 11px; font-weight: 600; background: #087F68; color: white; padding: 6px 8px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; gap: 4px;">
              🗺️ Directions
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

      aMarker.bindPopup(`
        <div style="font-family: Inter, sans-serif; min-width: 220px; padding: 4px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
            <strong style="color: #172D2A; font-size: 13px;">${amb.fullName}</strong>
            <span style="font-size: 9px; font-weight: 700; padding: 2px 6px; border-radius: 9999px; background: ${isAvail ? '#ECFDF5' : '#FFF1F2'}; color: ${isAvail ? '#047857' : '#BE123C'};">
              ${isAvail ? 'AVAILABLE' : 'DISPATCHED'}
            </span>
          </div>
          <div style="font-size: 11px; color: #64748B; margin-bottom: 6px;">
            ${amb.plateNumber} · Speed: <b>${amb.speed}</b>
          </div>
          <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 6px; font-size: 10px; color: #475569; margin-bottom: 8px;">
            <b>Spec:</b> ${amb.specifications}
          </div>
          <div style="font-size: 11px; color: #334155; margin-bottom: 8px;">
            Driver: <b>${amb.driverName}</b>
          </div>
          <a href="tel:${amb.phone.replace(/[^0-9+]/g, '')}"
             style="display: block; text-align: center; text-decoration: none; font-size: 11px; font-weight: 600; background: #087F68; color: white; padding: 6px 10px; border-radius: 8px;">
            📞 Direct Call: ${amb.phone}
          </a>
        </div>
      `);

      aMarker.on("click", () => {
        setSelectedAmbulance(amb);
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
  }, []);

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

      // Each ambulance moves with slightly different phase and speed
      const speedMultiplier = 0.0006 * (idx % 2 === 0 ? 1.1 : 0.85);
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

  // Filter ambulances
  const displayedAmbulances = DEMO_AMBULANCES.filter((amb) => {
    if (activeFilter === "available") return amb.isAvailable;
    return true;
  });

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
      <div className="bg-white border border-[#E7EFEB] rounded-2xl p-4 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <h3 className="font-bold text-[#172D2A] text-base flex items-center gap-1.5">
                <Compass size={17} className="text-[#087F68]" />
                Live Emergency Radar & Dhaka Traffic Corridors
              </h3>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Active routes mapped from your location (Shahbagh) with real-time transit telemetry and animated demo ambulances.
            </p>
          </div>

          {/* Quick Filter & Recenter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeFilter === "all"
                  ? "bg-[#087F68] text-white shadow-xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              All Units (4)
            </button>

            <button
              onClick={() => setActiveFilter("available")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                activeFilter === "available"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              }`}
            >
              <ShieldCheck size={13} />
              Available Only (3)
            </button>

            <button
              onClick={recenterMap}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center gap-1 transition"
              title="Recenter Map View"
            >
              <Maximize2 size={13} />
              Recenter
            </button>
          </div>
        </div>

        {/* Traffic Speed Legend */}
        <div className="mt-3 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-gray-400 font-medium flex items-center gap-1">
              <Layers size={13} /> Corridor Traffic:
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
              <span className="text-gray-700 font-medium">Free Flow (&gt;35 km/h)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
              <span className="text-gray-700 font-medium">Moderate (15-30 km/h)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span>
              <span className="text-gray-700 font-medium">Heavy Congestion (&lt;15 km/h)</span>
            </div>
          </div>

          <div className="text-[11px] text-gray-500 flex items-center gap-1">
            <Clock size={12} className="text-[#087F68]" />
            Telemetry updated live every 80ms
          </div>
        </div>
      </div>

      {/* Leaflet Map Frame */}
      <div className="relative rounded-2xl overflow-hidden border border-[#E7EFEB] shadow-sm bg-gray-100">
        <div
          ref={mapContainerRef}
          style={{ height: "460px", width: "100%", zIndex: 1 }}
          className="leaflet-touch"
        />

        {/* Floating SOS badge overlay */}
        <div className="absolute top-3 left-3 z-[1000] bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl border border-gray-200 shadow-md flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
          </span>
          <span className="text-xs font-bold text-gray-800">
            Live Dhaka Corridor Dispatch Grid
          </span>
        </div>

        {/* Floating Map Help note */}
        <div className="absolute bottom-3 left-3 z-[1000] bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-gray-200 text-[10px] text-gray-600 shadow-xs hidden sm:block">
          💡 Click any hospital or moving ambulance icon to inspect equipment and place emergency calls.
        </div>
      </div>

      {/* Active Ambulances Fleet Drawer / Cards */}
      <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h4 className="text-sm font-bold text-[#172D2A] flex items-center gap-1.5">
              <Ambulance size={16} className="text-[#087F68]" />
              Tracked Fleet: Ongoing Ambulances ({displayedAmbulances.length})
            </h4>
            <p className="text-xs text-gray-500 mt-0.5">
              Select any ongoing ambulance to fly to its live GPS location or place an instant phone call.
            </p>
          </div>

          <span className="text-xs bg-[#F5FAF8] text-[#087F68] font-semibold px-2.5 py-1 rounded-full border border-[#D5EADB] w-fit">
            Simulated Dynamic Transit
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {displayedAmbulances.map((amb) => {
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
                      <Ambulance size={18} />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h5 className="font-bold text-gray-900 text-sm">{amb.fullName}</h5>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            amb.isAvailable
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {amb.isAvailable ? "Available" : "Dispatched"}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {amb.plateNumber} · Speed: <span className="font-semibold text-gray-700">{amb.speed}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Specification Box */}
                <div className="mt-3 bg-gray-50 border border-gray-100 rounded-lg p-2.5 text-xs text-gray-700">
                  <p className="font-semibold text-gray-800 flex items-center gap-1 text-[11px] mb-1">
                    <Activity size={12} className="text-[#087F68]" />
                    {amb.type} Specifications:
                  </p>
                  <p className="text-gray-600 text-[11px] leading-relaxed">
                    {amb.specifications}
                  </p>
                </div>

                {/* Driver & Action Links */}
                <div className="mt-3 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-gray-600">
                    Crew: <span className="font-medium text-gray-800">{amb.driverName}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => focusAmbulanceOnMap(amb)}
                      className="px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
                    >
                      <Compass size={13} />
                      Track
                    </button>

                    <a
                      href={`tel:${amb.phone.replace(/[^0-9+]/g, "")}`}
                      className="px-3 py-1.5 bg-[#087F68] hover:bg-[#066553] text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition shadow-xs"
                    >
                      <Phone size={13} />
                      Call {amb.phone}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
