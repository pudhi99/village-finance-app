import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatINR(val) {
  if (val === null || val === undefined || isNaN(Number(val))) return "₹0";
  const num = Math.round(Number(val));
  return "₹" + num.toLocaleString("en-IN");
}

export function parseNumber(val) {
  if (val === null || val === undefined) return 0;
  if (typeof val === "number") return isNaN(val) ? 0 : val;
  const cleaned = String(val).replace(/[^0-9.-]/g, "");
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
}

export function parsePaymentCell(cell) {
  if (!cell) return { amount: 0, isUPI: false, raw: "" };
  const raw = String(cell).trim();
  const isUPI = raw.toLowerCase().includes("upi") || raw.toLowerCase().includes("phonepe");
  const amount = parseNumber(raw);
  return { amount, isUPI, raw };
}

export function getTodayDateStr() {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = String(d.getFullYear()).slice(-2);
  return `${day}-${month}-${year}`;
}

/**
 * Parses dates like "03-10-26", "14/11/2026", or "1 (10/10/26)" into comparable number YYYYMMDD
 */
export function parseDateToComparable(dateStr) {
  if (!dateStr) return 0;
  const m = String(dateStr).match(/\(([^)]+)\)/);
  const target = m ? m[1] : String(dateStr);
  const parts = target.replace(/[./\s]/g, "-").split("-").filter(Boolean);
  if (parts.length < 3) return 0;

  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  let year = parseInt(parts[2], 10);
  if (isNaN(day) || isNaN(month) || isNaN(year)) return 0;

  if (year < 100) {
    year = year >= 70 ? 1900 + year : 2000 + year;
  }
  return year * 10000 + month * 100 + day;
}

/**
 * Determines whether a weekly collection column is applicable to a customer.
 * A collection week is due/applicable ONLY if the week date is strictly AFTER customer join date,
 * or if a payment was already recorded in that week.
 */
export function isWeekApplicableForCustomer(weekHeaderOrDate, customerJoinDate, hasPaidInWeek = false) {
  if (hasPaidInWeek) return true;
  const joinComp = parseDateToComparable(customerJoinDate);
  const weekComp = parseDateToComparable(weekHeaderOrDate);
  if (!joinComp || !weekComp) return true;

  return weekComp > joinComp;
}

export function getAllSaturdaysInMonth(year, month) {
  // month is 0-indexed (0 = Jan, 11 = Dec)
  const saturdays = [];
  const d = new Date(year, month, 1);
  while (d.getMonth() === month) {
    if (d.getDay() === 6) {
      saturdays.push(new Date(d));
    }
    d.setDate(d.getDate() + 1);
  }
  return saturdays;
}

/**
 * Computes Saturday Date information and formatting
 */
export function getSaturdayDateInfo(referenceDate = new Date()) {
  const d = new Date(referenceDate);
  const dayOfWeek = d.getDay(); // 0 = Sun, 6 = Sat
  const isSaturday = dayOfWeek === 6;

  const sat = new Date(d);
  if (!isSaturday) {
    if (dayOfWeek === 0) {
      // On Sunday, reference the Saturday just passed (yesterday)
      sat.setDate(d.getDate() - 1);
    } else {
      // On Mon-Fri, reference upcoming Saturday
      sat.setDate(d.getDate() + (6 - dayOfWeek));
    }
  }

  const day = String(sat.getDate()).padStart(2, '0');
  const month = String(sat.getMonth() + 1).padStart(2, '0');
  const yearShort = String(sat.getFullYear()).slice(-2);
  const dateFormatted = `${day}/${month}/${yearShort}`; // e.g. 21/11/26 or 28/11/26
  const dateHyphen = `${day}-${month}-${yearShort}`;

  return {
    isSaturday,
    satDate: sat,
    dateFormatted,
    dateHyphen,
  };
}

/**
 * Finds an existing week column matching the Saturday date or generates next week header
 */
