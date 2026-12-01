import { useState } from "react";
import { GitBranch, GitCommit, Clock, Check, Copy, ExternalLink, X, Info } from "lucide-react";
import { BUILD_INFO } from "../utils/version";
import { useLanguage } from "../context/LanguageContext";

export default function DeployVersionBadge() {
  const { t, isBn } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(BUILD_INFO, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isProd = BUILD_INFO.environment === "production";

  return (
    <>
      {/* Subtle Sidebar Version Trigger */}
      <div className="pt-2 px-1 flex items-center justify-between text-[11px] text-gray-400">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1.5 hover:text-[#087F68] transition font-mono group text-left cursor-pointer"
          title={t("Click to inspect deployed build information", "বিল্ড তথ্য দেখতে ক্লিক করুন")}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:scale-125 transition-transform"></span>
          <span>v{BUILD_INFO.version}</span>
          <span className="text-gray-300">({BUILD_INFO.commit})</span>
        </button>

        <span
          className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
            isProd ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
          }`}
        >
          {BUILD_INFO.environment}
        </span>
      </div>

      {/* Deployment Inspection Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#E5F5EF] text-[#087F68] flex items-center justify-center font-bold text-xs">
                  <Info size={16} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">
                    {t("Deployment Information", "ডিপ্লয়মেন্ট তথ্য")}
                  </h3>
                  <p className="text-[11px] text-gray-500">
                    {t("Active build version and environment telemetry", "সক্রিয় বিল্ড সংস্করণ ও পরিবেশ তথ্য")}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 mt-4 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                <span className="text-gray-500">{t("Release Version:", "রিলিজ সংস্করণ:")}</span>
                <span className="font-mono font-bold text-[#087F68] text-sm">
                  v{BUILD_INFO.version}
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <GitCommit size={14} className="text-gray-400" />
                  Git Commit SHA:
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono font-semibold text-gray-800">
                    {BUILD_INFO.commit}
                  </span>
                  {BUILD_INFO.commit !== "local" && (
                    <a
                      href={`https://github.com/Md-Mahin/Shusrusha/commit/${BUILD_INFO.commit}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#087F68] hover:text-[#066553]"
                      title={t("View on GitHub", "GitHub-এ দেখুন")}
                    >
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <GitBranch size={14} className="text-gray-400" />
                  {t("Branch:", "ব্রাঞ্চ:")}
                </span>
                <span className="font-mono font-medium text-gray-800">
                  {BUILD_INFO.branch}
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <Clock size={14} className="text-gray-400" />
                  {t("Built At:", "তৈরির সময়:")}
                </span>
                <span className="font-medium text-gray-800 text-right">
                  {BUILD_INFO.deployedAtFormatted}
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                <span className="text-gray-500">{t("Deployment Target:", "ডিপ্লয়মেন্ট টার্গেট:")}</span>
                <span className="font-semibold text-gray-800 capitalize">
                  {BUILD_INFO.environment} (Vercel)
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#F5FAF8] border border-[#D5EADB] text-[11px] text-gray-600 space-y-1">
                <p className="font-semibold text-[#087F68]">{t("DevTools Inspection Tip:", "DevTools পরিদর্শন পরামর্শ:")}</p>
                <p>
                  {isBn ? (
                    <>মূল তথ্য দেখতে <kbd className="px-1.5 py-0.5 bg-white border border-gray-200 rounded font-mono text-[10px]">F12</kbd> &rarr; Console-এ গিয়ে <code className="text-[#087F68] font-bold">window.__SHUSRUSHA_BUILD__</code> লিখুন।</>
                  ) : (
                    <>Press <kbd className="px-1.5 py-0.5 bg-white border border-gray-200 rounded font-mono text-[10px]">F12</kbd> &rarr; Console, then type <code className="text-[#087F68] font-bold">window.__SHUSRUSHA_BUILD__</code> to inspect the raw deployment payload.</>
                  )}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex-1 py-2.5 px-4 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                <span>{copied ? t("Copied Build Info!", "কপি হয়েছে!") : t("Copy Payload", "তথ্য কপি করুন")}</span>
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#087F68] hover:bg-[#066553] text-white text-xs font-semibold transition cursor-pointer"
              >
                {t("Close", "বন্ধ করুন")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
