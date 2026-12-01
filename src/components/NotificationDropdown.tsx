import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  Clock,
  Pill,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

type NotificationRole = "patient" | "pharmacy" | "supplier" | "doctor" | "ambulance";

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
  type: "alert" | "info" | "success" | "ai";
};

const roleNotifications: Record<NotificationRole, NotificationItem[]> = {
  patient: [
    {
      id: "pt-1",
      title: "ICU Bed Availability Updated",
      message: "Square Hospital updated emergency ICU bed capacity (2 beds available).",
      time: "10m ago",
      unread: true,
      type: "alert",
    },
    {
      id: "pt-2",
      title: "Medication Schedule Reminder",
      message: "Afternoon dosage: Take Napa Extend (Paracetamol) after lunch.",
      time: "45m ago",
      unread: true,
      type: "info",
    },
    {
      id: "pt-3",
      title: "Lab Report Summarized by AI",
      message: "Your Complete Blood Count (CBC) report has been simplified into plain language.",
      time: "2h ago",
      unread: false,
      type: "ai",
    },
  ],
  pharmacy: [
    {
      id: "ph-1",
      title: "Low Stock Alert: Seclo 20mg",
      message: "Depot inventory down to 8 boxes. Threshold reached. Restock recommended.",
      time: "5m ago",
      unread: true,
      type: "alert",
    },
    {
      id: "ph-2",
      title: "New Customer Order #ORD-1001",
      message: "Rahim Ahmed placed an order for Napa 500mg (2 boxes).",
      time: "25m ago",
      unread: true,
      type: "info",
    },
    {
      id: "ph-3",
      title: "Restock Shipment Dispatched",
      message: "HealthCare Distributors has dispatched your Seclo 20mg restock (Van #04).",
      time: "1h ago",
      unread: true,
      type: "success",
    },
  ],
  supplier: [
    {
      id: "sp-1",
      title: "New Restock Request: MediCare",
      message: "MediCare Pharmacy submitted PO #ORD-2026-901 for 200 boxes Napa 500mg.",
      time: "15m ago",
      unread: true,
      type: "info",
    },
    {
      id: "sp-2",
      title: "Gemini Demand Surge Forecast",
      message: "Dengue risk: Normal Saline IV demand predicted to spike +145% in Dhaka North.",
      time: "30m ago",
      unread: true,
      type: "ai",
    },
    {
      id: "sp-3",
      title: "Batch Expiry Warning (< 60 Days)",
      message: "Lot INC-2024-MN1 (Monas 10mg) has entered clearance window (48 days left).",
      time: "3h ago",
      unread: false,
      type: "alert",
    },
  ],
  doctor: [
    {
      id: "doc-1",
      title: "Emergency Triage Alert (Red)",
      message: "New patient in ER: Acute retrosternal chest pain (ECG pending review).",
      time: "3m ago",
      unread: true,
      type: "alert",
    },
    {
      id: "doc-2",
      title: "Lab Result Ready: Troponin I",
      message: "Troponin I quantitative report ready for Mahin (Patient ID #PT-8841).",
      time: "18m ago",
      unread: true,
      type: "info",
    },
    {
      id: "doc-3",
      title: "Cold-Chain Quality Verified",
      message: "Incepta Insulin depot confirmed 3.4°C transport log for today's batch.",
      time: "2h ago",
      unread: false,
      type: "success",
    },
  ],
  ambulance: [
    {
      id: "amb-1",
      title: "URGENT DISPATCH ALERT",
      message: "Priority Code Red: Dhanmondi 27 -> DMCH. High oxygen support requested.",
      time: "Just now",
      unread: true,
      type: "alert",
    },
    {
      id: "amb-2",
      title: "Patient 5-Star Feedback",
      message: "Farhana rated 5/5: 'Driver reached in 8 minutes with working oxygen flowmeter.'",
      time: "40m ago",
      unread: true,
      type: "success",
    },
    {
      id: "amb-3",
      title: "Oxygen Cylinder Check Reminder",
      message: "Main cylinder pressure at 1200 PSI. Scheduled top-up due at depot.",
      time: "3h ago",
      unread: false,
      type: "info",
    },
  ],
};

export default function NotificationDropdown({
  role = "patient",
}: {
  role?: NotificationRole;
}) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    () => roleNotifications[role]
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Sync when role changes
  useEffect(() => {
    setNotifications(roleNotifications[role]);
  }, [role]);

  // Click outside to close
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function markAllAsRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  function markAsRead(id: string) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  }

  function getIcon(type: NotificationItem["type"]) {
    switch (type) {
      case "alert":
        return <AlertTriangle size={15} className="text-red-500" />;
      case "ai":
        return <Sparkles size={15} className="text-[#087F68]" />;
      case "success":
        return <Truck size={15} className="text-green-600" />;
      default:
        return <Pill size={15} className="text-blue-500" />;
    }
  }

  return (
    <div className="relative" ref={containerRef}>
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={`Notifications (${unreadCount} unread)`}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="relative p-2 rounded-xl text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-[#087F68]/20"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white shadow-sm ring-2 ring-white animate-in zoom-in">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Popover */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Notifications Panel"
          className="absolute right-0 mt-2.5 w-80 sm:w-96 rounded-2xl bg-white border border-[#E7EFEB] shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 bg-gray-50/70 border-b border-[#EEF2F0]">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-[#172D2A]">
                {t("Notifications")}
              </h3>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-green-50 text-[#087F68] font-bold text-[10px] border border-green-200">
                  {unreadCount} {t("new")}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-[11px] font-semibold text-[#087F68] hover:text-[#066352] flex items-center gap-1 transition"
                  title={t("Mark all read")}
                >
                  <CheckCheck size={14} />
                  <span>{t("Mark read")}</span>
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-0.5 rounded-md"
                aria-label={t("Close")}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-80 overflow-y-auto divide-y divide-[#EEF2F0]">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                <Bell size={28} className="mx-auto mb-2 text-gray-300" />
                <p className="text-xs font-semibold">{t("No notifications")}</p>
                <p className="text-[11px] mt-0.5">{t("You're all caught up!")}</p>
              </div>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  onClick={() => markAsRead(item.id)}
                  className={`p-3.5 flex items-start gap-3 cursor-pointer transition ${
                    item.unread
                      ? "bg-emerald-50/40 hover:bg-emerald-50/80"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <div className="p-2 rounded-xl bg-white border border-gray-100 shadow-2xs shrink-0 mt-0.5">
                    {getIcon(item.type)}
                  </div>

                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4
                        className={`text-xs truncate ${
                          item.unread
                            ? "font-bold text-[#172D2A]"
                            : "font-semibold text-gray-700"
                        }`}
                      >
                        {t(item.title)}
                      </h4>
                      <span className="text-[10px] text-gray-400 shrink-0 flex items-center gap-0.5">
                        <Clock size={10} />
                        {t(item.time)}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed">
                      {t(item.message)}
                    </p>
                  </div>

                  {item.unread && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#087F68] shrink-0 mt-2" />
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-2.5 bg-gray-50/50 border-t border-[#EEF2F0] text-center">
            <span className="text-[11px] text-gray-400">
              {t("Shusrusha Alert Network • Real-time Broadcast")}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
