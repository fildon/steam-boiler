import Link from "next/link";
import { redirect } from "next/navigation";
import { FindPlayer } from "@/components/FindPlayer";
import { resolveCustomName } from "@/lib/steam-api";
import { parseProfile } from "@/lib/steam-profile";

export default async function FindPlayerPage({
  searchParams,
}: {
  searchParams: Promise<{ profile?: string | string[] }>;
}) {
  const { profile } = await searchParams;
  const input = typeof profile === "string" ? profile : "";
  const reference = parseProfile(input);

  let error: string | undefined;
  if (reference) {
    const steamId = "steamId" in reference ? reference.steamId : await resolveCustomName(reference.customName);
    if (steamId) redirect(`/player/${steamId}`);
    error = "No Steam profile has that custom name. A display name won't work, but the link to their profile will.";
  } else if (input) {
    error = "That doesn't look like a Steam profile link. It should start with steamcommunity.com/id/ or steamcommunity.com/profiles/";
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="border-b border-slate-700 px-6 py-4">
        <Link href="/" className="font-bold text-lg text-white hover:text-slate-300 transition-colors">
          Steam Boiler
        </Link>
      </header>
      <main className="max-w-md mx-auto px-6 py-10">
        <FindPlayer defaultValue={input} error={error} />
      </main>
    </div>
  );
}
