// Client-side helpers: anonymous id, local store, event tracking.
// Backend contract (implemented in session S4) is in docs/ai/CONTRACTS.md
export const API = (import.meta.env.PUBLIC_FC_API as string | undefined) || '';
const K = { aid: 'fc:aid', q: 'fc:queue' };

export function getAid(): string {
	try {
		let id = localStorage.getItem(K.aid);
		if (!id) {
			id = 'a_' + crypto.randomUUID().replace(/-/g, '').slice(0, 20);
			localStorage.setItem(K.aid, id);
		}
		return id;
	} catch { return 'a_noop'; }
}

export function load<T>(key: string, fallback: T): T {
	try { const v = localStorage.getItem('fc:' + key); return v ? (JSON.parse(v) as T) : fallback; }
	catch { return fallback; }
}
export function save(key: string, value: unknown) {
	try { localStorage.setItem('fc:' + key, JSON.stringify(value)); } catch { /* storage full or blocked */ }
}

type Ev = { e: string; d?: Record<string, unknown>; t: number; p: string };

export function track(e: string, d?: Record<string, unknown>) {
	const ev: Ev = { e, d, t: Date.now(), p: location.pathname };
	const q = load<Ev[]>('queue', []);
	q.push(ev);
	save('queue', q.slice(-200));
	scheduleFlush();
}

let timer: number | undefined;
function scheduleFlush() {
	if (!API) return; // local-only mode: events stay in the queue
	window.clearTimeout(timer);
	timer = window.setTimeout(flush, 2500);
}
export function flush() {
	if (!API) return;
	const q = load<Ev[]>('queue', []);
	if (!q.length) return;
	save('queue', []); // optimistic: restored below if the request fails
	// fetch+keepalive (not sendBeacon): beacons use credentials mode 'include', which wildcard CORS rejects
	fetch(API + '/fc/events', {
		method: 'POST', headers: { 'content-type': 'application/json' }, credentials: 'omit', keepalive: true,
		body: JSON.stringify({ aid: getAid(), events: q }),
	}).then((r) => { if (!r.ok && r.status >= 500) throw new Error('retry'); })
		.catch(() => save('queue', [...q, ...load<Ev[]>('queue', [])].slice(-200)));
}
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

export function authHeader(): Record<string, string> {
	const a = load<{ token: string } | null>('auth', null);
	return a?.token ? { Authorization: a.token } : {};
}

/** Save a result (ask / mission / lesson) to the server. Local state is kept by the caller. */
export function recordResult(kind: 'ask' | 'mission' | 'lesson' | 'think', ref: string, data: unknown) {
	if (!API) return;
	fetch(`${API}/fc/result`, {
		method: 'POST', headers: { 'content-type': 'application/json', ...authHeader() },
		body: JSON.stringify({ aid: getAid(), kind, ref, data }), keepalive: true,
	}).catch(() => {});
}

export async function askStats(id: string): Promise<{ n: number; counts: number[] } | null> {
	if (!API) return null;
	try {
		const r = await fetch(`${API}/fc/ask/${encodeURIComponent(id)}`);
		return r.ok ? await r.json() : null;
	} catch { return null; }
}
export async function postChoice(id: string, choice: number): Promise<void> {
	if (!API) return;
	await fetch(`${API}/fc/ask/${encodeURIComponent(id)}`, {
		method: 'POST', headers: { 'content-type': 'application/json', ...authHeader() },
		body: JSON.stringify({ aid: getAid(), choice }), keepalive: true,
	}).catch(() => {});
}

export const MIN_VOTES = 30; // below this, percentages are not shown
