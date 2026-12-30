import { describe, expect, it } from "vitest";
import { allRows, fewAtATime } from "./in-blocks";

describe("leggere tutto a blocchi", () => {
  it.each([0, 999, 1000, 1001, 3500])("arrivano tutte le righe (%i), senza doppioni", async (total) => {
    const db = Array.from({ length: total }, (_, i) => i);
    expect(await allRows(async (from, to) => db.slice(from, Math.min(to + 1, from + 1000)))).toEqual(db);
  });
  it("fa tutti i lavori, mai più del limite insieme", async () => {
    let now = 0, max = 0; const done: number[] = [];
    await fewAtATime(Array.from({ length: 55 }, (_, i) => i), async (i) => {
      max = Math.max(max, ++now); await Promise.resolve(); now--; done.push(i);
    }, 7);
    expect(done.sort((a, b) => a - b)).toHaveLength(55);
    expect(max).toBeLessThanOrEqual(7);
  });
});