export function resolveSaturdayWeekHeader(weekColumns = [], referenceDate = new Date()) {
  const { dateFormatted, dateHyphen } = getSaturdayDateInfo(referenceDate);

  // Check if any existing week column header contains today's Saturday date
  const existing = (weekColumns || []).find((wk) => {
    const h = String(wk.header || '');
    return h.includes(dateFormatted) || h.includes(dateHyphen);
  });

  if (existing) {
    return {
      header: existing.header,
      colIndex: existing.colIndex,
      isNew: false,
      dateFormatted,
    };
  }

  // Count existing numbered weeks to determine next week number (e.g. 7 existing -> next is 8)
  const numberedWeeks = (weekColumns || []).filter((wk) => /^\d+\s*\(/.test(String(wk.header || '')));
  const nextNum = numberedWeeks.length + 1;
  const nextHeader = `${nextNum} (${dateFormatted})`;

  return {
    header: nextHeader,
    colIndex: null,
    isNew: true,
    dateFormatted,
  };
}

/**
 * Calculates the exact N-th Saturday date of the target month based on join date.
 * (e.g., if a borrower took loan on the 3rd Saturday of October, Month 1 is due on
 * the 3rd Saturday of November, Month 2 on the 3rd Saturday of December, etc.)
 */
export function getMonthlyDueSaturday(joinDateStr, monthIndex = 1) {
  if (!joinDateStr) return null;
  const parts = String(joinDateStr).replace(/[./\s]/g, "-").split("-").filter(Boolean);
  if (parts.length < 3) return null;

  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1; // 0-indexed
  let year = parseInt(parts[2], 10);
  if (isNaN(day) || isNaN(month) || isNaN(year)) return null;

  if (year < 100) {
    year = year >= 70 ? 1900 + year : 2000 + year;
  }

  // Find all Saturdays in join month
  const joinMonthSats = getAllSaturdaysInMonth(year, month);
  let satIndex = -1;
  for (let i = 0; i < joinMonthSats.length; i++) {
    if (joinMonthSats[i].getDate() === day) {
      satIndex = i + 1; // 1-based (1st Sat, 2nd Sat, 3rd Sat...)
      break;
    }
  }

  // If joinDate wasn't an exact Saturday, match the closest Saturday
  if (satIndex === -1) {
    let closestDist = 99;
    for (let i = 0; i < joinMonthSats.length; i++) {
      const diff = Math.abs(joinMonthSats[i].getDate() - day);
      if (diff < closestDist) {
        closestDist = diff;
        satIndex = i + 1;
      }
    }
  }

  // Target month
  const targetDate = new Date(year, month + monthIndex, 1);
  const targetYear = targetDate.getFullYear();
  const targetMonth = targetDate.getMonth();
  const targetMonthSats = getAllSaturdaysInMonth(targetYear, targetMonth);

  // Pick the same N-th Saturday (or last Saturday if target month has fewer)
  const chosenIndex = Math.min(satIndex - 1, targetMonthSats.length - 1);
  const chosenSat = targetMonthSats[chosenIndex];

  const resDay = String(chosenSat.getDate()).padStart(2, "0");
  const resMonth = String(chosenSat.getMonth() + 1).padStart(2, "0");
  const resYear = String(chosenSat.getFullYear()).slice(-2);

  return {
    satOccurrence: satIndex, // e.g. 3 (3rd Saturday)
    formatted: `${resDay}-${resMonth}-${resYear}`,
    short: `${resDay}/${resMonth}`,
    comparable: chosenSat.getFullYear() * 10000 + (chosenSat.getMonth() + 1) * 100 + chosenSat.getDate(),
  };
}

/**
 * Returns the YYYYMMDD comparable integer for the current/latest Saturday
 */
export function getCurrentSaturdayComparable(referenceDate = new Date()) {
  const { satDate } = getSaturdayDateInfo(referenceDate);
  return (
    satDate.getFullYear() * 10000 +
    (satDate.getMonth() + 1) * 100 +
    satDate.getDate()
  );
}

/**
 * Standard weekly installment amount by loan face value
 */
export function getWeeklyInstallmentAmount(amount) {
  const num = parseNumber(amount);
  if (num === 25000) return 1000;
  if (num === 18750) return 750;
  if (num === 12500) return 500;
  if (num === 6300 || num === 6250) return 250;
  if (num === 5000) return 200;
  if (num === 2500) return 100;
  if (num === 1250) return 50;
  return Math.round(num / 25);
}

function comparableToDate(comp) {
  const y = Math.floor(comp / 10000);
  const m = Math.floor((comp % 10000) / 100) - 1;
  const d = comp % 100;
  return new Date(y, m, d);
}

/**
 * Evaluates whether a borrower is High-Risk / Danger (Red Alert):
 * - Weekly scheme: >= 3 elapsed weeks, missed >= 3 weeks equivalent, AND paid <= 50% of expected amount till date
 * - Monthly scheme: next due Saturday is overdue by >= 21 days (3+ weeks late)
 */
export function getCustomerRiskStatus(customer, currentSaturdayComparable = getCurrentSaturdayComparable()) {
  const safeEmpty = {
    isDanger: false,
    paidRatioPct: 100,
    missedWeeks: 0,
    elapsedWeeks: 0,
    expectedTillDate: 0,
    overdueDays: 0,
    badgeTe: '',
    detailTe: '',
  };

  if (!customer || customer.isStruckOut || customer.remainingDue <= 0) {
    return safeEmpty;
  }

  if (customer.isMonthly) {
    const paidCount = (customer.weeklyPayments || []).filter((p) => p.amount > 0).length;
    const nextDue = getMonthlyDueSaturday(customer.date, paidCount + 1);
    if (!nextDue || nextDue.comparable >= currentSaturdayComparable) {
      return safeEmpty;
    }

    const diffMs = comparableToDate(currentSaturdayComparable) - comparableToDate(nextDue.comparable);
    const overdueDays = Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
    const overdueWeeks = Math.floor(overdueDays / 7);
    const isDanger = overdueDays >= 21;

    return {
      isDanger,
      paidRatioPct: 0,
      missedWeeks: overdueWeeks,
      elapsedWeeks: overdueWeeks,
      expectedTillDate: customer.amount === 14000 ? 1400 : 2100,
      overdueDays,
      badgeTe: isDanger ? `⚠️ డేంజర్ • నెల వాయిదా ${overdueWeeks} వారాలు ఆలస్యం` : '',
      detailTe: isDanger ? `డ్యూ తేదీ ${nextDue.formatted} దాటి ${overdueDays} రోజులైనా కట్టలేదు` : '',
    };
  }

  // Weekly scheme
  const applicable = (customer.weeklyPayments || []).filter((p) =>
    isWeekApplicableForCustomer(p.weekHeader, customer.date, p.amount > 0)
  );
  const elapsedWeeks = applicable.length;
  const inst = getWeeklyInstallmentAmount(customer.amount);
  const expectedTillDate = elapsedWeeks * inst;

  if (elapsedWeeks < 3 || expectedTillDate <= 0) {
    return {
      ...safeEmpty,
      elapsedWeeks,
      expectedTillDate,
    };
  }

  const paidRatioPct = Math.min(100, Math.round((customer.totalPaid / expectedTillDate) * 100));
  const missedWeeks = Math.max(0, Math.round((expectedTillDate - customer.totalPaid) / (inst || 1)));
  const isDanger = elapsedWeeks >= 3 && missedWeeks >= 3 && paidRatioPct <= 50;

  return {
    isDanger,
    paidRatioPct,
    missedWeeks,
    elapsedWeeks,
    expectedTillDate,
    overdueDays: 0,
    badgeTe: isDanger ? `⚠️ డేంజర్ • ${missedWeeks} వారాలు బాకీ (${paidRatioPct}%)` : '',
    detailTe: isDanger
      ? `${elapsedWeeks} వారాలకు ${formatINR(expectedTillDate)} కట్టాలి • కట్టింది ${formatINR(customer.totalPaid)} (${paidRatioPct}%)`
      : '',
  };
}

/**
 * Determines whether this monthly customer is due for collection this Saturday or can be skipped.
 */
export function getMonthlyCustomerStatus(customer, currentSaturdayComparable = getCurrentSaturdayComparable()) {
  if (!customer || !customer.isMonthly) return null;

  if (customer.remainingDue <= 0) {
    return {
      type: "completed",
      badgeTe: "పూర్తయింది (Loan Completed)",
      badgeEn: "Completed",
      color: "emerald",
      isDueThisSaturday: false,
    };
  }

  const paidCount = (customer.weeklyPayments || []).filter((p) => p.amount > 0).length;
  const nextMonthIndex = paidCount + 1;
  const due = getMonthlyDueSaturday(customer.date, nextMonthIndex);

  if (!due) {
    return {
      type: "unknown",
      badgeTe: "నెల స్కీమ్",
      badgeEn: "Monthly",
      color: "purple",
      isDueThisSaturday: false,
    };
  }

  if (due.comparable === currentSaturdayComparable) {
    return {
      type: "due_this_saturday",
      monthNumber: nextMonthIndex,
      dueDate: due.formatted,
      badgeTe: `🔔 ఈ శనివారం వసూలు చేయాలి (${due.formatted})`,
      badgeEn: `Due This Saturday (${due.short})`,
      color: "amber",
      isDueThisSaturday: true,
      buttonText: `ఈ శనివారం వసూలు (M${nextMonthIndex}) ➔`,
    };
  } else if (due.comparable < currentSaturdayComparable) {
    return {
      type: "overdue",
      monthNumber: nextMonthIndex,
      dueDate: due.formatted,
      badgeTe: `⚠️ ${nextMonthIndex}వ నెల ఆలస్యం (డ్యూ: ${due.formatted})`,
      badgeEn: `Overdue (${due.short})`,
      color: "rose",
      isDueThisSaturday: true,
      buttonText: `ఆలస్య వాయిదా వసూలు (M${nextMonthIndex}) ➔`,
    };
  } else {
    return {
      type: "not_due",
      monthNumber: nextMonthIndex,
      dueDate: due.formatted,
      badgeTe: `ఈ వారం అవసరం లేదు (నెక్స్ట్ శనివారం: ${due.formatted})`,
      badgeEn: `Next Due: ${due.short}`,
      color: "slate",
      isDueThisSaturday: false,
      buttonText: `ముందస్తు వసూలు (M${nextMonthIndex}) ➔`,
    };
  }
}

/**
 * Converts DMS (Degrees, Minutes, Seconds) to Decimal Degrees
 */
function dmsToDecimal(degrees, minutes, seconds, direction) {
  let dd = parseFloat(degrees) + parseFloat(minutes) / 60 + parseFloat(seconds) / 3600;
  const dir = String(direction).toUpperCase();
  if (dir === 'S' || dir === 'W') {
    dd = dd * -1;
  }
  return dd;
}

/**
 * Extracts { lat, lng } from any string format:
 * - Decimal: "16.51234, 82.12345"
 * - DMS: 16°40'37.6"N 82°12'09.3"E
 * - Google Maps URL: ?q=lat,lng or @lat,lng or !3dlat!4dlng
 */
export function extractCoordinates(gpsLocation) {
  if (!gpsLocation || typeof gpsLocation !== "string") return null;
  const str = gpsLocation.trim();
  if (!str) return null;

  // Decode URI component if encoded (e.g. %C2%B0 for °, %22 for ")
  let decoded = str;
  try {
    decoded = decodeURIComponent(str);
  } catch (e) {}

  // 1. Direct decimal pair e.g. "16.51234, 82.12345" or "16.51234,82.12345"
  const directMatch = decoded.match(/^(-?\d+(\.\d+)?)\s*,\s*(-?\d+(\.\d+)?)$/);
  if (directMatch) {
    const lat = parseFloat(directMatch[1]);
    const lng = parseFloat(directMatch[3]);
    if (!isNaN(lat) && !isNaN(lng)) return { lat, lng };
  }

  // 2. Google Maps URL with ?q=lat,lng or @lat,lng or ll=lat,lng
  const urlMatch =
    decoded.match(/[?&]q=(-?\d+(\.\d+)?),(-?\d+(\.\d+)?)/) ||
    decoded.match(/@(-?\d+(\.\d+)?),(-?\d+(\.\d+)?)/) ||
    decoded.match(/ll=(-?\d+(\.\d+)?),(-?\d+(\.\d+)?)/);
  if (urlMatch) {
    const lat = parseFloat(urlMatch[1]);
    const lng = parseFloat(urlMatch[3]);
    if (!isNaN(lat) && !isNaN(lng)) return { lat, lng };
  }

  // 3. Google Maps place URL with !3d{lat}!4d{lng}
  const placePinMatch = decoded.match(/!3d(-?\d+(\.\d+)?)!4d(-?\d+(\.\d+)?)/);
  if (placePinMatch) {
    const lat = parseFloat(placePinMatch[1]);
    const lng = parseFloat(placePinMatch[3]);
    if (!isNaN(lat) && !isNaN(lng)) return { lat, lng };
  }

  // 4. DMS format e.g. "16°40'37.6\"N 82°12'09.3\"E" or "16°40'33.1\"N+82°12'13.9\"E"
  const dmsRegex = /(\d+)\s*°\s*(\d+)\s*['’′]\s*(\d+(\.\d+)?)\s*["”″]?\s*([NSEWnsew])/g;
  const matches = [...decoded.matchAll(dmsRegex)];
  if (matches.length >= 2) {
    const latMatch = matches.find(m => m[5].toUpperCase() === 'N' || m[5].toUpperCase() === 'S') || matches[0];
    const lngMatch = matches.find(m => m[5].toUpperCase() === 'E' || m[5].toUpperCase() === 'W') || matches[1];

    const lat = dmsToDecimal(latMatch[1], latMatch[2], latMatch[3], latMatch[5]);
    const lng = dmsToDecimal(lngMatch[1], lngMatch[2], lngMatch[3], lngMatch[5]);

    if (!isNaN(lat) && !isNaN(lng)) {
      return { lat, lng };
    }
  }

  // 5. Generic two decimal numbers separated by comma or space
  const genericMatch = decoded.match(/(-?\d+\.\d{3,})\s*[, ]\s*(-?\d+\.\d{3,})/);
  if (genericMatch) {
    const lat = parseFloat(genericMatch[1]);
    const lng = parseFloat(genericMatch[2]);
    if (!isNaN(lat) && !isNaN(lng)) return { lat, lng };
  }

  return null;
}

/**
 * Calculates distance in meters between two lat/lng points using Haversine formula
 */
export function calculateDistanceMeters(lat1, lon1, lat2, lon2) {
  if (
    lat1 === undefined ||
    lon1 === undefined ||
    lat2 === undefined ||
    lon2 === undefined ||
    isNaN(lat1) ||
    isNaN(lon1) ||
    isNaN(lat2) ||
    isNaN(lon2)
  ) {
    return null;
  }
  const R = 6371e3; // Earth radius in meters
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
  const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

/**
 * Formats distance in meters into friendly Telugu + English representation
 */
export function formatDistance(meters) {
  if (meters === null || meters === undefined || isNaN(meters)) return "లొకేషన్ లేదు";
  if (meters < 1000) {
    return `${meters} మీటర్లు (${meters}m)`;
  }
  const km = (meters / 1000).toFixed(1);
  return `${km} కి.మీ (${km}km)`;
}
