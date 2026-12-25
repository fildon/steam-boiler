import assert from "node:assert/strict";
import { test } from "node:test";
import { parseProfile } from "./steam-profile.ts";

const steamId = "76561197999972766";

test("finds the ID in a numbered profile link", () => {
  for (const input of [
    steamId,
    ` ${steamId} `,
    `https://steamcommunity.com/profiles/${steamId}`,
    `https://steamcommunity.com/profiles/${steamId}/games/?tab=all`,
  ]) {
    assert.deepEqual(parseProfile(input), { steamId }, input);
  }
});

test("finds the name in a custom profile link", () => {
  for (const input of [
    "fildon",
    "https://steamcommunity.com/id/fildon",
    "https://steamcommunity.com/id/fildon/",
    "http://www.steamcommunity.com/id/fildon?l=english",
    "steamcommunity.com/id/fildon/friends#top",
  ]) {
    assert.deepEqual(parseProfile(input), { customName: "fildon" }, input);
  }
});

test("rejects anything else", () => {
  for (const input of [
    "",
    "   ",
    "two words",
    "https://example.com/id/fildon",
    "https://steamcommunity.com/",
    "https://steamcommunity.com/id/",
    "a&key=b",
  ]) {
    assert.equal(parseProfile(input), null, input);
  }
});
