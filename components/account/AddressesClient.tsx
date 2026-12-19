"use client";

import React, { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, MapPin, Edit2, Trash2, X, CheckCircle, ShieldCheck } from "lucide-react";
import {
  addAddress,
  updateAddress,
  deleteAddress,
} from "@/app/(frontend)/account/addresses/actions";

export interface AddressItem {
  id: string;
  label: string;
  firstName: string;
  lastName: string;
  company: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

const inputClass =
  "w-full px-4 py-3 bg-[#11192C] border border-white/15 rounded-xl font-sans text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-colors dark-glass-input";
const labelClass =
  "block font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5";

export function AddressesClient({ addresses }: { addresses: AddressItem[] }) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const editingAddress = editingId ? addresses.find((a) => a.id === editingId) : null;

  function openForNew() {
    setEditingId(null);
    setFormOpen(true);
    setMessage(null);
  }

  function openForEdit(id: string) {
    setEditingId(id);
    setFormOpen(true);
    setMessage(null);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
  }

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const result = editingId
        ? await updateAddress(editingId, formData)
        : await addAddress(formData);

      if (!result.success) {
        setMessage({ type: "error", text: result.error });
        return;
      }
      setMessage({ type: "success", text: editingId ? "Address updated successfully." : "Address added successfully." });
      closeForm();
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      const result = await deleteAddress(id);
      if (!result.success) {
        setMessage({ type: "error", text: result.error });
        return;
      }
      setMessage({ type: "success", text: "Address deleted." });
    });
  }

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-white font-butler">
            Addresses
          </h1>
          <p className="font-sans text-xs sm:text-sm text-slate-400 mt-1.5 max-w-lg leading-relaxed">
            Manage your verified shipping and billing destinations for laboratory deliveries.
          </p>
        </div>
        <button
          onClick={openForNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-sans text-xs font-semibold tracking-wide transition-all shadow-sm active:scale-95 cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add Destination</span>
        </button>
      </div>

      {message && (
        <div
          className={`px-4 py-3 rounded-xl text-xs font-medium border flex items-center gap-2 ${
            message.type === "success"
              ? "bg-emerald-500/15 border-emerald-400/25 text-emerald-300"
              : "bg-rose-500/15 border-rose-400/25 text-rose-300"
          }`}
        >
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{message.text}</span>
        </div>
      )}

      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <form
              action={handleSubmit}
              key={editingId || "new"}
              className="bg-[#0B1221] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-[0_6px_24px_rgba(0,0,0,0.28)]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h2 className="font-sans text-base font-bold text-white">
                  {editingId ? "Edit Address Details" : "New Address Details"}
                </h2>
                <button
                  type="button"
                  onClick={closeForm}
                  className="w-8 h-8 rounded-full bg-[#11192C] hover:bg-white/10 flex items-center justify-center text-slate-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>First Name</label>
                  <input name="firstName" required defaultValue={editingAddress?.firstName} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Last Name</label>
                  <input name="lastName" required defaultValue={editingAddress?.lastName} className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Institution / Company (optional)</label>
                  <input name="company" defaultValue={editingAddress?.company} className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Street Address</label>
                  <input name="line1" required defaultValue={editingAddress?.line1} className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Apartment, Suite, Unit, Lab # (optional)</label>
                  <input name="line2" defaultValue={editingAddress?.line2} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>City</label>
                  <input name="city" required defaultValue={editingAddress?.city} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>State / Province</label>
                  <input name="state" required defaultValue={editingAddress?.state} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Postal Code</label>
                  <input name="postalCode" required defaultValue={editingAddress?.postalCode} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Country</label>
                  <input name="country" required defaultValue={editingAddress?.country || "US"} className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Contact Phone</label>
                  <input name="phone" type="tel" required defaultValue={editingAddress?.phone} className={inputClass} />
                </div>
                <input type="hidden" name="label" defaultValue={editingAddress?.label} />
                <div className="sm:col-span-2 flex items-center gap-2.5 pt-2 border-t border-white/10">
                  <input
                    type="checkbox"
                    id="isDefault"
                    name="isDefault"
                    defaultChecked={editingAddress?.isDefault}
                    className="w-4 h-4 rounded border-white/20 accent-[#2563EB]"
                  />
                  <label htmlFor="isDefault" className="font-sans text-xs font-medium text-slate-300 cursor-pointer">
                    Set as default laboratory destination
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isPending}
                  className="px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-sans text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                >
                  {isPending ? "Saving..." : "Save Address"}
                </button>
                <button
                  type="button"
                  onClick={closeForm}
                  className="px-5 py-2.5 rounded-full font-sans text-xs font-medium text-slate-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {addresses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((address) => (
            <div
              key={address.id}
              className="bg-[#0B1221] border border-white/10 rounded-2xl p-5 shadow-[0_6px_24px_rgba(0,0,0,0.28)] flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#11192C] border border-white/10 flex items-center justify-center text-[#60A5FA] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex flex-col font-sans text-xs sm:text-sm text-slate-300 leading-relaxed min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white font-bold truncate">
                      {address.firstName} {address.lastName}
                    </span>
                    {address.isDefault && (
                      <span className="text-[9px] font-bold uppercase tracking-wider bg-[#2563EB]/20 text-[#93C5FD] border border-[#2563EB]/30 px-2 py-0.5 rounded-full">
                        Default
                      </span>
                    )}
                  </div>
                  {address.company && <span className="text-slate-200 font-medium">{address.company}</span>}
                  <span>{address.line1}</span>
                  {address.line2 && <span>{address.line2}</span>}
                  <span>
                    {address.city}, {address.state} {address.postalCode}
                  </span>
                  <span>{address.country}</span>
                  <span className="text-slate-400 mt-1">{address.phone}</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  disabled={isPending}
                  onClick={() => openForEdit(address.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#11192C] hover:bg-white/10 font-sans text-[11px] font-semibold text-slate-200 hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
                <button
                  disabled={isPending}
                  onClick={() => handleDelete(address.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500/15 hover:bg-rose-500/25 font-sans text-[11px] font-semibold text-rose-300 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 bg-[#0B1221] border border-white/10 rounded-2xl p-8 shadow-sm">
          <MapPin className="w-10 h-10 text-slate-500 mb-3" strokeWidth={1.5} />
          <h2 className="font-sans text-base font-bold text-white">
            No shipping addresses registered
          </h2>
          <p className="font-sans text-xs text-slate-400 max-w-sm mt-1">
            Add a laboratory delivery destination to accelerate checkout verification.
          </p>
          <button
            onClick={openForNew}
            className="mt-5 px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-sans text-xs font-semibold transition-colors cursor-pointer"
          >
            Add First Address
          </button>
        </div>
      )}
    </div>
  );
}
