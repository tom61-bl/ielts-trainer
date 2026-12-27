import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { isContentAddressed } from "../lib/content.ts";

const papers = JSON.parse(readFileSync(new URL("../data/papers.json", import.meta.url), "utf8"));
const writingTasks = JSON.parse(readFileSync(new URL("../data/writing.json", import.meta.url), "utf8"));
const writingKeys = JSON.parse(readFileSync(new URL("../data/keys/writing.json", import.meta.url), "utf8"));
const glossary = JSON.parse(readFileSync(new URL("../data/glossary.json", import.meta.url), "utf8"));
const manifest = JSON.parse(readFileSync(new URL("../public/manifest.json", import.meta.url), "utf8"));

function publicAssetPath(url: string) {
  return new URL(`../public${url.split("?")[0]}`, import.meta.url);
}

test("three original papers are content addressed and backed by local assets", () => {
  assert.equal(papers.length, 3);
  for (const paper of papers) {
    assert.equal(paper.source, "original-mock");
    assert.equal(paper.visibility, "public");
    assert.ok(isContentAddressed(paper.pdfUrl));
    assert.ok(paper.audioUrl && isContentAddressed(paper.audioUrl));
    assert.ok(existsSync(publicAssetPath(paper.pdfUrl)), `missing PDF for ${paper.id}`);
    assert.ok(existsSync(publicAssetPath(paper.audioUrl)), `missing audio for ${paper.id}`);
    assert.ok(existsSync(publicAssetPath(paper.thumbnailUrl)), `missing thumbnail for ${paper.id}`);

    const questions = JSON.parse(
      readFileSync(new URL(`../data/questions/${paper.id}.json`, import.meta.url), "utf8"),
    );
    const listening = questions.filter((item: { skill: string }) => item.skill === "listening");
    const reading = questions.filter((item: { skill: string }) => item.skill === "reading");
    assert.equal(listening.length, 40);
    assert.equal(reading.length, 40);
    assert.ok(listening.every((item: { audioAnchor?: number; page: number }) => item.page > 0 && item.audioAnchor != null));
    assert.equal(
      questions.some((item: { answer?: string }) => "answer" in item),
      false,
    );

    const keys = JSON.parse(
      readFileSync(new URL(`../data/keys/${paper.id}.json`, import.meta.url), "utf8"),
    ) as { id: string; answer: string; explanation: string }[];
    const keyMap = new Map(keys.map((row) => [row.id, row]));
    for (const q of questions as { id: string }[]) {
      const key = keyMap.get(q.id);
      assert.ok(key, `missing answer key for ${q.id}`);
      assert.ok(key.answer.trim().length > 0, `empty answer for ${q.id}`);
      assert.ok(key.explanation.trim().length > 0, `empty explanation for ${q.id}`);
    }
  }
});

test("every writing task has a non-empty model essay sample", () => {
  assert.ok(writingTasks.length >= 2);
  const sampleMap = new Map(
    (writingKeys as { id: string; sample: string }[]).map((row) => [row.id, row.sample]),
  );
  for (const task of writingTasks as { id: string; minWords: number; prompt: string }[]) {
    assert.ok(task.minWords >= 150);
    assert.ok(task.prompt.trim().length > 20);
    const sample = sampleMap.get(task.id);
    assert.ok(sample && sample.trim().length > 100, `missing writing sample for ${task.id}`);
  }
});

test("glossary entries have non-empty meanings", () => {
  const entries = Object.entries(glossary as Record<string, { ipa?: string; zh?: string }>);
  assert.ok(entries.length > 50);
  for (const [word, entry] of entries) {
    assert.ok(word.trim().length > 0);
    assert.ok(typeof entry.zh === "string" && entry.zh.trim().length > 0, `empty meaning for ${word}`);
  }
});

test("PWA manifest declares valid name and icons", () => {
  assert.ok(typeof manifest.name === "string" && manifest.name.length > 0);
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  for (const icon of manifest.icons as { src: string }[]) {
    assert.ok(existsSync(publicAssetPath(icon.src)), `missing manifest icon ${icon.src}`);
  }
});
