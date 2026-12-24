import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShareButton } from '@/components/shared/ShareButton';
import { formatIDR } from '@/utils/formatters';
import { cost, rupiah } from '@/utils/haji';
import { HajiField } from './HajiField';

export function BiayaHaji({ values, setValues, onNavigateTabungan }: {
  values: string[]; setValues: (values: string[]) => void; onNavigateTabungan: (target: number) => void;
}) {
  const [fare, gear, pocket, count, paid] = values;
  const plan = cost(rupiah(fare), rupiah(gear), rupiah(pocket), /^\d+$/.test(count) ? Number(count) : 0, rupiah(paid));
  const field = (i: number, label: string) => <HajiField label={label} value={values[i]}
    unit={i === 3 ? '' : 'Rp'} set={v => setValues(values.map((old, j) => i === j ? v : old))} />;
  return <div className="space-y-4">
    <p className="text-sm text-muted-foreground">Gunakan perkiraan biaya yang akan Anda bayar pada tahun keberangkatan. IslamCal tidak menetapkan tarif resmi atau menaikkan harga otomatis.</p>
    <Card><CardContent className="space-y-4 pt-5">
      <h2 className="font-semibold">Biaya per jemaah</h2>
      {field(0,'Biaya haji sebelum dikurangi setoran')}
      <div className="grid gap-4 sm:grid-cols-2">
        {field(1,'Perlengkapan')}{field(2,'Uang saku dan biaya lain')}
      </div>
      <p className="text-sm text-muted-foreground">Kosongkan pengeluaran yang sudah termasuk dalam paket.</p>
      <h2 className="border-t pt-4 font-semibold">Seluruh rombongan</h2>
      {field(3,'Jumlah jemaah (1–100)')}
      {field(4,'Total yang sudah dibayar')}
      <p className="text-sm text-muted-foreground">Masukkan setoran yang sudah dibayarkan untuk semua jemaah. Tabungan yang masih Anda pegang dihitung di langkah berikutnya.</p>
    </CardContent></Card>
    <section aria-live="polite" className="rounded-xl bg-primary/5 p-5 space-y-3 break-words">
      {plan ? <>
        <p>{formatIDR(plan.each)} × {Number(count)} jemaah = {formatIDR(plan.total)}</p>
        <p>{plan.left ? 'Sisa yang perlu disiapkan' : 'Seluruh biaya sudah tertutup'}</p>
        <strong className="block text-2xl text-primary">{formatIDR(plan.left)}</strong>
        {plan.left > 0 && <Button onClick={() => onNavigateTabungan(plan.left)}>Hitung tabungan bulanan</Button>}
        <ShareButton getText={() => ['Rencana haji pribadi untuk ' + count + ' jemaah', 'Total ' + formatIDR(plan.total), 'Sudah dibayar ' + formatIDR(rupiah(paid)), 'Sisa ' + formatIDR(plan.left)].join('\n')} />
      </> : !rupiah(fare) ? 'Isi biaya haji per jemaah untuk melihat hasil.' :
        'Periksa jumlah jemaah dan nominal. Pembayaran tidak boleh melebihi total biaya.'}
    </section>
  </div>;
}