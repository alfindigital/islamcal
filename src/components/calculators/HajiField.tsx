import { Input } from '@/components/ui/input';
import { rupiah } from '@/utils/haji';

export function HajiField({label, value, set, unit = 'Rp'}: {
  label: string; value: string; set: (value: string) => void; unit?: string;
}) {
  const money = unit === 'Rp';
  const invalid = money && Number.isNaN(rupiah(value));
  return <label className="block min-w-0 text-sm font-medium">
    {label}
    <span className="relative mt-1.5 block">
      <span className="absolute left-3 top-2.5 text-muted-foreground">{unit}</span>
      <Input aria-label={label} aria-invalid={invalid} className={unit ? 'pl-11' : ''}
        inputMode={unit === '%' ? 'decimal' : 'numeric'} value={value} placeholder="0"
        onChange={e => set(e.target.value)}
        onFocus={() => { if (money && !invalid) set(value.replace(/\./g, '')); }}
        onBlur={() => { if (money && value && !invalid) set(rupiah(value).toLocaleString('id-ID')); }} />
    </span>
    {invalid && <span className="text-destructive">Masukkan rupiah utuh, misalnya 5000000.</span>}
  </label>;
}