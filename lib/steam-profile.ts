export type ProfileReference = { steamId: string } | { customName: string };

/**
 * Works out which player someone means. Takes a profile link of either kind,
 * with or without the rest of the address, or just an ID or custom name:
 *   https://steamcommunity.com/id/fildon/
 *   https://steamcommunity.com/profiles/76561197999972766
 */
export function parseProfile(input: string): ProfileReference | null {
  const text = input.trim();
  const link = text.match(/steamcommunity\.com\/(?:id|profiles)\/([^/?#\s]+)/i);
  const name = link ? link[1] : text;

  if (/^\d{17}$/.test(name)) return { steamId: name };
  if (/^[\w-]{2,32}$/.test(name)) return { customName: name };
  return null;
}
