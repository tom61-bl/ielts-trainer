import assert from "node:assert/strict";
import test from "node:test";
import { publicPath, versionedPath } from "../lib/content.ts";
import { storageKeys } from "../lib/storage.ts";

test("storageKeys keeps stable ielts: namespace contract", () => {
  assert.equal(storageKeys.progress("qingjuan-a1"), "ielts:progress:qingjuan-a1");
  assert.equal(storageKeys.ink("qingjuan-a1"), "ielts:ink:qingjuan-a1");
  assert.equal(storageKeys.writing("task-1"), "ielts:writing:task-1");
  assert.equal(storageKeys.wordbook, "ielts:wordbook");
  assert.equal(storageKeys.prefs, "ielts:prefs");
});

test("versionedPath formats content-addressed asset URLs", () => {
  assert.equal(
    versionedPath("qingjuan-a1", "2fea19fa5b25878b4476eb43c18df3bf", "pdf", 1),
    "/samples/qingjuan-a1/2fea19fa5b25878b4476eb43c18df3bf.pdf?v=1",
  );
});

test("publicPath prefixes subpath idempotently and skips external URLs", () => {
  const prev = process.env.NEXT_PUBLIC_BASE_PATH;
  try {
    process.env.NEXT_PUBLIC_BASE_PATH = "/ielts-trainer";
    assert.equal(publicPath("/icon-192.png"), "/ielts-trainer/icon-192.png");
    assert.equal(publicPath("/ielts-trainer/icon-192.png"), "/ielts-trainer/icon-192.png");
    assert.equal(publicPath("https://example.com/a.pdf"), "https://example.com/a.pdf");
    assert.equal(publicPath("blob:https://example.com/123"), "blob:https://example.com/123");
    process.env.NEXT_PUBLIC_BASE_PATH = "";
    assert.equal(publicPath("/icon-192.png"), "/icon-192.png");
  } finally {
    if (prev === undefined) delete process.env.NEXT_PUBLIC_BASE_PATH;
    else process.env.NEXT_PUBLIC_BASE_PATH = prev;
  }
});
