import { useState } from "react";
import { useApp } from "./AppState";
import { PlayerAvatar, ProfileScreen } from "./ProfileScreen";
import { levelFor, rankFor } from "@/lib/rank";
import { useStats } from "@/lib/stats";
import { PrimeBadge } from "./PrimeBadge";

/** Lobby corner: photo + name + level. Tap opens the fullscreen profile. */
export function ProfileCorner() {
  const { account } = useApp();
  const [open, setOpen] = useState(false);
  const stats = useStats(account);
  if (!account) return null;
  const rank = rankFor(stats.rp);
  return (
    <>
      <button onClick={() => setOpen(true)} className="flex w-full items-center gap-2 rounded-lg border border-border bg-card/80 p-1.5 text-left" aria-label="Buka profil">
        <PlayerAvatar src={account.avatar} nama={account.nama} frame={stats.bingkai} className="size-11 shrink-0 border-2" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 text-sm font-bold"><span className="truncate">{account.nama}</span><PrimeBadge level={stats.prime} /></div>
          <div className="truncate text-[10px]" style={{ color: rank.color }}>{rank.nama}</div>
          <div className="text-[10px] text-muted-foreground">Lv. {levelFor(stats.xp)} · ID {account.kode_id}</div>
        </div>
      </button>
      {open && <ProfileScreen onClose={() => setOpen(false)} />}
    </>
  );
}
