import { test } from "node:test";
import assert from "node:assert/strict";
import { POSTS, PLATFORMS, check, duration, captionsSrt } from "../kit/posts.js";

test("five posts, Monday to Friday, one per published customer result", () => {
  assert.deepEqual(POSTS.map((p) => p.day), ["Mon", "Tue", "Wed", "Thu", "Fri"]);
  assert.equal(new Set(POSTS.map((p) => p.brand)).size, 5);
});

test("every post has a caption for every platform that fits before the fold, with only published numbers", () => {
  for (const p of POSTS) assert.deepEqual(check(p), [], p.id);
});

test("an invented number or an over-long caption is caught", () => {
  const p = POSTS[0];
  assert.ok(check({ ...p, big: "4.1×" }).some((m) => m.includes("4.1×")));
  assert.ok(check({ ...p, captions: { ...p.captions, ig: "x".repeat(130) } }).some((m) => m.startsWith("Instagram")));
  assert.ok(check({ ...p, captions: { ...p.captions, yt: "" } }).some((m) => m.includes("missing")));
});

test("each short runs under ten seconds and its captions cover every beat", () => {
  for (const p of POSTS) {
    assert.ok(duration(p) < 10, p.id);
    assert.equal(captionsSrt(p).split("-->").length - 1, p.beats.length);
  }
  assert.equal(Object.keys(PLATFORMS).length, 5);
});
