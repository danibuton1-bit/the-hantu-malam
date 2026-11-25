import { useState } from "react";
import { useApp } from "./AppState";
import { PlayerAvatar, ProfileScreen } from "./ProfileScreen";
import { levelFor, rankFor } from "@/lib/rank";

/** Lobby corner: photo + name + level. Tap opens the fullscreen profile. */
export function ProfileCorner() {
  const { account } = useApp();
  const [open, setOpen] = useState(false);
  if (!account) return null;
  const rank = rankFor(0);
  return (
    <>
      <button onClick={() => setOpen(true)} className="flex w-full items-center gap-2 rounded-lg border border-border bg-card/80 p-1.5 text-left" aria-label="Buka profil">
        <PlayerAvatar src={account.avatar} nama={account.nama} className="size-11 shrink-0 border-2" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-bold">{account.nama}</div>
          <div className="truncate text-[10px]" style={{ color: rank.color }}>{rank.nama}</div>
          <div className="text-[10px] text-muted-foreground">Lv. {levelFor(0)} · ID {account.kode_id}</div>
        </div>
      </button>
      {open && <ProfileScreen onClose={() => setOpen(false)} />}
    </>
  );
}
