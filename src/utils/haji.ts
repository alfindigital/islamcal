export function rupiah(text: string) {
  if (!text) return 0;
  if (!/^(?:\d+|[1-9]\d{0,2}(?:\.\d{3})+)$/.test(text)) return NaN;
  const n = Number(text.replace(/\./g, ''));
  return Number.isSafeInteger(n) ? n : NaN;
}

const valid = (n: number) => Number.isSafeInteger(n) && n >= 0;

export function cost(fare: number, gear: number, pocket: number, count: number, paid: number) {
  const each = fare + gear + pocket;
  const total = each * count;
  if (![fare, gear, pocket, count, paid, total].every(valid) ||
      !fare || !count || count > 100 || paid > total) return null;
  return { each, total, left: total - paid };
}

export function savings(target: number, saved: number, months: number, annual: number) {
  if (![target, saved, months].every(valid) || !target || !months || months > 600 ||
      !Number.isFinite(annual) || annual < 0 || annual > 100) return null;
  const gap = Math.max(0, target - saved);
  if (!gap) return { gap, monthly: 0, last: 0, series: [] };
  const grow = (balance: number) => balance + Math.round(balance * (annual / 1200));
  // Cari setoran rupiah terkecil yang cukup setelah pembulatan tiap bulan.
  let low = 0, high = Math.ceil(gap / months);
  while (annual && low < high) {
    const mid = low + Math.floor((high - low) / 2);
    let balance = saved;
    for (let i = 0; i < months && balance < target; i++) balance = grow(balance) + mid;
    if (balance >= target) high = mid;
    else low = mid + 1;
  }
  const series = [];
  let balance = saved, last = 0;
  for (let month = 1; month <= months; month++) {
    balance = grow(balance);
    last = Math.min(high, Math.max(0, target - balance));
    balance += last;
    if (!valid(balance)) return null;
    if (month % 12 === 0 || month === months) series.push({month, balance});
  }
  return { gap, monthly: high, last, series };
}