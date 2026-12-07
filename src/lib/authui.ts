// Auth dialog (login / sign-up). Labels come from data-labels on the trigger (see i18n.labelsFor).
import { API } from './fc';
import { register, login } from './auth';

type L = Record<string, string>;
let dlg: HTMLDialogElement | null = null;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

export function openAuth(L: L, mode: 'login' | 'register' = 'register') {
	if (!dlg) {
		dlg = document.createElement('dialog');
		dlg.className = 'fc-auth';
		dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg!.close(); });
		document.body.appendChild(dlg);
	}
	render(L, mode);
	dlg.showModal();
}

function render(L: L, mode: 'login' | 'register') {
	const reg = mode === 'register';
	dlg!.innerHTML = `<form class="fc-auth-form" novalidate>
		<h3>${esc(reg ? L.register : L.login)}</h3>
		${reg ? `<input name="name" autocomplete="name" placeholder="${esc(L.name)}">` : ''}
		<input name="email" type="email" autocomplete="email" dir="ltr" required placeholder="${esc(L.email)}">
		<input name="password" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" dir="ltr" minlength="8" required placeholder="${esc(L.password)}">
		<p class="err" role="alert" hidden></p>
		<button class="fc-btn" type="submit">${esc(reg ? L.register : L.login)}</button>
		<button class="fc-link" type="button" data-switch>${esc(reg ? L.haveAccount : L.noAccount)}</button>
	</form>`;
	const form = dlg!.querySelector('form')!;
	const err = form.querySelector<HTMLElement>('.err')!;
	form.querySelector('[data-switch]')!.addEventListener('click', () => render(L, reg ? 'login' : 'register'));
	form.addEventListener('submit', async (e) => {
		e.preventDefault();
		const fd = new FormData(form);
		const email = String(fd.get('email') || '').trim();
		const pw = String(fd.get('password') || '');
		const fail = (m: string) => { err.textContent = m; err.hidden = false; };
		if (!API) return fail(L.offline);
		if (!email || pw.length < 8) return fail(reg ? L.errExists : L.errCred);
		const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
		btn.disabled = true;
		const r = reg ? await register(email, pw, String(fd.get('name') || '').trim()) : await login(email, pw);
		btn.disabled = false;
		if (r === 'ok') dlg!.close();
		else fail(r === 'net' ? L.errNet : reg ? L.errExists : L.errCred);
	});
}
