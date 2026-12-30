/** Il database dà al massimo 1000 righe per volta: qui si leggono tutte, un blocco dopo l'altro. */
export async function allRows<T>(page: (from: number, to: number) => PromiseLike<T[]>, size = 1000): Promise<T[]> {
  const rows: T[] = [];
  for (;;) {
    const block = await page(rows.length, rows.length + size - 1);
    rows.push(...block);
    if (block.length < size) return rows;
  }
}

/** Fa un lavoro per ogni elemento, pochi alla volta, per non riempire il database di richieste. */
export async function fewAtATime<T>(items: T[], work: (item: T) => Promise<void>, lanes = 20): Promise<void> {
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(lanes, items.length) }, async () => {
    while (next < items.length) await work(items[next++]);
  }));
}
