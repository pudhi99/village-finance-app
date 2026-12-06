'use client';

import React, { useState } from 'react';
import { Banknote, Users, TrendingUp, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { formatINR } from '@/lib/utils';

export default function DisbursementBreakdownCard({
  schemeBreakdown = [],
  financialMetrics = null,
  closedDisbursementStats = null,
  villages = null,
  defaultExpanded = true,
  compactHeader = false,
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [showClosedDetails, setShowClosedDetails] = useState(false);

  if (!schemeBreakdown || schemeBreakdown.length === 0) return null;

  const totalCustomers =
    financialMetrics?.activeBorrowersCount ??
    schemeBreakdown.reduce((acc, s) => acc + s.count, 0);
  const totalDisbursed =
    financialMetrics?.totalDisbursedPrincipal ??
    schemeBreakdown.reduce((acc, s) => acc + s.totalDisbursed, 0);
  const totalFaceValue =
    financialMetrics?.totalPortfolio ??
    schemeBreakdown.reduce((acc, s) => acc + s.totalFaceValue, 0);
  const totalProfit =
    financialMetrics?.expectedGrossProfit ??
    schemeBreakdown.reduce((acc, s) => acc + s.totalProfit, 0);

  const roiPct =
    totalDisbursed > 0 ? ((totalProfit / totalDisbursed) * 100).toFixed(1) : '0.0';
  const bookMarginPct =
    totalFaceValue > 0 ? ((totalProfit / totalFaceValue) * 100).toFixed(1) : '0.0';

  const edCount =
    villages?.edurlanka?.count ??
    schemeBreakdown.reduce((acc, s) => acc + (s.edurlankaCount || 0), 0);
  const koCount =
    villages?.kothapalli?.count ??
    schemeBreakdown.reduce((acc, s) => acc + (s.kothapalliCount || 0), 0);
  const edDisbursed = villages?.edurlanka?.disbursed;
  const koDisbursed = villages?.kothapalli?.disbursed;

  return (
    <div className="bg-white dark:bg-[#0D1527] rounded-2xl border border-teal-200/90 dark:border-teal-500/30 shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.45)] overflow-hidden transition-colors">
      {/* Header Banner */}
      <div className="px-4 py-3.5 sm:px-5 sm:py-4 border-b border-slate-100 dark:border-white/[0.06] bg-gradient-to-r from-teal-50/90 via-emerald-50/50 to-white dark:from-teal-950/50 dark:via-[#0D1527] dark:to-[#0D1527] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="flex items-start space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Banknote className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 dark:text-white text-sm sm:text-base tracking-tight">
              కస్టమర్లకు ఇచ్చిన అసలు నగదు లెక్క (Actual Cash Disbursed vs Book)
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">
              బుక్‌లో వసూలు మొత్తం (ఉదా: ₹12,500) రాసినా, స్కీమ్ ప్రకారం మనం చేతికి ఇచ్చిన అసలు (₹9,900) వివరాల సమ్
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="self-start sm:self-auto px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-[#131C30] text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-500/30 hover:bg-teal-50 dark:hover:bg-teal-500/15 transition-all flex items-center space-x-1 shrink-0"
        >
          <span>{isExpanded ? 'స్కీమ్ పట్టిక దాచు' : 'స్కీమ్‌ల వారీగా చూడండి'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Top Highlight Summary Strip (Always Visible) */}
      <div className={`p-3.5 sm:p-4 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 ${compactHeader ? 'bg-slate-50/40 dark:bg-[#0A0F1D]/40' : ''}`}>
        {/* 1. Actual Cash Given (Disbursed) */}
        <div className="p-3 rounded-xl bg-teal-50/80 dark:bg-teal-500/15 border border-teal-200 dark:border-teal-500/30">
          <div className="text-[10px] sm:text-[11px] font-bold text-teal-800 dark:text-teal-300 flex items-center justify-between">
            <span>మనం ఇచ్చిన అసలు (Cash Given)</span>
            <Banknote className="w-3.5 h-3.5 opacity-80" />
          </div>
          <div className="text-base sm:text-xl font-black text-teal-900 dark:text-white mt-1 tracking-tight">
            {formatINR(totalDisbursed)}
          </div>
          <div className="text-[10px] text-teal-700 dark:text-teal-300/90 font-semibold mt-0.5">
            {edDisbursed !== undefined && koDisbursed !== undefined
              ? `ఎదు: ${formatINR(edDisbursed)} • కొ: ${formatINR(koDisbursed)}`
              : 'చేతికి పంపిణీ చేసిన నికర సొమ్ము'}
          </div>
        </div>

        {/* 2. Total Customers Count */}
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#131C30] border border-slate-200 dark:border-white/[0.08]">
          <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>ఇచ్చిన కస్టమర్లు (Total Count)</span>
            <Users className="w-3.5 h-3.5 opacity-80" />
          </div>
          <div className="text-base sm:text-xl font-black text-slate-900 dark:text-white mt-1 tracking-tight">
            {totalCustomers} మంది
          </div>
          <div className="text-[10px] text-slate-600 dark:text-slate-400 font-semibold mt-0.5">
            ఎదుర్లంక: {edCount} • కొత్తపల్లి: {koCount}
          </div>
        </div>

        {/* 3. Book Value / Collection Target */}
        <div className="p-3 rounded-xl bg-blue-50/70 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/25">
          <div className="text-[10px] sm:text-[11px] font-bold text-blue-700 dark:text-blue-300 flex items-center justify-between">
            <span>బుక్‌లో రాసిన మొత్తం (Book Value)</span>
          </div>
          <div className="text-base sm:text-xl font-black text-blue-900 dark:text-blue-200 mt-1 tracking-tight">
            {formatINR(totalFaceValue)}
          </div>
          <div className="text-[10px] text-blue-700/90 dark:text-blue-300/80 font-semibold mt-0.5">
            కస్టమర్ల నుండి వసూలు లక్ష్యం
          </div>
        </div>

        {/* 4. Gross Profit & ROI */}
        <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30">
          <div className="text-[10px] sm:text-[11px] font-bold text-amber-800 dark:text-amber-300 flex items-center justify-between">
            <span>దీనిపై వచ్చే లాభం (Gross Profit)</span>
            <TrendingUp className="w-3.5 h-3.5 opacity-80" />
          </div>
          <div className="text-base sm:text-xl font-black text-emerald-700 dark:text-emerald-400 mt-1 tracking-tight">
            +{formatINR(totalProfit)}
          </div>
          <div className="text-[10px] text-amber-800 dark:text-amber-300 font-bold mt-0.5">
            ఇచ్చిన దానిపై +{roiPct}% లాభం ({bookMarginPct}% మార్జిన్)
          </div>
        </div>
      </div>

      {/* Detailed Scheme-by-Scheme Breakdown */}
      {isExpanded && (
        <div className="border-t border-slate-100 dark:border-white/[0.06]">
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-[#0A0F1D] text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-white/[0.08] text-[10px] uppercase tracking-wider font-extrabold">
                  <th className="py-2.5 px-4">స్కీమ్ (ఇచ్చేది ➔ బుక్ విలువ)</th>
                  <th className="py-2.5 px-3 text-center">కస్టమర్లు (Count)</th>
                  <th className="py-2.5 px-3 text-center">గ్రామాల వారీగా</th>
                  <th className="py-2.5 px-4 text-right text-teal-800 dark:text-teal-300">ఇచ్చిన నగదు (Disbursed)</th>
                  <th className="py-2.5 px-4 text-right">బుక్ మొత్తం (Book Value)</th>
                  <th className="py-2.5 px-4 text-right text-emerald-700 dark:text-emerald-400">వచ్చే లాభం (Profit)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/[0.06]">
                {schemeBreakdown.map((item, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-slate-50/80 dark:hover:bg-[#131C30]/50 transition-colors"
                  >
                    <td className="py-2.5 px-4">
                      <div className="font-black text-slate-900 dark:text-white flex items-center space-x-1.5">
                        <span className="text-teal-700 dark:text-teal-300">{formatINR(item.disbursedPerUnit)}</span>
                        <span className="text-slate-400">➔</span>
                        <span>{formatINR(item.faceValue)}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">
                        ఒక్కో ఖాతాపై లాభం: +{formatINR(item.profitPerUnit)} (+{item.roiPct}%)
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-[#131C30] text-slate-800 dark:text-slate-200 font-black border border-slate-200 dark:border-white/[0.08]">
                        {item.count} మంది
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      ఎదు: <strong className="text-slate-800 dark:text-slate-200">{item.edurlankaCount}</strong> • కొ:{' '}
                      <strong className="text-slate-800 dark:text-slate-200">{item.kothapalliCount}</strong>
                    </td>
                    <td className="py-2.5 px-4 text-right font-black text-teal-800 dark:text-teal-300 whitespace-nowrap">
                      {formatINR(item.totalDisbursed)}
                      <div className="text-[9px] font-medium text-slate-400">
                        {item.count} × {formatINR(item.disbursedPerUnit)}
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-right font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {formatINR(item.totalFaceValue)}
                    </td>
                    <td className="py-2.5 px-4 text-right font-black text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                      +{formatINR(item.totalProfit)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-teal-50/90 dark:bg-teal-950/40 border-t-2 border-teal-200 dark:border-teal-500/40 font-black text-slate-900 dark:text-white">
                  <td className="py-3 px-4 text-xs sm:text-sm">మొత్తం సమ్ (Grand Total)</td>
                  <td className="py-3 px-3 text-center text-xs sm:text-sm">{totalCustomers} మంది</td>
                  <td className="py-3 px-3 text-center text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    ఎదు: {edCount} • కొ: {koCount}
                  </td>
                  <td className="py-3 px-4 text-right text-sm text-teal-800 dark:text-teal-300 whitespace-nowrap">
                    {formatINR(totalDisbursed)}
                  </td>
                  <td className="py-3 px-4 text-right text-sm whitespace-nowrap">
                    {formatINR(totalFaceValue)}
                  </td>
                  <td className="py-3 px-4 text-right text-sm text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                    +{formatINR(totalProfit)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Mobile Compact Breakdown Cards */}
          <div className="md:hidden divide-y divide-slate-100 dark:divide-white/[0.06]">
            {schemeBreakdown.map((item, idx) => (
              <div key={idx} className="p-3 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-black text-slate-900 dark:text-white">
                    <span className="text-teal-700 dark:text-teal-300">{formatINR(item.disbursedPerUnit)}</span>
                    <span className="text-slate-400 mx-1">➔</span>
                    <span>{formatINR(item.faceValue)}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-[#131C30] text-slate-800 dark:text-slate-200 font-black text-[11px] border border-slate-200 dark:border-white/[0.08]">
                    {item.count} మంది (ఎ:{item.edurlankaCount} • కొ:{item.kothapalliCount})
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 pt-1 text-[11px]">
                  <div className="bg-teal-50/70 dark:bg-teal-500/10 p-1.5 rounded-lg border border-teal-200/70 dark:border-teal-500/20">
                    <span className="text-[9px] text-teal-700 dark:text-teal-300 block font-bold">ఇచ్చిన అసలు</span>
                    <span className="font-black text-teal-900 dark:text-white">{formatINR(item.totalDisbursed)}</span>
                  </div>
                  <div className="bg-slate-50 dark:bg-[#131C30] p-1.5 rounded-lg border border-slate-200/70 dark:border-white/[0.06]">
                    <span className="text-[9px] text-slate-500 dark:text-slate-400 block font-bold">బుక్ విలువ</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{formatINR(item.totalFaceValue)}</span>
                  </div>
                  <div className="bg-emerald-50/70 dark:bg-emerald-500/10 p-1.5 rounded-lg border border-emerald-200/70 dark:border-emerald-500/20">
                    <span className="text-[9px] text-emerald-700 dark:text-emerald-300 block font-bold">లాభం (+{item.roiPct}%)</span>
                    <span className="font-black text-emerald-700 dark:text-emerald-400">+{formatINR(item.totalProfit)}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Mobile Grand Total Row */}
            <div className="p-3 bg-teal-50/90 dark:bg-teal-950/40 border-t-2 border-teal-200 dark:border-teal-500/40">
              <div className="flex items-center justify-between text-xs font-black text-slate-900 dark:text-white mb-1.5">
                <span>మొత్తం సమ్ (Grand Total)</span>
                <span>{totalCustomers} మంది</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                <div>
                  <span className="text-[9px] text-teal-700 dark:text-teal-300 block font-bold">ఇచ్చిన నగదు</span>
                  <span className="font-black text-teal-900 dark:text-white">{formatINR(totalDisbursed)}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 dark:text-slate-400 block font-bold">బుక్ విలువ</span>
                  <span className="font-black text-slate-800 dark:text-slate-200">{formatINR(totalFaceValue)}</span>
                </div>
                <div>
                  <span className="text-[9px] text-emerald-700 dark:text-emerald-300 block font-bold">మొత్తం లాభం</span>
                  <span className="font-black text-emerald-700 dark:text-emerald-400">+{formatINR(totalProfit)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Optional Closed / Struck-Out Historical Accounts Note */}
          {closedDisbursementStats && closedDisbursementStats.count > 0 && (
            <div className="px-4 py-2.5 bg-slate-50/80 dark:bg-[#0A0F1D]/70 border-t border-slate-100 dark:border-white/[0.06] text-[11px] text-slate-600 dark:text-slate-400">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-1.5">
                  <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    గమనిక: క్లోజ్/రెన్యువల్ అయిన పాత ఖాతాలు (<strong>{closedDisbursementStats.count} మంది</strong>) ద్వారా గతంలో ఇచ్చిన నగదు{' '}
                    <strong className="text-slate-800 dark:text-slate-200">{formatINR(closedDisbursementStats.totalDisbursed)}</strong>{' '}
                    (మొత్తం {totalCustomers + closedDisbursementStats.count} లోన్లకు పంపిణీ:{' '}
                    <strong className="text-teal-700 dark:text-teal-300">
                      {formatINR(totalDisbursed + closedDisbursementStats.totalDisbursed)}
                    </strong>
                    ).
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowClosedDetails((prev) => !prev)}
                  className="text-teal-700 dark:text-teal-300 font-bold underline hover:no-underline"
                >
                  {showClosedDetails ? 'దాచు' : 'వివరాలు'}
                </button>
              </div>
              {showClosedDetails && (
                <div className="mt-2 pt-2 border-t border-slate-200/70 dark:border-white/[0.06] space-y-1">
                  {closedDisbursementStats.items.map((c, idx) => (
                    <div key={idx} className="flex flex-wrap justify-between gap-2 text-[10px]">
                      <span>
                        • <strong>{c.nameTe}</strong> ({c.village}) — స్కీమ్ {formatINR(c.disbursed)} ➔ {formatINR(c.faceValue)}
                      </span>
                      <span>వసూలైనది: {formatINR(c.collected)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
