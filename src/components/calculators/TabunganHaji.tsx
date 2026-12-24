import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ShareButton } from '@/components/shared/ShareButton';
import { formatIDR } from '@/utils/formatters';
import { rupiah, savings } from '@/utils/haji';
import { HajiField } from './HajiField';

export function TabunganHaji({initialTarget = 0}: {initialTarget?: number}) {
  const [target,setTarget] = useState(initialTarget ? initialTarget.toLocaleString('id-ID') : '');
  const [saved,setSaved] = useState('');
  const [months,setMonths] = useState('12');
  const [rate,setRate] = useState('');
  const annual = !rate ? 0 : /^\d+([.,]\d{1,2})?$/.test(rate) ? Number(rate.replace(',', '.')) : NaN;
  const plan = savings(rupiah(target),rupiah(saved),/^\d+$/.test(months) ? Number(months) : 0,annual);
  return <div className="space-y-4">
    <p className="text-sm text-muted-foreground">Mulai dari sisa biaya setelah pembayaran. Jangan masukkan kembali setoran yang sudah dibayar.</p>
    <Card><CardContent className="pt-5 space-y-4">
      <HajiField label="Target dana" value={target} set={setTarget} />
      <HajiField label="Tabungan yang masih tersedia" value={saved} set={setSaved} />
      <HajiField label="Waktu menabung (1–600 bulan)" value={months} set={setMonths} unit="" />
      <HajiField label="Asumsi imbal hasil tahunan (opsional)" value={rate} set={setRate} unit="%" />
      <p className="text-sm text-muted-foreground">Kosongkan untuk menghitung tanpa imbal hasil. Simulasi membagi persentase tahunan dengan 12 dan membulatkan hasil tiap bulan ke rupiah terdekat. Setoran masuk pada akhir bulan.</p>
    </CardContent></Card>
    <section aria-live="polite" className="rounded-xl bg-primary/5 p-5 space-y-3 break-words">
      {!plan ? <p>Isi target positif, waktu 1–600 bulan dan persentase 0–100 dengan maksimal dua desimal. Jika hasil terlalu besar, kurangi jangka waktu atau persentase.</p> :
        !plan.gap ? <p>Tabungan sudah mencukupi. Tidak perlu setoran tambahan.</p> : <>
        <p>Kekurangan saat ini {formatIDR(plan.gap)}</p>
        <h2 className="text-xl font-semibold text-primary">{formatIDR(plan.monthly)} per bulan</h2>
        <p>Setoran bulan terakhir {formatIDR(plan.last)}. Berhenti saat target tercapai.</p>
        {annual > 0 && <p>Imbal hasil tidak dijamin. Tanpa imbal hasil, siapkan {formatIDR(Math.ceil(plan.gap / Number(months)))} per bulan.</p>}
        <details><summary className="cursor-pointer font-medium">Perkiraan saldo</summary>
          {plan.series.map(({month,balance}) => <div className="mt-3" key={month}>
            <p className="text-sm">Bulan {month} · {formatIDR(balance)}</p>
            <progress className="w-full accent-primary" aria-label={'Bulan ' + month} max={Math.max(balance,rupiah(target))} value={balance} />
          </div>)}
        </details>
        <ShareButton getText={() => 'Simulasi tabungan haji ' + months + ' bulan, asumsi ' + annual + '% per tahun. Target ' + formatIDR(rupiah(target)) + ', setoran bulanan ' + formatIDR(plan.monthly) + ', bulan terakhir ' + formatIDR(plan.last) + '.'} />
      </>}
    </section>
  </div>;
}