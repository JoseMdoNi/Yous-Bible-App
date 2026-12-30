// Se il database o il server degli accessi non risponde, non si aspetta all'infinito:
// dopo il tempo massimo la richiesta si interrompe e la pagina mostra "Riprova".

export const MAX_WAIT_MS = 8000;

type Fetch = typeof fetch;

export function withTimeout(baseFetch: Fetch = fetch, ms: number = MAX_WAIT_MS): Fetch {
  return async (input, init) => {
    const limit = AbortSignal.timeout(ms);
    try {
      return await baseFetch(input, { ...init, signal: init?.signal ? AbortSignal.any([init.signal, limit]) : limit });
    } catch (e) {
      // "AbortError": la libreria non ricomincia da capo altre tre volte
      if (limit.aborted) throw new DOMException("tempo scaduto", "AbortError");
      throw e;
    }
  };
}

/** Il risultato se arriva in tempo, altrimenti null (il rinnovo della sessione riprova da solo per 30 secondi). */
export async function within<T>(work: Promise<T>, ms: number = MAX_WAIT_MS): Promise<T | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([work, new Promise<null>((resolve) => { timer = setTimeout(() => resolve(null), ms); })]);
  } finally {
    clearTimeout(timer);
  }
}
