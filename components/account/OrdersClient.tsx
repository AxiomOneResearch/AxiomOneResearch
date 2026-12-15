"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Package, ChevronRight, Filter, ArrowRight } from "lucide-react";

export interface OrderListItem {
  id: string;
  date: string;
  status: string;
  total: number;
  itemCount: number;
}

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-white/10 text-slate-300 border border-white/15",
  paid: "bg-amber-500/15 text-amber-300 border border-amber-400/25",
  fulfilled: "bg-sky-500/15 text-sky-300 border border-sky-400/25",
  shipped: "bg-sky-500/15 text-sky-300 border border-sky-400/25",
  completed: "bg-emerald-500/15 text-emerald-300 border border-emerald-400/25",
  refunded: "bg-rose-500/15 text-rose-300 border border-rose-400/25",
  cancelled: "bg-rose-500/15 text-rose-300 border border-rose-400/25",
};

export function OrdersClient({ orders }: { orders: OrderListItem[] }) {
  const [filter, setFilter] = useState("all");

  const filteredOrders = useMemo(() => {
    if (filter === "all") return orders;
    return orders.filter((o) => o.status === filter);
  }, [orders, filter]);

  const statuses = useMemo(() => {
    const set = new Set(orders.map((o) => o.status));
    return Array.from(set);
  }, [orders]);

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-white font-butler">
            Orders
          </h1>
          <p className="font-sans text-xs sm:text-sm text-slate-400 mt-1.5 max-w-lg leading-relaxed">
            Track and review your laboratory peptide synthesis batches and fulfillment history.
          </p>
        </div>

        {statuses.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              onClick={() => setFilter("all")}
              className={`px-3.5 py-1.5 rounded-full font-sans text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                filter === "all"
                  ? "bg-[#2563EB] text-white shadow-sm"
                  : "bg-[#0B1221] text-slate-300 hover:text-white border border-white/10"
              }`}
            >
              All ({orders.length})
            </button>
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3.5 py-1.5 rounded-full font-sans text-xs font-semibold capitalize transition-all whitespace-nowrap cursor-pointer ${
                  filter === status
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "bg-[#0B1221] text-slate-300 hover:text-white border border-white/10"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        )}
      </div>

      {filteredOrders.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filteredOrders.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.id}`}
              className="group bg-[#0B1221] border border-white/10 hover:border-[#2563EB]/60 rounded-2xl p-4 sm:p-5 shadow-[0_6px_24px_rgba(0,0,0,0.28)] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#11192C] border border-white/10 flex items-center justify-center text-[#60A5FA] shrink-0 group-hover:scale-105 transition-transform">
                  <Package size={20} />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base font-bold text-white group-hover:text-[#60A5FA] transition-colors font-sans">
                      Order #{order.id}
                    </span>
                    <span
                      className={`font-sans text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        STATUS_STYLES[order.status] || "bg-white/10 text-slate-300 border border-white/15"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <span className="font-sans text-xs text-slate-400 mt-0.5">
                    {order.date} &bull; {order.itemCount} item{order.itemCount === 1 ? "" : "s"}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
                <span className="text-base font-extrabold text-white font-sans tabular-nums">
                  ${order.total.toFixed(2)}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#11192C] group-hover:bg-[#2563EB] text-slate-200 group-hover:text-white font-sans text-xs font-semibold transition-colors">
                  <span>Details</span>
                  <ChevronRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center bg-[#0B1221] rounded-2xl border border-white/10 p-8">
          <Package size={36} className="text-slate-500 mb-3" />
          <h2 className="font-sans text-base font-bold text-white">No orders found</h2>
          <p className="font-sans text-xs text-slate-400 mt-1 max-w-sm">
            {filter === "all"
              ? "You haven't placed any research peptide orders yet."
              : `No orders matching status "${filter}".`}
          </p>
          <Link
            href="/shop"
            className="mt-5 px-6 py-2.5 rounded-full bg-[#2563EB] text-white font-sans text-xs font-semibold hover:bg-[#1D4ED8] transition-colors shadow-sm"
          >
            Browse Peptide Catalog
          </Link>
        </div>
      )}
    </div>
  );
}
