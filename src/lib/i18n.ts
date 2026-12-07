// Tiny dictionary for component labels. Add a key in BOTH languages.
type Dict = Record<string, string>;
const fa: Dict = {
	myth: 'افسانه', story: 'داستان', example: 'مثال', formula: 'فرمول',
	warning: 'مراقب باش', tip: 'نکته', teacher: 'معلم', student: 'دانش‌آموز',
	answer: 'پاسخ بده', check: 'بررسی', correct: 'درست!', wrong: 'نه دقیقاً',
	others: 'درصد انتخاب دیگران', votes: 'رأی', yourThought: 'اول خودت فکر کن…',
	reveal: 'پاسخ معلم را ببین', saved: 'ذخیره شد روی همین دستگاه',
	tapReveal: 'لمس کن تا دیده شود', mission: 'مأموریت', done: 'انجام شد',
	studio: 'تمرینش را در استودیو انجام بده', close: 'بستن',
	account: 'حساب', login: 'ورود', register: 'ثبت‌نام', logout: 'خروج', email: 'ایمیل',
	password: 'رمز عبور (حداقل ۸ کاراکتر)', name: 'نام (اختیاری)', myResults: 'نتایج من',
	lockedTitle: 'ادامه‌ی این درس برای اعضاست', lockedText: 'با ثبت‌نام رایگان، بقیه‌ی درس باز می‌شود و نتایجت روی همه دستگاه‌ها می‌ماند.',
	haveAccount: 'حساب داری؟ وارد شو', noAccount: 'حساب نداری؟ ثبت‌نام کن',
	errCred: 'ایمیل یا رمز اشتباه است', errExists: 'این ایمیل قبلاً ثبت شده یا رمز کوتاه است', errNet: 'اتصال به سرور برقرار نشد',
	offline: 'سرویس حساب کاربری هنوز فعال نیست', member: 'اعضا',
	lessonsDone: 'درس‌های تمام‌شده', missionsDone: 'مأموریت‌های کامل', quizCorrect: 'پاسخ درست', answered: 'سؤال پاسخ‌داده',
	worksheet: 'دانلود کاربرگ', calcCost: 'هزینه ضروری ماهانه', calcMonths: 'ماه‌های پوشش', calcTarget: 'هدف صندوق',
	calcAmount: 'مبلغ امروز', calcRate: 'تورم سالانه (٪)', calcYears: 'سال', calcFuture: 'برای خرید همان چیز لازم است', calcPower: 'قدرت خرید مبلغ امروز می‌شود',
	calcNote: 'عددها فقط برای تمرین‌اند، نه پیش‌بینی.', highlight: 'هایلایت', notes: 'یادداشت‌های من', noNotes: 'هنوز چیزی هایلایت نکرده‌ای. در درس‌ها متن را انتخاب کن.', remove: 'حذف', flip: 'بچرخان',
	loginForSave: 'برای نگهداری نتایج روی همه دستگاه‌ها ثبت‌نام کن.', empty: 'هنوز نتیجه‌ای ثبت نشده.', hello: 'سلام', close2: 'بستن',
};
const en: Dict = {
	myth: 'Myth', story: 'Story', example: 'Example', formula: 'Formula',
	warning: 'Watch out', tip: 'Tip', teacher: 'Teacher', student: 'Student',
	answer: 'Answer', check: 'Check', correct: 'Correct!', wrong: 'Not quite',
	others: 'What others chose', votes: 'votes', yourThought: 'Think first…',
	reveal: "Show the teacher's answer", saved: 'Saved on this device',
	tapReveal: 'Tap to reveal', mission: 'Mission', done: 'Done',
	studio: 'Practice it in the Studio', close: 'Close',
	account: 'Account', login: 'Log in', register: 'Sign up', logout: 'Log out', email: 'Email',
	password: 'Password (min 8 characters)', name: 'Name (optional)', myResults: 'My results',
	lockedTitle: 'The rest of this lesson is for members', lockedText: 'Sign up for free to unlock it and keep your results on every device.',
	haveAccount: 'Have an account? Log in', noAccount: 'No account? Sign up',
	errCred: 'Wrong email or password', errExists: 'Email already registered, or password too short', errNet: 'Could not reach the server',
	offline: 'Accounts are not enabled yet', member: 'Members',
	lessonsDone: 'Lessons completed', missionsDone: 'Missions completed', quizCorrect: 'Correct answers', answered: 'Questions answered',
	worksheet: 'Download worksheet', calcCost: 'Essential monthly cost', calcMonths: 'Months of cover', calcTarget: 'Fund target',
	calcAmount: 'Amount today', calcRate: 'Annual inflation (%)', calcYears: 'Years', calcFuture: 'Buying the same thing then needs', calcPower: 'Purchasing power of today’s amount becomes',
	calcNote: 'Numbers are for practice, not a forecast.', highlight: 'Highlight', notes: 'My notes', noNotes: 'Nothing highlighted yet. Select text inside a lesson.', remove: 'Remove', flip: 'Flip',
	loginForSave: 'Sign up to keep your results on every device.', empty: 'No results yet.', hello: 'Hello', close2: 'Close',
};
export function t(locale: string | undefined, key: string): string {
	return ((locale === 'en' ? en : fa)[key]) ?? key;
}

export function locOf(url: URL, current?: string): string {
	return current ?? (url.pathname.startsWith('/en') ? 'en' : 'fa');
}

export function labelsFor(locale: string, keys: string[]): string {
	return JSON.stringify(Object.fromEntries(keys.map((k) => [k, t(locale, k)])));
}
