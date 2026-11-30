export interface MedicationReminder {
  id: string;
  prescriptionId: string;
  name: string;
  generic: string;
  dosage: string;
  timing: "Morning" | "Afternoon" | "Night" | "Before Meals" | "After Meals";
  scheduledTime: string; // e.g. "02:00 PM"
  countdown: string;
  instruction: string;
  takenToday: boolean;
  takenAt?: string;
}

export interface UploadedPrescription {
  id: string;
  fileName: string;
  fileSize: string;
  doctorName: string;
  date: string;
  hospital: string;
  diagnosis: string;
  medications: MedicationReminder[];
}

export interface DoctorAppointmentReminder {
  id: string;
  doctorName: string;
  degree: string;
  specialty: string;
  hospital: string;
  room: string;
  date: string;
  time: string;
  token: string;
  status: "Confirmed" | "Waiting" | "Rescheduled";
  notes: string;
}

export interface VaccinationReminder {
  id: string;
  vaccineName: string;
  doseNumber: string;
  date: string;
  time: string;
  center: string;
  booth: string;
  status: "Scheduled" | "Completed";
  targetAge: string;
  notes: string;
  whoCompliant: boolean;
}

const STORAGE_KEY_PRESCRIPTIONS = "shusrusha_uploaded_prescriptions";

const INITIAL_PRESCRIPTIONS: UploadedPrescription[] = [
  {
    id: "rx-101",
    fileName: "Prescription_Dr_Ayesha_Rahman_Nov2026.pdf",
    fileSize: "1.4 MB",
    doctorName: "Dr. Ayesha Rahman, MBBS, FCPS",
    date: "November 24, 2026",
    hospital: "Square Hospital, Dhaka",
    diagnosis: "Atypical Non-Cardiac Chest Discomfort, Mild Stress Tachycardia",
    medications: [
      {
        id: "med-1",
        prescriptionId: "rx-101",
        name: "Napa Extend",
        generic: "Paracetamol BP 665mg",
        dosage: "1 tablet after meals",
        timing: "After Meals",
        scheduledTime: "02:00 PM",
        countdown: "Next dose today at 02:00 PM",
        instruction: "Take with water after lunch",
        takenToday: false
      },
      {
        id: "med-2",
        prescriptionId: "rx-101",
        name: "Seclo 20mg",
        generic: "Omeprazole USP 20mg",
        dosage: "1 capsule (30 mins before food)",
        timing: "Before Meals",
        scheduledTime: "07:30 AM",
        countdown: "Tomorrow at 07:30 AM",
        instruction: "Take on an empty stomach with a full glass of water",
        takenToday: true,
        takenAt: "Today at 07:45 AM"
      },
      {
        id: "med-3",
        prescriptionId: "rx-101",
        name: "Monas 10mg",
        generic: "Montelukast USP 10mg",
        dosage: "1 tablet at bedtime",
        timing: "Night",
        scheduledTime: "09:30 PM",
        countdown: "Tonight at 09:30 PM",
        instruction: "Take before sleeping with warm water",
        takenToday: false
      }
    ]
  }
];

export const DEFAULT_APPOINTMENT: DoctorAppointmentReminder = {
  id: "apt-101",
  doctorName: "Dr. Ayesha Rahman",
  degree: "MBBS, FCPS (Cardiology), MRCP (UK)",
  specialty: "Consultant Cardiologist & Internal Medicine",
  hospital: "Square Hospital, Dhaka",
  room: "OPD Complex - Block B, Room 402",
  date: "Saturday, December 05, 2026",
  time: "10:30 AM (Morning Slot)",
  token: "Serial #A-101",
  status: "Confirmed",
  notes: "Follow-up clinical assessment for chest discomfort & review of latest ECG & lipid pathology."
};

