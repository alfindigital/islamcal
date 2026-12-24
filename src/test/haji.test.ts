import { expect, test } from 'vitest';
import { cost, savings, rupiah } from '../utils/haji';

test('biaya per orang dan pembayaran seluruh keluarga', () => {
  expect(cost(50000000,3000000,2000000,2,50000000)).toEqual({each:55000000,total:110000000,left:60000000});
  expect(cost(10,0,0,1,10)?.left).toBe(0);
});
test('tolak salah satuan, pembayaran berlebih dan angka tidak aman', () => {
  expect(rupiah('55.000.000')).toBe(55000000);
  for (const raw of ['-1','1,5','1.5','1e3','4 5','9007199254740993']) expect(rupiah(raw)).toBeNaN();
  for (const n of [0,-1,1.5,101]) expect(cost(1,0,0,n,0)).toBeNull();
  expect(cost(1,0,0,1,2)).toBeNull();
  expect(cost(Number.MAX_SAFE_INTEGER,1,0,1,0)).toBeNull();
});
test('bulan terakhir hanya sisa kebutuhan', () => {
  expect(savings(100,10,7,0)).toMatchObject({monthly:13,last:12,gap:90});
  expect(savings(1,0,12,0)?.last).toBe(0);
  expect(savings(100,110,12,0)?.monthly).toBe(0);
  expect(savings(100,0,0,0)).toBeNull();
});
test('saldo awal ikut tumbuh dan grafik berhenti tepat pada target waktu', () => {
  const plan = savings(202,100,1,12)!;
  expect(plan.monthly).toBe(101);
  expect(plan.series).toEqual([{month:1,balance:202}]);
  expect(savings(1000000,0,25,0)?.series.map(x=>x.month)).toEqual([12,24,25]);
});