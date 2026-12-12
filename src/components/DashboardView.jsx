'use client';

import React, { useState } from 'react';
import {
  Wallet,
  Coins,
  TrendingUp,
  Award,
  MapPin,
  Building,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Sparkles,
  Compass,
  AlertTriangle,
  Phone,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { formatINR } from '@/lib/utils';

export default function DashboardView({ data, onNavigate, onOpenAddCustomer }) {
  const [showDangerList, setShowDangerList] = useState(false);

  if (!data) return null;

  const { kpis, villages, partnerEquity, weeklyTrends, riskSummary } = data;

  return (
    <div className="space-y-5 pb-20 pt-2 animate-fadeIn">
      {/* Welcome & Quick Action Bar */}
      <div className="bg-gradient-to-r from-teal-900 via-[#0C2D2B] to-[#0A0F1D] border border-teal-500/30 rounded-2xl p-4 sm:p-5 text-white shadow-xl dark:shadow-[0_4px_30px_rgba(20,184,166,0.15)] relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold border border-teal-500/30 mb-1.5">
                <Sparkles className="w-3.5 h-3.5 text-teal-300" />
                <span>గ్రామాల వసూళ్ల లైవ్ సారాంశం (Live Portfolio Sync)</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                శనివారం వసూళ్ల డాష్‌బోర్డ్
              </h2>
              <p className="text-xs sm:text-sm text-teal-200/90 mt-0.5 font-medium">
                ఎదుర్లంక & కొత్తపల్లి మైక్రోఫైనాన్స్ లెక్కల వివరాలు
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
              <button
                onClick={() => onNavigate('line')}
                className="px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg dark:shadow-[0_0_20px_rgba(16,185,129,0.4)] active:scale-95 transition-all flex items-center space-x-1.5"
              >
                <Compass className="w-4 h-4" />
                <span>🚀 లైన్ కలెక్షన్స్ & GPS రాడార్</span>
              </button>
              <button
                onClick={() => onOpenAddCustomer('ఎదుర్లంక (Edurlanka)')}
                className="px-3.5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm rounded-xl border border-white/20 active:scale-95 transition-all flex items-center space-x-1.5"
              >
                <span>+ కొత్త ఖాతా</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Bag Balance */}
        <div className="bg-white dark:bg-[#0D1527] p-4 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.5)] relative overflow-hidden transition-all hover:border-emerald-500/40">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              బ్యాగ్ నిల్వ <span className="text-[10px] opacity-75">(Bag Balance)</span>
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center shadow-[0_0_10px_rgba(16,185,129,0.15)]">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg sm:text-2xl font-black text-emerald-700 dark:text-emerald-300 tracking-tight drop-shadow-[0_0_12px_rgba(16,185,129,0.15)]">
            {formatINR(kpis.bagBalance)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex items-center space-x-1 font-semibold">
            <span>చేతిలో ఉన్న క్యాష్</span>
          </div>
        </div>

        {/* Market Dues */}
        <div className="bg-white dark:bg-[#0D1527] p-4 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.5)] relative overflow-hidden transition-all hover:border-rose-500/40">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              మార్కెట్ బాకీలు <span className="text-[10px] opacity-75">(Active Dues)</span>
            </span>
            <div className="w-8 h-8 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-500/30 flex items-center justify-center shadow-[0_0_10px_rgba(244,63,94,0.15)]">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg sm:text-2xl font-black text-rose-600 dark:text-rose-400 tracking-tight drop-shadow-[0_0_12px_rgba(244,63,94,0.15)]">
            {formatINR(kpis.totalDues)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-semibold">
            రావలసిన మిగిలిన వసూళ్లు
          </div>
        </div>

        {/* Total Collected */}
        <div className="bg-white dark:bg-[#0D1527] p-4 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.5)] relative overflow-hidden transition-all hover:border-teal-500/40">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              మొత్తం వసూళ్లు <span className="text-[10px] opacity-75">(Collected)</span>
            </span>
            <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-500/15 text-teal-700 dark:text-teal-400 border border-teal-200 dark:border-teal-500/30 flex items-center justify-center shadow-[0_0_10px_rgba(20,184,166,0.15)]">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg sm:text-2xl font-black text-teal-700 dark:text-teal-300 tracking-tight drop-shadow-[0_0_12px_rgba(20,184,166,0.15)]">
            {formatINR(kpis.totalCollected)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-semibold">
            మొత్తం {kpis.activeBorrowersCount} ఖాతాల నుండి
          </div>
        </div>

        {/* Expected Gross Profit */}
        <div className="bg-white dark:bg-[#0D1527] p-4 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.5)] relative overflow-hidden transition-all hover:border-amber-500/40">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              అంచనా లాభం <span className="text-[10px] opacity-75">(Gross Profit)</span>
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30 flex items-center justify-center shadow-[0_0_10px_rgba(245,158,11,0.15)]">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg sm:text-2xl font-black text-amber-700 dark:text-amber-300 tracking-tight drop-shadow-[0_0_12px_rgba(245,158,11,0.15)]">
            {formatINR(kpis.expectedGrossProfit)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-semibold">
            ఇచ్చినది {formatINR(kpis.totalDisbursedPrincipal)} • బుక్ {formatINR(kpis.totalPortfolio)}
          </div>
        </div>
      </div>

      {/* High-Risk / Danger Accounts Alert Banner */}
      {riskSummary && riskSummary.count > 0 && (
        <div className="bg-rose-50/90 dark:bg-[#230B14] rounded-2xl border border-rose-300 dark:border-rose-500/55 shadow-sm dark:shadow-[0_4px_24px_rgba(244,63,94,0.18)] overflow-hidden transition-all">
          <div className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-rose-600/30">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-black text-sm sm:text-base text-rose-950 dark:text-rose-100">
                    డేంజర్ / బకాయి ఖాతాల అలర్ట్ ({riskSummary.count} మంది)
                  </h3>
                  <span className="px-2 py-0.5 rounded-lg text-[10px] font-black bg-rose-600 text-white">
                    బాకీ: {formatINR(riskSummary.totalRemainingDue)}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-rose-800 dark:text-rose-300 font-semibold mt-0.5">
                  ≤ 50% కట్టి కనీసం 3+ వారాలు బాకీ ఉన్నవారు (లేదా నెల గడువు 3+ వారాలు దాటినవారు)
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto">
              {riskSummary.edurlankaCount > 0 && (
                <button
                  onClick={() => onNavigate('edurlanka')}
                  className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#131C30] text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-500/40 text-xs font-bold hover:bg-rose-100 transition-colors"
                >
                  ఎదుర్లంక ({riskSummary.edurlankaCount}) ➔
                </button>
              )}
              {riskSummary.kothapalliCount > 0 && (
                <button
                  onClick={() => onNavigate('kothapalli')}
                  className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#131C30] text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-500/40 text-xs font-bold hover:bg-rose-100 transition-colors"
                >
                  కొత్తపల్లి ({riskSummary.kothapalliCount}) ➔
                </button>
              )}
              <button
                onClick={() => setShowDangerList((prev) => !prev)}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black shadow-sm flex items-center space-x-1 active:scale-95 transition-all"
              >
                <span>{showDangerList ? 'లిస్ట్ దాచు' : 'పేర్లు చూడండి'}</span>
                {showDangerList ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {showDangerList && (
            <div className="border-t border-rose-200 dark:border-rose-500/30 bg-white/70 dark:bg-[#16070C]/80 p-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {riskSummary.accounts.map((acc, idx) => (
                <div
                  key={`${acc.villageKey}_${acc.sNo}_${idx}`}
                  className="p-3 rounded-xl bg-rose-50/90 dark:bg-[#230B14] border border-rose-300 dark:border-rose-500/45 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-black text-slate-900 dark:text-white truncate">
                      #{acc.sNo} {acc.nameTe}
                    </div>
                    <div className="text-[10px] font-bold text-rose-800 dark:text-rose-300 mt-0.5">
                      {acc.villageLabel} • {acc.badgeTe}
                    </div>
                    <div className="text-[10px] text-slate-600 dark:text-slate-400 font-semibold mt-0.5">
                      కట్టింది: {formatINR(acc.totalPaid)} • బాకీ:{' '}
                      <strong className="text-rose-600 dark:text-rose-400">{formatINR(acc.remainingDue)}</strong>
                      {acc.surety ? ` • ష్యూరిటీ #${acc.surety}` : ''}
                    </div>
                  </div>
                  <div className="flex items-center space-x-1.5 shrink-0">
                    {acc.phone && (
                      <a
                        href={`tel:${acc.phone}`}
                        title={`కాల్: ${acc.phone}`}
                        className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/40 flex items-center justify-center"
                      >
                        <Phone className="w-3.5 h-3.5 fill-current" />
                      </a>
                    )}
                    <button
                      onClick={() => onNavigate(acc.villageKey)}
                      className="px-2 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-black"
                    >
                      చూడు ➔
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Village Recovery Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Edurlanka */}
        <div className="bg-white dark:bg-[#0D1527] p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.5)] hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-xl bg-teal-100 dark:bg-teal-500/20 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-500/30 flex items-center justify-center font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  ఎదుర్లంక <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">(Edurlanka)</span>
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  {villages.edurlanka.count} యాక్టివ్ ఖాతాలు (Borrowers)
                </span>
              </div>
            </div>
            <button
              onClick={() => onNavigate('edurlanka')}
              className="text-xs font-bold text-teal-700 dark:text-teal-300 hover:text-teal-800 dark:hover:text-white flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-teal-50 dark:bg-teal-500/15 border border-teal-200 dark:border-teal-500/30 hover:bg-teal-100 transition-colors"
            >
              <span>వివరాలు</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Progress bar */}
          <div className="space-y-1.5 my-3">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-600 dark:text-slate-400">రికవరీ శాతం (Recovery)</span>
              <span className="text-teal-700 dark:text-teal-300 font-black">{villages.edurlanka.recoveryRate}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 dark:bg-[#131C30] rounded-full overflow-hidden border border-slate-200 dark:border-white/[0.06]">
              <div
                className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]"
                style={{ width: `${Math.min(100, villages.edurlanka.recoveryRate)}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-white/[0.06] text-center">
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">మొత్తం లోన్స్</span>
              <span className="text-xs font-black text-slate-800 dark:text-white">{formatINR(villages.edurlanka.portfolio)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">వసూలైనది</span>
              <span className="text-xs font-black text-emerald-700 dark:text-emerald-400">{formatINR(villages.edurlanka.collected)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">బాకీ</span>
              <span className="text-xs font-black text-rose-600 dark:text-rose-400">{formatINR(villages.edurlanka.dues)}</span>
            </div>
          </div>
        </div>

        {/* Kothapalli */}
        <div className="bg-white dark:bg-[#0D1527] p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.5)] hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center font-bold">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  కొత్తపల్లి <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">(Kothapalli)</span>
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  {villages.kothapalli.count} యాక్టివ్ ఖాతాలు (Borrowers)
                </span>
              </div>
            </div>
            <button
              onClick={() => onNavigate('kothapalli')}
              className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:text-emerald-800 dark:hover:text-white flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 hover:bg-emerald-100 transition-colors"
            >
              <span>వివరాలు</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Progress bar */}
          <div className="space-y-1.5 my-3">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-600 dark:text-slate-400">రికవరీ శాతం (Recovery)</span>
              <span className="text-emerald-700 dark:text-emerald-300 font-black">{villages.kothapalli.recoveryRate}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 dark:bg-[#131C30] rounded-full overflow-hidden border border-slate-200 dark:border-white/[0.06]">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]"
                style={{ width: `${Math.min(100, villages.kothapalli.recoveryRate)}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-white/[0.06] text-center">
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">మొత్తం లోన్స్</span>
              <span className="text-xs font-black text-slate-800 dark:text-white">{formatINR(villages.kothapalli.portfolio)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">వసూలైనది</span>
              <span className="text-xs font-black text-emerald-700 dark:text-emerald-400">{formatINR(villages.kothapalli.collected)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">బాకీ</span>
              <span className="text-xs font-black text-rose-600 dark:text-rose-400">{formatINR(villages.kothapalli.dues)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop 2-Column Split: Partner Equity & Weekly Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        {/* Partner Equity & Profit Distribution */}
        <div className="bg-white dark:bg-[#0D1527] p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.5)] transition-colors flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-teal-700 dark:text-teal-400" />
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  భాగస్వామ్య విభజన <span className="text-xs font-medium text-slate-500 dark:text-slate-400">(Equity Split)</span>
                </h3>
              </div>
              <button
                onClick={() => onNavigate('investments')}
                className="text-xs font-bold text-teal-700 dark:text-teal-300 hover:text-teal-800 dark:hover:text-white flex items-center space-x-1"
              >
                <span>వివరాలు</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {partnerEquity.map((partner) => (
                <div
                  key={partner.name}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-[#131C30]/80 border border-slate-200 dark:border-white/[0.06] space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">{partner.name}</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-teal-100 dark:bg-teal-500/20 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-500/30">
                      {partner.sharePct} వాటా
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 pt-2 border-t border-slate-200/60 dark:border-white/[0.06] text-center">
                    <div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">పెట్టుబడి</span>
                      <span className="text-xs font-black text-slate-800 dark:text-white">{formatINR(partner.invested)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">లాభం వాటా</span>
                      <span className="text-xs font-black text-emerald-700 dark:text-emerald-400">{formatINR(partner.expectedProfitShare)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">మొత్తం విలువ</span>
                      <span className="text-xs font-black text-teal-800 dark:text-teal-300">{formatINR(partner.totalValue)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Collections Trend */}
        {weeklyTrends && weeklyTrends.length > 0 && (
          <div className="bg-white dark:bg-[#0D1527] p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-white/[0.08] shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.5)] transition-colors">
            <div className="flex items-center space-x-2 mb-3">
              <Calendar className="w-5 h-5 text-teal-700 dark:text-teal-400" />
              <h3 className="font-black text-slate-900 dark:text-white text-base">
                వారం వారీ వసూళ్ల ట్రెండ్ <span className="text-xs font-medium text-slate-500 dark:text-slate-400">(Weekly Trends)</span>
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-slate-50 dark:bg-[#131C30] text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-white/[0.08]">
                    <th className="py-2.5 px-3 font-bold">వారం (Week)</th>
                    <th className="py-2.5 px-3 font-bold text-right">ఎదుర్లంక</th>
                    <th className="py-2.5 px-3 font-bold text-right">కొత్తపల్లి</th>
                    <th className="py-2.5 px-3 font-bold text-right text-teal-800 dark:text-teal-300">మొత్తం (Total)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/[0.06]">
                  {weeklyTrends.map((trend, i) => (
                    <tr key={i} className="hover:bg-slate-50/70 dark:hover:bg-[#131C30]/50 transition-colors">
                      <td className="py-2.5 px-3 font-black text-slate-800 dark:text-white">{trend.header}</td>
                      <td className="py-2.5 px-3 text-right font-medium text-slate-700 dark:text-slate-300">{formatINR(trend.edurlanka)}</td>
                      <td className="py-2.5 px-3 text-right font-medium text-slate-700 dark:text-slate-300">{formatINR(trend.kothapalli)}</td>
                      <td className="py-2.5 px-3 text-right font-black text-teal-800 dark:text-teal-300">{formatINR(trend.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
