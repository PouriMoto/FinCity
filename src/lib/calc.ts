// Calculator definitions shared by Calc.astro (render fields) and its client script (compute).
export type Lang = 'fa' | 'en';
type Field = { k: string; fa: string; en: string; v: number; min?: number; max?: number };
export type Kind = 'fund' | 'inflation' | 'rate' | 'sinking' | 'buckets' | 'fundplan' | 'debtratio';

export const CALCS: Record<Kind, Field[]> = {
	fund: [
		{ k: 'cost', fa: 'هزینه ضروری ماهانه', en: 'Essential monthly cost', v: 20 },
		{ k: 'months', fa: 'ماه‌های پوشش', en: 'Months of cover', v: 3, min: 1, max: 24 },
	],
	inflation: [
		{ k: 'amount', fa: 'مبلغ امروز', en: 'Amount today', v: 100 },
		{ k: 'rate', fa: 'تورم سالانه (٪)', en: 'Annual inflation (%)', v: 30, max: 500 },
		{ k: 'years', fa: 'سال', en: 'Years', v: 3, min: 1, max: 40 },
	],
	rate: [
		{ k: 'income', fa: 'درآمد ماهانه', en: 'Monthly income', v: 30 },
		{ k: 'spending', fa: 'کل هزینه ماهانه', en: 'Total monthly spending', v: 26 },
	],
	sinking: [
		{ k: 'yearly', fa: 'جمع هزینه‌های دوره‌ای سالانه', en: 'Yearly total of irregular costs', v: 36 },
	],
	buckets: [
		{ k: 'income', fa: 'درآمد ماهانه', en: 'Monthly income', v: 30 },
		{ k: 'needs', fa: 'سهم ضروری (٪)', en: 'Essential share (%)', v: 60, max: 100 },
		{ k: 'wants', fa: 'سهم منعطف (٪)', en: 'Flexible share (%)', v: 20, max: 100 },
	],
	fundplan: [
		{ k: 'target', fa: 'هدف صندوق', en: 'Fund target', v: 60 },
		{ k: 'current', fa: 'موجودی فعلی', en: 'Current balance', v: 6 },
		{ k: 'monthly', fa: 'واریز ماهانه', en: 'Monthly deposit', v: 3 },
	],
	debtratio: [
		{ k: 'income', fa: 'درآمد ماهانه', en: 'Monthly income', v: 30 },
		{ k: 'debts', fa: 'جمع اقساط و تعهدات ماهانه', en: 'Total monthly debt payments', v: 3.7 },
	],
};

export function compute(kind: Kind, v: Record<string, number>, lang: Lang, fmt: (n: number) => string): string[] {
	const fa = lang === 'fa';
	switch (kind) {
		case 'fund':
			return [`${fa ? 'هدف صندوق' : 'Fund target'}: ${fmt(v.cost * v.months)}`];
		case 'inflation': {
			const f = Math.pow(1 + v.rate / 100, v.years);
			return [`${fa ? 'برای خرید همان چیز لازم است' : 'Buying the same thing then needs'}: ${fmt(v.amount * f)}`,
				`${fa ? 'قدرت خرید مبلغ امروز می‌شود' : 'Purchasing power of today’s amount becomes'}: ${fmt(v.amount / f)}`];
		}
		case 'rate': {
			const left = v.income - v.spending;
			const r = v.income > 0 ? (left / v.income) * 100 : 0;
			return [`${fa ? 'باقی‌مانده ماهانه' : 'Left each month'}: ${fmt(left)}`, `${fa ? 'نرخ پس‌انداز' : 'Savings rate'}: ${fmt(r)}٪`];
		}
		case 'sinking':
			return [`${fa ? 'هر ماه کنار بگذار' : 'Set aside each month'}: ${fmt(v.yearly / 12)}`];
		case 'buckets': {
			const fut = 100 - v.needs - v.wants;
			if (fut < 0) return [fa ? 'جمع سهم‌ها از ۱۰۰٪ بیشتر است؛ سهم‌ها را کم کن.' : 'Shares add up to more than 100%. Reduce them.'];
			const a = (p: number) => fmt((v.income * p) / 100);
			return [`${fa ? 'ضروری' : 'Essential'}: ${a(v.needs)}`, `${fa ? 'منعطف' : 'Flexible'}: ${a(v.wants)}`, `${fa ? 'آینده' : 'Future'}: ${a(fut)} (${fmt(fut)}٪)`];
		}
		case 'fundplan': {
			const gap = Math.max(0, v.target - v.current);
			if (gap === 0) return [fa ? 'به هدف رسیده‌ای.' : 'You have reached the target.'];
			if (v.monthly <= 0) return [fa ? 'برای محاسبه، واریز ماهانه را وارد کن.' : 'Enter a monthly deposit to calculate.'];
			const m = Math.ceil(gap / v.monthly);
			return [`${fa ? 'ماه تا رسیدن به هدف' : 'Months to reach the target'}: ${fmt(m)}`, `${fa ? 'حدود' : 'About'} ${fmt(m / 12)} ${fa ? 'سال' : 'years'}`];
		}
		case 'debtratio': {
			const r = v.income > 0 ? (v.debts / v.income) * 100 : 0;
			const zone = r < 20 ? (fa ? 'منطقه راحت' : 'Comfortable zone') : r <= 35 ? (fa ? 'منطقه احتیاط' : 'Caution zone') : (fa ? 'منطقه خطر' : 'Danger zone');
			return [`${fa ? 'نسبت اقساط به درآمد' : 'Debt payments to income'}: ${fmt(r)}٪`, zone];
		}
	}
}
