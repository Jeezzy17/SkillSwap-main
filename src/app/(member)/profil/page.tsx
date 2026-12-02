import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { buttonStyles } from "@/components/ui/button";
import { Avatar, Card, Chip, EmptyState, StatusBadge } from "@/components/ui/primitives";
import { members, myProfile, sessions } from "@/lib/data";

export const metadata: Metadata = { title: "Profil Saya · SkillSwap" };

export default async function Profil() {
  const jar = await cookies();
  const username = jar.get("ss_session")?.value ?? "teman";
  const p = myProfile;

  // Kelengkapan profil dihitung dari isian, bukan angka tetap.
  const checklist = [
    { label: "Nama", done: true },
    { label: "Keahlian yang diajarkan", done: p.teaches.length > 0 },
    { label: "Keahlian yang ingin dipelajari", done: p.wants.length > 0 },
    { label: "Bio singkat", done: p.bio.trim().length > 0 },
    { label: "Tautan media sosial", done: p.social.trim().length > 0 },
  ];
  const done = checklist.filter((c) => c.done).length;
  const pct = Math.round((done / checklist.length) * 100);
  const finished = sessions.filter((s) => s.status === "selesai").length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Profil Saya</h1>

      <Card className="gap-3">
        <div className="flex items-center gap-3">
          <Avatar name={username} />
          <div className="min-w-0">
            <h2 className="truncate text-xl font-bold capitalize">{username}</h2>
            <p className="text-sm text-subtle">{p.role} · anggota SkillSwap</p>
          </div>
        </div>
        <p className={p.bio ? "" : "text-sm text-subtle"}>{p.bio || "Belum ada bio. Ceritakan singkat tentang dirimu dan keahlianmu."}</p>
        <div className="grid grid-cols-2 gap-3 sm:max-w-xs">
          <div><b className="block text-2xl text-brand">{sessions.length}</b><span className="text-xs text-subtle">total sesi</span></div>
          <div><b className="block text-2xl text-brand">{finished}</b><span className="text-xs text-subtle">sesi selesai</span></div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-semibold">Bisa mengajar</h2>
          {p.teaches.length ? <div className="flex flex-wrap gap-1">{p.teaches.map((s) => <Chip key={s}>{s}</Chip>)}</div> : <p className="text-sm text-subtle">Belum diisi.</p>}
          <h2 className="mt-2 font-semibold">Ingin belajar</h2>
          {p.wants.length ? <div className="flex flex-wrap gap-1">{p.wants.map((s) => <Chip key={s}>{s}</Chip>)}</div> : <p className="text-sm text-subtle">Belum diisi.</p>}
        </Card>

        <Card>
          <h2 className="font-semibold">Kelengkapan profil</h2>
          <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Kelengkapan profil" className="h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full bg-brand" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-sm text-subtle">{pct}% selesai ({done} dari {checklist.length})</p>
          <ul className="space-y-1 text-sm">
            {checklist.map((c) => (
              <li key={c.label}><span aria-hidden>{c.done ? "✓" : "○"}</span> <span className={c.done ? "" : "text-subtle"}>{c.label}</span>
                <span className="sr-only">{c.done ? " (sudah)" : " (belum)"}</span></li>
            ))}
          </ul>
        </Card>
      </div>

      <section aria-labelledby="riwayat">
        <h2 id="riwayat" className="mb-3 text-lg font-semibold">Riwayat sesi</h2>
        {sessions.length === 0 ? (
          <EmptyState title="Belum ada sesi" text="Ajukan pertukaran untuk mulai belajar." href="/cari" cta="Cari anggota" />
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {sessions.map((s) => (
              <Card key={s.id}>
                <div className="flex items-start justify-between gap-2"><h3 className="font-semibold">{s.topic}</h3><StatusBadge status={s.status} /></div>
                <p className="text-sm text-subtle">Dengan {members.find((m) => m.id === s.withId)?.name} · {s.when}</p>
              </Card>
            ))}
          </div>
        )}
        <Link href="/jadwal" className={buttonStyles("outline", "md", "mt-3")}>Buka jadwal</Link>
      </section>

      <p className="text-xs text-subtle">Data profil masih contoh dan belum bisa diubah. Penyimpanan permanen menunggu integrasi backend.</p>
    </div>
  );
}
