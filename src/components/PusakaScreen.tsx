// "Putaran Pusaka": spend coins on a server-rolled spin for avatar frames, coins or XP.
import { useState } from "react";
import { Coins, X } from "lucide-react";
import { useApp } from "./AppState";
import { Button } from "./ui/button";
import { FRAMES, prizeLabel, SPIN_COST, spinPusaka, useStats } from "@/lib/stats";

const SEGMENTS = ["Alker", "80 Koin", "Qilay", "150 XP", "Safa", "20 Koin", "Bingkai Sesepuh", "Bingkai Darah"];

export function PusakaScreen({ onClose }: { onClose: () => void }) {
  const { account } = useApp();
  const stats = useStats(account);
  const [rot, setRot] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  if (!account) return null;
  async function spin() {
    if (!account) return;
    setBusy(true); setMsg("");
    try {
      const r = await spinPusaka(account);
      setRot((x) => x + 1440 + Math.floor(Math.random() * 360));
      setTimeout(() => { setMsg(`Kamu mendapat: ${prizeLabel(r)}!`); setBusy(false); }, 2600);
    } catch (e) { setMsg(e instanceof Error ? e.message : "Gagal"); setBusy(false); }
  }
  return (
    <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 bg-void">
      <div className="font-horror text-3xl text-gold">PUTARAN PUSAKA</div>
      <div className="flex items-center gap-1 text-sm"><Coins className="size-4 text-gold" />{stats.koin} koin</div>
      <div className="relative size-56 shrink-0">
        <div className="absolute left-1/2 top-[-6px] z-10 -translate-x-1/2 border-x-8 border-t-[14px] border-x-transparent border-t-primary" />
        <div className="size-full rounded-full border-4 border-gold/70 transition-transform duration-[2500ms] ease-out"
          style={{ transform: `rotate(${rot}deg)`, background: `conic-gradient(${SEGMENTS.map((_, i) => `${i % 2 ? "var(--card)" : "var(--muted)"} ${i * 45}deg ${(i + 1) * 45}deg`).join(",")})` }}>
          {SEGMENTS.map((s, i) => (
            <div key={s} className="absolute left-1/2 top-1/2 origin-left text-[9px] font-bold text-foreground" style={{ transform: `rotate(${i * 45 + 22.5 - 90}deg) translateX(30px)` }}>{s}</div>
          ))}
        </div>
      </div>
      <Button size="lg" className="glow-blood" disabled={busy || stats.koin < SPIN_COST} onClick={() => void spin()}>PUTAR ({SPIN_COST} koin)</Button>
      {msg && <p className="text-sm text-gold">{msg}</p>}
      <p className="max-w-xs text-center text-[10px] text-muted-foreground">Koin didapat dari setiap pertandingan. Hadiah utama: karakter Alker, Qilay & Safa. Hadiah yang sudah dimiliki diganti 60 koin. Pasang bingkai di Profil &gt; Koleksi. ({Object.keys(FRAMES).length} bingkai)</p>
      <button onClick={onClose} aria-label="Tutup" className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full border border-border bg-card"><X className="size-4" /></button>
    </div>
  );
}