export const DEFAULT_VACCINATION: VaccinationReminder = {
  id: "vac-201",
  vaccineName: "Tetanus Toxoid (TT) Booster & Influenza Vaccine",
  doseNumber: "Adult Booster (Dose 3 of 5)",
  date: "Friday, December 18, 2026",
  time: "11:00 AM - 12:30 PM",
  center: "Dhaka Medical College Hospital - EPI Center",
  booth: "Adult Immunization Wing, Booth 2",
  status: "Scheduled",
  targetAge: "Adult (18+ Years)",
  notes: "Routine 10-year adult tetanus-diphtheria prevention + seasonal quadrivalent flu immunization.",
  whoCompliant: true
};

export function getStoredPrescriptions(): UploadedPrescription[] {
  if (typeof window === "undefined") return INITIAL_PRESCRIPTIONS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PRESCRIPTIONS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_PRESCRIPTIONS, JSON.stringify(INITIAL_PRESCRIPTIONS));
      return INITIAL_PRESCRIPTIONS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_PRESCRIPTIONS;
  }
}

export function saveStoredPrescriptions(prescriptions: UploadedPrescription[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY_PRESCRIPTIONS, JSON.stringify(prescriptions));
  } catch (err) {
    console.error("Failed to save prescriptions to localStorage:", err);
  }
}

export function addUploadedPrescription(
  file: File,
  doctorName = "Dr. Consultant, MBBS"
): UploadedPrescription {
  const prescriptions = getStoredPrescriptions();
  const newId = `rx-${Date.now()}`;
  const fileSizeMb = (file.size / (1024 * 1024)).toFixed(1);

  // Simulated smart OCR extraction of medication taking times based on file name or generic patterns
  const newMedications: MedicationReminder[] = [
    {
      id: `med-${Date.now()}-1`,
      prescriptionId: newId,
      name: "Ceevit 250mg",
      generic: "Ascorbic Acid (Vitamin C)",
      dosage: "1 chewable tablet daily",
      timing: "Morning",
      scheduledTime: "10:00 AM",
      countdown: "Tomorrow at 10:00 AM",
      instruction: "Chew after breakfast for immune defense",
      takenToday: false
    },
    {
      id: `med-${Date.now()}-2`,
      prescriptionId: newId,
      name: "Bizoran 5/20",
      generic: "Amlodipine + Olmesartan",
      dosage: "1 tablet daily",
      timing: "Night",
      scheduledTime: "08:30 PM",
      countdown: "Tonight at 08:30 PM",
      instruction: "Take at regular hour after dinner",
      takenToday: false
    }
  ];

  const newPrescription: UploadedPrescription = {
    id: newId,
    fileName: file.name,
    fileSize: `${fileSizeMb || "1.2"} MB`,
    doctorName,
    date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    hospital: "Dhaka Central Medical Consultations",
    diagnosis: "General Wellness & Routine Prescribed Regimen",
    medications: newMedications
  };

  const updated = [newPrescription, ...prescriptions];
  saveStoredPrescriptions(updated);
  return newPrescription;
}

export function toggleMedicationTaken(medId: string): UploadedPrescription[] {
  const prescriptions = getStoredPrescriptions();
  const updated = prescriptions.map((p) => ({
    ...p,
    medications: p.medications.map((m) => {
      if (m.id === medId) {
        const nextTaken = !m.takenToday;
        return {
          ...m,
          takenToday: nextTaken,
          takenAt: nextTaken ? `Marked taken at ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : undefined
        };
      }
      return m;
    })
  }));
  saveStoredPrescriptions(updated);
  return updated;
}

export function removePrescription(prescriptionId: string): UploadedPrescription[] {
  const prescriptions = getStoredPrescriptions();
  const updated = prescriptions.filter((p) => p.id !== prescriptionId);
  saveStoredPrescriptions(updated);
  return updated;
}

export function resetDemoPrescriptions(): UploadedPrescription[] {
  saveStoredPrescriptions(INITIAL_PRESCRIPTIONS);
  return INITIAL_PRESCRIPTIONS;
}
