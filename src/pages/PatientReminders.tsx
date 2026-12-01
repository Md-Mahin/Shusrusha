import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Bell,
  Calendar,
  Clock,
  CalendarClock,
  Pill,
  Stethoscope,
  Syringe,
  Upload,
  CheckCircle2,
  FileText,
  MapPin,
  ExternalLink,
  ChevronRight,
  Trash2,
  Sparkles,
  RotateCcw,
  Check
} from "lucide-react";
import ReminderScheduleAnimation from "../components/ReminderScheduleAnimation";
import { useLanguage } from "../context/LanguageContext";
import {
  getStoredPrescriptions,
  addUploadedPrescription,
  toggleMedicationTaken,
  removePrescription,
  resetDemoPrescriptions,
  DEFAULT_APPOINTMENT,
  DEFAULT_VACCINATION,
  type UploadedPrescription
} from "../utils/mockReminders";

export default function PatientReminders() {
  const { t } = useLanguage();
  const [prescriptions, setPrescriptions] = useState<UploadedPrescription[]>(getStoredPrescriptions());
  const [appointment] = useState(DEFAULT_APPOINTMENT);
  const [vaccination] = useState(DEFAULT_VACCINATION);
  const [notificationToast, setNotificationToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setNotificationToast(msg);
    setTimeout(() => setNotificationToast(null), 4000);
  };

  // Upload handler for prescription file
  const handlePrescriptionUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newRx = addUploadedPrescription(file, "Dr. Ayesha Rahman, MBBS, FCPS");
    setPrescriptions(getStoredPrescriptions());
    showToast(`Prescription "${file.name}" uploaded! Extracted ${newRx.medications.length} medication dose reminders.`);
    e.target.value = "";
  };

  // Toggle medicine status
  const handleToggleMed = (medId: string, medName: string) => {
    const updated = toggleMedicationTaken(medId);
    setPrescriptions(updated);
    showToast(`Updated status for ${medName}.`);
  };

  // Remove prescription
  const handleRemoveRx = (rxId: string, rxName: string) => {
    const updated = removePrescription(rxId);
    setPrescriptions(updated);
    showToast(`Prescription "${rxName}" removed.`);
  };

  // Reset to default sample
  const handleResetSample = () => {
    const reset = resetDemoPrescriptions();
    setPrescriptions(reset);
    showToast("Restored demo prescription and dose schedules.");
  };

  // Gather all medications across all uploaded prescriptions
  const allMedications = prescriptions.flatMap((p) => p.medications);
  const nextMedication = allMedications.find((m) => !m.takenToday) || allMedications[0];

  return (
    <div className="space-y-7">
      {/* 0. Top Animated Banner */}
      <ReminderScheduleAnimation />

      {/* 1. Header with Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5F5EF] text-[#087F68] text-xs font-bold mb-2">
            <Bell size={13} />
            <span>{t("Patient Reminder Dashboard")}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#172D2A]">
            {t("Health Reminders & Dose Timers")}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl">
            {t("Live updates on your upcoming WHO vaccination dates, scheduled doctor visits, and daily prescription medication alarms.")}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <label className="flex items-center gap-2 bg-[#087F68] hover:bg-[#066b58] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition shadow-xs">
            <Upload size={16} />
            <span>{t("Upload Prescription")}</span>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handlePrescriptionUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Success / Alert Toast */}
      <AnimatePresence>
        {notificationToast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-2xl bg-[#DFF5EE] border border-[#087F68]/30 text-[#087F68] flex items-center justify-between gap-3 text-xs sm:text-sm font-bold shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={18} className="text-[#087F68] shrink-0" />
              <span>{notificationToast}</span>
            </div>
            <button
              onClick={() => setNotificationToast(null)}
              className="text-gray-400 hover:text-gray-600 text-xs font-bold"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. THREE CORE SUMMARY ALERT CARDS (Vaccination, Doctor Appointment, Next Dose) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* CARD A: NEXT VACCINATION DATE */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-2xs hover:border-[#087F68]/40 transition space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
                <Syringe size={20} />
              </div>
              <div>
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                  Upcoming Vaccination
                </span>
                <h4 className="text-sm font-bold text-[#172D2A]">
                  WHO EPI Protocol
                </h4>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black">
              Dec 18
            </span>
          </div>

          <div className="space-y-2 pt-1 border-t border-gray-100 text-xs">
            <div className="font-bold text-gray-800 text-sm">
              {vaccination.vaccineName}
            </div>
            <div className="text-gray-500 flex items-center gap-1.5">
              <Calendar size={13} className="text-gray-400 shrink-0" />
              <span>{vaccination.date}</span>
            </div>
            <div className="text-gray-500 flex items-center gap-1.5">
              <Clock size={13} className="text-gray-400 shrink-0" />
              <span>{vaccination.time}</span>
            </div>
            <div className="text-gray-500 flex items-center gap-1.5">
              <MapPin size={13} className="text-emerald-600 shrink-0" />
              <span className="truncate">{vaccination.center}</span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-gray-100 text-xs">
            <span className="text-[11px] text-gray-400 font-medium">
              {vaccination.doseNumber}
            </span>
            <Link
              to="/patient/health-education"
              className="text-[#087F68] font-bold hover:underline flex items-center gap-1"
            >
              <span>Dosage Info</span>
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>

        {/* CARD B: NEXT DOCTOR'S APPOINTMENT */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-2xs hover:border-[#087F68]/40 transition space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700">
                <Stethoscope size={20} />
              </div>
              <div>
                <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">
                  Doctor Appointment
                </span>
                <h4 className="text-sm font-bold text-[#172D2A]">
                  Confirmed OPD Visit
                </h4>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-[11px] font-black">
              Dec 05
            </span>
          </div>

          <div className="space-y-2 pt-1 border-t border-gray-100 text-xs">
            <div className="font-bold text-gray-800 text-sm">
              {appointment.doctorName}
            </div>
            <div className="text-gray-500 truncate">
              {appointment.specialty}
            </div>
            <div className="text-gray-500 flex items-center gap-1.5">
              <Calendar size={13} className="text-gray-400 shrink-0" />
              <span>{appointment.date}</span>
            </div>
            <div className="text-gray-500 flex items-center gap-1.5">
              <Clock size={13} className="text-gray-400 shrink-0" />
              <span>{appointment.time}</span>
            </div>
            <div className="text-gray-500 flex items-center gap-1.5">
              <MapPin size={13} className="text-blue-600 shrink-0" />
              <span className="truncate">{appointment.hospital} ({appointment.room})</span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-gray-100 text-xs">
            <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 font-bold text-[11px] border border-amber-200">
              {appointment.token}
            </span>
            <span className="text-emerald-600 font-bold flex items-center gap-1 text-[11px]">
              <CheckCircle2 size={13} />
              Confirmed
            </span>
          </div>
        </div>

        {/* CARD C: NEXT MEDICATION TAKING TIME */}
        <div className="bg-white border border-[#E7EFEB] rounded-2xl p-5 shadow-2xs hover:border-[#087F68]/40 transition space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600">
                <Pill size={20} />
              </div>
              <div>
                <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider">
                  Next Medication
                </span>
                <h4 className="text-sm font-bold text-[#172D2A]">
                  Prescription Timer
                </h4>
              </div>
            </div>
            {nextMedication && (
              <span className={`px-2.5 py-1 rounded-full text-[11px] font-black ${
                nextMedication.takenToday
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-rose-100 text-rose-800 animate-pulse"
              }`}>
                {nextMedication.takenToday ? "Taken" : nextMedication.scheduledTime}
              </span>
            )}
          </div>

          {nextMedication ? (
            <div className="space-y-2 pt-1 border-t border-gray-100 text-xs">
              <div className="font-bold text-gray-800 text-sm flex items-center justify-between">
                <span>{nextMedication.name}</span>
                <span className="text-[11px] text-gray-400 font-normal">
                  {nextMedication.timing}
                </span>
              </div>
              <div className="text-gray-500">
                {nextMedication.generic} · {nextMedication.dosage}
              </div>
              <div className="text-gray-500 flex items-center gap-1.5">
                <Clock size={13} className="text-rose-500 shrink-0" />
                <span className="font-semibold text-rose-700">{nextMedication.countdown}</span>
              </div>
              <div className="text-gray-400 text-[11px] italic">
                &ldquo;{nextMedication.instruction}&rdquo;
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-gray-100 text-xs">
                <span className="text-[11px] text-gray-400">
                  {nextMedication.takenToday ? nextMedication.takenAt : "Pending dose"}
                </span>
                <button
                  onClick={() => handleToggleMed(nextMedication.id, nextMedication.name)}
                  className={`px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 ${
                    nextMedication.takenToday
                      ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                      : "bg-[#087F68] hover:bg-[#066b58] text-white shadow-xs"
                  }`}
                >
                  <Check size={13} />
                  <span>{nextMedication.takenToday ? "Taken (Undo)" : "Take Dose Now"}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 pt-4 text-center">
              <p className="text-xs text-gray-400">
                No active prescriptions uploaded. Upload a doctor&apos;s slip to automatically schedule daily medication timers.
              </p>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#087F68] text-white font-bold text-xs cursor-pointer hover:bg-[#066b58] transition">
                <Upload size={14} />
                <span>Upload Rx</span>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handlePrescriptionUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}
        </div>
      </div>

      {/* 3. SECTION: PRESCRIPTIONS & MEDICATION SCHEDULE (DYNAMIC TIMELINE) */}
      <section className="bg-white border border-[#E7EFEB] rounded-3xl p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-1.5">
              <Pill size={13} />
              <span>Prescription Alarms & Dose Intervals</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#172D2A]">
              Daily Medication Taking Times
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-xl">
              Automatic dose schedules parsed from your uploaded prescriptions. Mark medicines as taken to keep an accurate digital therapy log.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 bg-[#087F68] hover:bg-[#066b58] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition shadow-xs">
              <Upload size={16} />
              <span>Add New Prescription</span>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handlePrescriptionUpload}
                className="hidden"
              />
            </label>

            {prescriptions.length === 0 && (
              <button
                onClick={handleResetSample}
                className="px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={14} />
                <span>Load Sample Rx</span>
              </button>
            )}
          </div>
        </div>

        {prescriptions.length === 0 ? (
          <div className="border border-dashed border-gray-200 rounded-2xl p-8 text-center space-y-3 bg-[#F9FBFA]">
            <div className="w-12 h-12 mx-auto rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
              <FileText size={24} />
            </div>
            <h3 className="font-bold text-gray-700 text-sm">
              No Prescriptions Uploaded
            </h3>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              Upload your doctor&apos;s digital prescription or clinic slip image (.pdf, .jpg, .png). Shusrusha will analyze the dosage and schedule automatic morning, afternoon, and night reminder alarms.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <label className="inline-flex items-center gap-2 bg-[#087F68] hover:bg-[#066b58] text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition">
                <Upload size={14} />
                <span>Upload Prescription File</span>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handlePrescriptionUpload}
                  className="hidden"
                />
              </label>
              <button
                onClick={handleResetSample}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-white text-xs font-bold transition cursor-pointer"
              >
                <Sparkles size={14} className="text-amber-500" />
                <span>Load Demo Prescription</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {prescriptions.map((rx) => (
              <div
                key={rx.id}
                className="border border-[#E7EFEB] rounded-2xl p-5 bg-[#FAFDFB] space-y-4"
              >
                {/* Prescription Meta Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-white border border-[#E7EFEB] text-[#087F68]">
                      <FileText size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm text-[#172D2A]">
                          {rx.fileName}
                        </h3>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          Verified Rx
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Prescribed by {rx.doctorName} · {rx.hospital} · {rx.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <button
                      onClick={() => handleRemoveRx(rx.id, rx.fileName)}
                      className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition cursor-pointer"
                      title="Remove prescription"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Medication Cards List for this Prescription */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {rx.medications.map((med) => {
                    const isTaken = med.takenToday;

                    return (
                      <div
                        key={med.id}
                        className={`rounded-xl p-4 border transition ${
                          isTaken
                            ? "bg-white border-emerald-200"
                            : "bg-white border-gray-200 shadow-2xs hover:border-[#087F68]/50"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <span className="text-[10px] font-extrabold text-[#087F68] uppercase tracking-wider">
                              {med.timing}
                            </span>
                            <h4 className="font-black text-sm text-[#172D2A]">
                              {med.name}
                            </h4>
                            <p className="text-[11px] text-gray-500">
                              {med.generic}
                            </p>
                          </div>

                          <div className="text-right">
                            <span className={`inline-block px-2 py-0.5 rounded-md font-mono font-bold text-xs ${
                              isTaken
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-rose-50 text-rose-700 border border-rose-200"
                            }`}>
                              {med.scheduledTime}
                            </span>
                          </div>
                        </div>

                        <div className="text-xs text-gray-600 space-y-1 mb-3 pt-2 border-t border-gray-100">
                          <p className="font-semibold text-gray-700">
                            {med.dosage}
                          </p>
                          <p className="text-gray-400 text-[11px]">
                            {med.instruction}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-gray-400">
                            {isTaken ? (
                              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                                <CheckCircle2 size={12} />
                                {med.takenAt || "Taken"}
                              </span>
                            ) : (
                              <span className="text-amber-700 font-semibold flex items-center gap-1">
                                <Clock size={12} />
                                Pending
                              </span>
                            )}
                          </span>

                          <button
                            onClick={() => handleToggleMed(med.id, med.name)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                              isTaken
                                ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                                : "bg-[#087F68] hover:bg-[#066b58] text-white shadow-2xs"
                            }`}
                          >
                            <Check size={12} />
                            <span>{isTaken ? "Undo" : "Mark as Taken"}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. DETAILED SCHEDULE SECTIONS: UPCOMING VACCINATION & DOCTOR VISITS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* VACCINATION SCHEDULE DETAILS */}
        <div className="bg-white border border-[#E7EFEB] rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
                <Syringe size={20} />
              </div>
              <div>
                <h3 className="font-bold text-base text-[#172D2A]">
                  Upcoming Immunization Schedule
                </h3>
                <p className="text-xs text-gray-500">
                  Official WHO & Bangladesh EPI Vaccination Record
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs">
              Next: Dec 18
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-xl bg-[#F5FAF8] border border-[#E0EFEA] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#172D2A]">
                  {vaccination.vaccineName}
                </span>
                <span className="px-2 py-0.5 rounded bg-white text-[#087F68] font-bold border border-[#CFE7DF]">
                  Confirmed
                </span>
              </div>
              <p className="text-gray-600">
                {vaccination.notes}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-2 text-gray-500">
                <div>
                  <span className="text-gray-400 block text-[10px]">SCHEDULED DATE</span>
                  <span className="font-semibold text-gray-800">{vaccination.date}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[10px]">TIME WINDOW</span>
                  <span className="font-semibold text-gray-800">{vaccination.time}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-400 block text-[10px]">VACCINATION CENTER</span>
                  <span className="font-semibold text-gray-800">{vaccination.center} ({vaccination.booth})</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-gray-400 text-[11px]">
                Target: {vaccination.targetAge} · WHO EPI Compliant
              </span>
              <Link
                to="/patient/health-education"
                className="text-[#087F68] font-bold hover:underline flex items-center gap-1"
              >
                <span>Read Full Vaccine Guide</span>
                <ExternalLink size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* DOCTOR APPOINTMENT DETAILS */}
        <div className="bg-white border border-[#E7EFEB] rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700">
                <CalendarClock size={20} />
              </div>
              <div>
                <h3 className="font-bold text-base text-[#172D2A]">
                  Confirmed Doctor Appointments
                </h3>
                <p className="text-xs text-gray-500">
                  Specialist Consultation & Follow-up Timeline
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 font-bold text-xs">
              Next: Dec 05
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-xl bg-[#F6F9FE] border border-[#DEE9FD] space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-[#172D2A]">
                    {appointment.doctorName}
                  </h4>
                  <p className="text-[11px] text-gray-500">
                    {appointment.degree}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-white text-blue-700 font-black border border-blue-200">
                  {appointment.token}
                </span>
              </div>

              <p className="text-gray-600">
                {appointment.notes}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-2 text-gray-500">
                <div>
                  <span className="text-gray-400 block text-[10px]">APPOINTMENT DATE</span>
                  <span className="font-semibold text-gray-800">{appointment.date}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[10px]">CONSULTATION TIME</span>
                  <span className="font-semibold text-gray-800">{appointment.time}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-400 block text-[10px]">HOSPITAL & CHAMBER</span>
                  <span className="font-semibold text-gray-800">{appointment.hospital} ({appointment.room})</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-emerald-700 font-bold flex items-center gap-1.5 text-[11px]">
                <CheckCircle2 size={14} />
                Appointment verified by Square Hospital OPD desk
              </span>
              <Link
                to="/patient/medical-records"
                className="text-blue-600 font-bold hover:underline flex items-center gap-1"
              >
                <span>Attached Reports</span>
                <ExternalLink size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
