import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import {
  AVATAR_THEMES,
  resetUserProfile,
  saveUserProfile,
  type AvatarTheme,
  type PortalRole,
  type UserProfileData,
} from "../utils/userProfile";

interface ProfileEditModalProps {
  open: boolean;
  onClose: () => void;
  profile: UserProfileData;
  onSaved: (updated: UserProfileData) => void;
}

const ROLE_META: Record<
  PortalRole,
  { badge: string; licenseLabel: string; zoneLabel: string }
> = {
  patient: {
    badge: "Patient Account",
    licenseLabel: "NID / Patient ID",
    zoneLabel: "Primary Care Sector",
  },
  doctor: {
    badge: "Licensed Physician",
    licenseLabel: "BMDC Registration #",
    zoneLabel: "Consultation Wing / Room",
  },
  pharmacy: {
    badge: "Verified Pharmacy",
    licenseLabel: "DGDA Dispensary License",
    zoneLabel: "Delivery Coverage Zone",
  },
  supplier: {
    badge: "Wholesale Distributor",
    licenseLabel: "DGDA Wholesale License",
    zoneLabel: "Central Depot Hub",
  },
  ambulance: {
    badge: "Emergency Unit",
    licenseLabel: "Vehicle Registration #",
    zoneLabel: "Active Dispatch Corridor",
  },
};

const BLOOD_GROUPS = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];

