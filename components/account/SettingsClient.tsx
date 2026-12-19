"use client";

import React, { useState, useTransition } from "react";
import { Save, Lock, CheckCircle2, AlertCircle } from "lucide-react";
import { updateProfile, updatePassword } from "@/app/(frontend)/account/settings/actions";

interface SettingsUser {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  acceptsMarketing: boolean;
  orderSmsUpdates: boolean;
  authProvider: string;
}

const inputClass =
  "w-full px-4 py-3 bg-[#11192C] border border-white/15 rounded-xl font-sans text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-colors dark-glass-input";
const labelClass =
  "block font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5";

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex bg-[#11192C] border border-white/10 rounded-full p-1 shrink-0">
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer ${
          checked ? "bg-[#2563EB] text-white shadow-sm" : "text-slate-400 hover:text-white"
        }`}
      >
        On
      </button>
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer ${
          !checked ? "bg-white/15 text-white shadow-sm" : "text-slate-400 hover:text-white"
        }`}
      >
        Off
      </button>
    </div>
  );
}

export function SettingsClient({ user }: { user: SettingsUser }) {
  const [isPending, startTransition] = useTransition();
  const [acceptsMarketing, setAcceptsMarketing] = useState(user.acceptsMarketing);
  const [orderSmsUpdates, setOrderSmsUpdates] = useState(user.orderSmsUpdates);
  const [profileMessage, setProfileMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordPending, startPasswordTransition] = useTransition();
  const [passwordMessage, setPasswordMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  function handleProfileSubmit(formData: FormData) {
    if (acceptsMarketing) formData.set("acceptsMarketing", "on");
    else formData.delete("acceptsMarketing");
    if (orderSmsUpdates) formData.set("orderSmsUpdates", "on");
    else formData.delete("orderSmsUpdates");

    startTransition(async () => {
      const result = await updateProfile(formData);
      if (!result.success) {
        setProfileMessage({ type: "error", text: result.error });
        return;
      }
      setProfileMessage({ type: "success", text: "Profile updated successfully." });
    });
  }

  function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPasswordMessage(null);

    if (newPassword !== confirmPassword) {
      setPasswordMessage({ type: "error", text: "New passwords do not match." });
      return;
    }

    startPasswordTransition(async () => {
      const result = await updatePassword(currentPassword, newPassword);
      if (!result.success) {
        setPasswordMessage({ type: "error", text: result.error });
        return;
      }
      setPasswordMessage({ type: "success", text: "Password updated successfully." });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    });
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-white font-butler">
          Settings
        </h1>
        <p className="font-sans text-xs sm:text-sm text-slate-400 mt-1.5 max-w-lg leading-relaxed">
          Update your researcher profile, notification preferences, and account security credentials.
        </p>
      </div>

      {/* Personal Information */}
      <section className="bg-[#0B1221] border border-white/10 rounded-2xl p-6 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.28)] flex flex-col gap-6">
        <h2 className="text-sm font-bold text-white pb-3 border-b border-white/10 font-sans">
          Personal Information
        </h2>

        <form action={handleProfileSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>First Name</label>
              <input name="firstName" defaultValue={user.firstName} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Last Name</label>
              <input name="lastName" defaultValue={user.lastName} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Email Address</label>
              <input value={user.email} disabled className={`${inputClass} opacity-60 cursor-not-allowed`} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Phone Number</label>
              <input name="phone" type="tel" defaultValue={user.phone} className={inputClass} />
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-sans text-xs sm:text-sm font-semibold text-white">Research &amp; Product Updates</p>
                <p className="font-sans text-[11px] text-slate-400">Receive verified lot releases and scientific publication highlights.</p>
              </div>
              <Toggle checked={acceptsMarketing} onChange={setAcceptsMarketing} />
            </div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-sans text-xs sm:text-sm font-semibold text-white">Delivery SMS Alerts</p>
                <p className="font-sans text-[11px] text-slate-400">Receive cold-chain dispatch and shipment tracking text alerts.</p>
              </div>
              <Toggle checked={orderSmsUpdates} onChange={setOrderSmsUpdates} />
            </div>
          </div>

          {profileMessage && (
            <div
              className={`flex items-center gap-2 px-4 py-3 rounded-xl font-sans text-xs font-medium border ${
                profileMessage.type === "success"
                  ? "bg-emerald-500/15 border-emerald-400/25 text-emerald-300"
                  : "bg-rose-500/15 border-rose-400/25 text-rose-300"
              }`}
            >
              {profileMessage.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{profileMessage.text}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-fit inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-sans text-xs font-semibold tracking-wide transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{isPending ? "Saving..." : "Save Preferences"}</span>
          </button>
        </form>
      </section>

      {/* Security */}
      {user.authProvider !== "google" && (
        <section className="bg-[#0B1221] border border-white/10 rounded-2xl p-6 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.28)] flex flex-col gap-6">
          <h2 className="text-sm font-bold text-white pb-3 border-b border-white/10 font-sans">
            Password &amp; Security
          </h2>

          <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
            <div>
              <label className={labelClass}>Current Password</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>New Password</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            {passwordMessage && (
              <div
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-sans text-xs font-medium border ${
                  passwordMessage.type === "success"
                    ? "bg-emerald-500/15 border-emerald-400/25 text-emerald-300"
                    : "bg-rose-500/15 border-rose-400/25 text-rose-300"
                }`}
              >
                {passwordMessage.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{passwordMessage.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={passwordPending}
              className="w-fit inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-sans text-xs font-semibold tracking-wide transition-all shadow-sm active:scale-95 cursor-pointer mt-1"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{passwordPending ? "Updating..." : "Update Password"}</span>
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