export default function ProfileEditModal({
  open,
  onClose,
  profile,
  onSaved,
}: ProfileEditModalProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const baseId = useId();
  const titleId = `${baseId}-title`;

  const [draft, setDraft] = useState<UserProfileData>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  // Sync draft when modal opens or active role changes
  useEffect(() => {
    if (open) {
      setDraft(profile);
      setSavedNotice(false);
    }
  }, [open, profile]);

  // Open / close native modal dialog and handle light-dismiss fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without native <dialog closedby="any">
    let removeFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      removeFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      removeFallback?.();
    };
  }, [onClose]);

  const activeTheme = AVATAR_THEMES[draft.avatarTheme] ?? AVATAR_THEMES.emerald;
  const meta = ROLE_META[draft.role];

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraft((prev) => ({ ...prev, avatarImage: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleNameChange = (value: string) => {
    const autoInitials = value
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

    setDraft((prev) => ({
      ...prev,
      accountName: value,
      avatarInitials: prev.avatarInitials.length <= 2 ? autoInitials || prev.avatarInitials : prev.avatarInitials,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedInitials =
      draft.avatarInitials.trim().slice(0, 2).toUpperCase() ||
      draft.accountName
        .trim()
        .split(/\s+/)
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() ||
      "U";

    const updated: UserProfileData = {
      ...draft,
      accountName: draft.accountName.trim(),
      accountType: draft.accountType.trim() || profile.accountType,
      avatarInitials: cleanedInitials,
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      address: draft.address.trim(),
      bio: draft.bio.trim(),
    };

    saveUserProfile(updated);
    onSaved(updated);
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      dialogRef.current?.close();
    }, 650);
  };

  const handleResetDefaults = () => {
    const defaults = resetUserProfile(draft.role);
    setDraft(defaults);
    onSaved(defaults);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[min(94vw,680px)] rounded-3xl border border-[#D7EAE3] bg-white p-0 text-gray-800 shadow-2xl"
    >
      <div className="flex flex-col max-h-[88vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#E7EFEB] bg-[#F5FAF8]/70 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DFF5EE] text-[#087F68] text-[11px] font-bold shrink-0">
              <Sparkles size={12} aria-hidden="true" />
              {t(meta.badge)}
            </span>
            <h1 id={titleId} className="text-base sm:text-lg font-extrabold text-[#172D2A] truncate">
              {t("Edit Profile Details")}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={t("Close profile editor")}
            className="w-9 h-9 rounded-xl border border-[#E7EFEB] bg-white hover:bg-gray-50 text-gray-500 hover:text-gray-800 flex items-center justify-center transition cursor-pointer shrink-0"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="p-5 space-y-5 overflow-y-auto flex-1">
            {/* 1. Modern Avatar Studio & Theme Picker */}
            <div className="rounded-2xl border border-[#E7EFEB] bg-[#F9FCFB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                {draft.avatarImage ? (
                  <img
                    src={draft.avatarImage}
                    alt={draft.accountName || t("Profile avatar")}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-sm shrink-0"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className={`w-16 h-16 rounded-2xl ${activeTheme.bgClass} ${activeTheme.textClass} flex items-center justify-center font-extrabold text-xl border-2 border-white shadow-sm shrink-0`}
                  >
                    {draft.avatarInitials || "U"}
                  </div>
                )}

                <div className="min-w-0 space-y-1.5">
                  <div>
                    <p className="font-bold text-sm text-[#172D2A] truncate">
                      {draft.accountName || t("Unnamed Profile")}
                    </p>
                    <p className="text-xs text-gray-500 truncate">{draft.accountType}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                      id={`${baseId}-avatar-upload`}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#D7EAE3] hover:border-[#087F68] text-xs font-semibold text-[#087F68] transition cursor-pointer"
                    >
                      <Camera size={13} aria-hidden="true" />
                      <span>{t("Upload Photo")}</span>
                    </button>

                    {draft.avatarImage && (
                      <button
                        type="button"
                        onClick={() => setDraft((prev) => ({ ...prev, avatarImage: undefined }))}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-semibold transition cursor-pointer"
                      >
                        <Trash2 size={12} aria-hidden="true" />
                        <span>{t("Remove")}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Avatar Color Theme Radios + Initials */}
              <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
                <fieldset>
                  <legend className="text-[11px] font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                    {t("Avatar Accent")}
                  </legend>
                  <div className="flex items-center gap-2">
                    {(Object.keys(AVATAR_THEMES) as AvatarTheme[]).map((key) => {
                      const theme = AVATAR_THEMES[key];
                      const selected = draft.avatarTheme === key;
                      return (
                        <label
                          key={key}
                          className="cursor-pointer relative flex items-center justify-center"
                          title={t(theme.label)}
                        >
                          <input
                            type="radio"
                            name="avatarTheme"
                            value={key}
                            checked={selected}
                            onChange={() => setDraft((prev) => ({ ...prev, avatarTheme: key }))}
                            className="sr-only"
                            aria-label={t(theme.label)}
                          />
                          <span
                            className={`w-6 h-6 rounded-full block transition ${
                              selected ? "ring-2 ring-offset-2 ring-[#172D2A] scale-110" : "opacity-80 hover:opacity-100"
                            }`}
                            style={{ backgroundColor: theme.hex }}
                          />
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="flex items-center gap-2">
                  <label htmlFor={`${baseId}-initials`} className="text-[11px] font-semibold text-gray-500">
                    {t("Initials")}
                  </label>
                  <input
                    id={`${baseId}-initials`}
                    name="avatarInitials"
                    type="text"
                    maxLength={2}
                    value={draft.avatarInitials}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, avatarInitials: e.target.value.toUpperCase() }))
                    }
                    className="w-12 text-center px-2 py-1 rounded-lg border border-gray-200 bg-white text-xs font-bold text-[#172D2A] uppercase outline-none focus:border-[#087F68]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Identity & Contact Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={`${baseId}-name`} className="block text-xs font-bold text-gray-700 mb-1">
                  {t("Display Name")} <span aria-hidden="true" className="text-rose-500">*</span>
                </label>
                <input
                  id={`${baseId}-name`}
                  name="accountName"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  value={draft.accountName}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="profile-input w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 outline-none focus:border-[#087F68]"
                />
                <p className="profile-error-msg items-center gap-1 text-xs text-rose-600 mt-1">
                  <AlertCircle size={12} aria-hidden="true" />
                  <span>{t("Please enter a valid display name.")}</span>
                </p>
              </div>

              <div>
                <label htmlFor={`${baseId}-roleTitle`} className="block text-xs font-bold text-gray-700 mb-1">
                  {t("Title / Designation")}
                </label>
                <input
                  id={`${baseId}-roleTitle`}
                  name="accountType"
                  type="text"
                  enterKeyHint="next"
                  value={draft.accountType}
                  onChange={(e) => setDraft((prev) => ({ ...prev, accountType: e.target.value }))}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 outline-none focus:border-[#087F68]"
                />
              </div>

              <div>
                <label htmlFor={`${baseId}-email`} className="block text-xs font-bold text-gray-700 mb-0.5">
                  {t("Email Address")} <span aria-hidden="true" className="text-rose-500">*</span>
                </label>
                <span id={`${baseId}-email-hint`} className="block text-[11px] text-gray-400 mb-1">
                  {t("Format: name@example.com")}
                </span>
                <input
                  id={`${baseId}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  aria-describedby={`${baseId}-email-hint`}
                  value={draft.email}
                  onChange={(e) => setDraft((prev) => ({ ...prev, email: e.target.value }))}
                  className="profile-input w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 outline-none focus:border-[#087F68]"
                />
                <p className="profile-error-msg items-center gap-1 text-xs text-rose-600 mt-1">
                  <AlertCircle size={12} aria-hidden="true" />
                  <span>{t("Enter an email address in the format name@example.com.")}</span>
                </p>
              </div>

              <div>
                <label htmlFor={`${baseId}-phone`} className="block text-xs font-bold text-gray-700 mb-0.5">
                  {t("Phone Number")} <span aria-hidden="true" className="text-rose-500">*</span>
                </label>
                <span id={`${baseId}-phone-hint`} className="block text-[11px] text-gray-400 mb-1">
                  {t("Format: +880 1XXX-XXXXXX")}
                </span>
                <input
                  id={`${baseId}-phone`}
                  name="phone"
                  type="tel"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  enterKeyHint="next"
                  aria-describedby={`${baseId}-phone-hint`}
                  value={draft.phone}
                  onChange={(e) => setDraft((prev) => ({ ...prev, phone: e.target.value }))}
                  className="profile-input w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 outline-none focus:border-[#087F68]"
                />
                <p className="profile-error-msg items-center gap-1 text-xs text-rose-600 mt-1">
                  <AlertCircle size={12} aria-hidden="true" />
                  <span>{t("Please enter a valid contact phone number.")}</span>
                </p>
              </div>
            </div>

            {/* 3. Address & Bio */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={`${baseId}-address`} className="block text-xs font-bold text-gray-700 mb-1">
                  {t("Address / Station")}
                </label>
                <textarea
                  id={`${baseId}-address`}
                  name="address"
                  rows={2}
                  autoComplete="street-address"
                  value={draft.address}
                  onChange={(e) => setDraft((prev) => ({ ...prev, address: e.target.value }))}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm text-gray-800 outline-none focus:border-[#087F68]"
                />
              </div>

              <div>
                <label htmlFor={`${baseId}-bio`} className="block text-xs font-bold text-gray-700 mb-1">
                  {t("Short Bio / Operations Note")}
                </label>
                <textarea
                  id={`${baseId}-bio`}
                  name="bio"
                  rows={2}
                  value={draft.bio}
                  onChange={(e) => setDraft((prev) => ({ ...prev, bio: e.target.value }))}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm text-gray-800 outline-none focus:border-[#087F68]"
                />
              </div>
            </div>

            {/* 4. Role-Specific Details Fieldset */}
            <fieldset className="rounded-2xl border border-[#E7EFEB] p-4 space-y-3">
              <legend className="px-2 text-xs font-extrabold text-[#087F68] uppercase tracking-wider">
                {t(`${meta.badge} Details`)}
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {draft.role === "patient" ? (
                  <>
                    <div>
                      <label htmlFor={`${baseId}-blood`} className="block text-xs font-bold text-gray-700 mb-1">
                        {t("Blood Group")}
                      </label>
                      <select
                        id={`${baseId}-blood`}
                        name="bloodGroup"
                        value={draft.bloodGroup || "O+"}
                        onChange={(e) => setDraft((prev) => ({ ...prev, bloodGroup: e.target.value }))}
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-[#087F68]"
                      >
                        {BLOOD_GROUPS.map((bg) => (
                          <option key={bg} value={bg}>
                            {bg}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`${baseId}-emergency`} className="block text-xs font-bold text-gray-700 mb-1">
                        {t("Emergency Contact")}
                      </label>
                      <input
                        id={`${baseId}-emergency`}
                        name="emergencyContact"
                        type="tel"
                        inputMode="tel"
                        value={draft.emergencyContact || ""}
                        onChange={(e) => setDraft((prev) => ({ ...prev, emergencyContact: e.target.value }))}
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-[#087F68]"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label htmlFor={`${baseId}-license`} className="block text-xs font-bold text-gray-700 mb-1">
                        {t(meta.licenseLabel)}
                      </label>
                      <input
                        id={`${baseId}-license`}
                        name="licenseOrReg"
                        type="text"
                        autoCorrect="off"
                        spellCheck={false}
                        value={draft.licenseOrReg || ""}
                        onChange={(e) => setDraft((prev) => ({ ...prev, licenseOrReg: e.target.value }))}
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-[#087F68]"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${baseId}-zone`} className="block text-xs font-bold text-gray-700 mb-1">
                        {t(meta.zoneLabel)}
                      </label>
                      <input
                        id={`${baseId}-zone`}
                        name="primaryZoneOrRoom"
                        type="text"
                        value={draft.primaryZoneOrRoom || ""}
                        onChange={(e) => setDraft((prev) => ({ ...prev, primaryZoneOrRoom: e.target.value }))}
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-[#087F68]"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Quick Modern Preferences Toggles */}
              <div className="flex flex-wrap items-center gap-5 pt-2 border-t border-gray-100">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    name="smsAlerts"
                    checked={draft.smsAlerts}
                    onChange={(e) => setDraft((prev) => ({ ...prev, smsAlerts: e.target.checked }))}
                    className="w-4 h-4 rounded accent-[#087F68]"
                  />
                  <span>{t("Instant SMS & Portal Alerts")}</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    name="verifiedStatusVisible"
                    checked={draft.verifiedStatusVisible}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, verifiedStatusVisible: e.target.checked }))
                    }
                    className="w-4 h-4 rounded accent-[#087F68]"
                  />
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck size={13} className="text-[#087F68]" aria-hidden="true" />
                    {t("Show Verified Status Badge")}
                  </span>
                </label>
              </div>
            </fieldset>
          </div>

          {/* Modal Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-[#E7EFEB] bg-gray-50/70 shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetDefaults}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-600 transition cursor-pointer"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>{t("Reset Default")}</span>
              </button>

              {savedNotice && (
                <span
                  role="status"
                  aria-live="polite"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#087F68]"
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>{t("Profile Saved!")}</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="px-4 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 transition cursor-pointer"
              >
                {t("Cancel")}
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#087F68] hover:bg-[#066553] text-white text-xs font-bold shadow-xs transition cursor-pointer"
              >
                <Save size={14} aria-hidden="true" />
                <span>{t("Save Changes")}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </dialog>
  );
}
