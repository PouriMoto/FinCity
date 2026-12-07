// Curriculum outline (owner's plan). `slug` matches src/content/docs/{lang}/learn/<path>/<slug>.mdx when the lesson exists.
export type Topic = { slug: string; fa: string; en: string };
export type PathId = 'resilience' | 'investing' | 'life-design';

export const PATHS: Record<PathId, { fa: string; en: string; descFa: string; descEn: string; topics: Topic[] }> = {
	resilience: {
		fa: 'تاب‌آوری مالی', en: 'Financial Resilience',
		descFa: 'اول زندگی مالی‌ات را در برابر شوک‌ها محکم کن.', descEn: 'First make your financial life hold up against shocks.',
		topics: [
			{ slug: 'behavior', fa: 'شناخت رفتار و نگرش مالی', en: 'Money behaviour and attitudes' },
			{ slug: 'cashflow', fa: 'درآمد، هزینه و جریان نقدی', en: 'Income, spending and cash flow' },
			{ slug: 'budgeting', fa: 'بودجه‌بندی و کنترل هزینه', en: 'Budgeting and spending control' },
			{ slug: 'emergency-fund', fa: 'صندوق اضطراری (ریسک‌های کوچک)', en: 'Emergency fund (small risks)' },
			{ slug: 'debt', fa: 'بدهی و مدیریت تعهدات', en: 'Debt and obligations' },
			{ slug: 'insurance', fa: 'بیمه و مدیریت ریسک (ریسک‌های بزرگ)', en: 'Insurance and risk (big risks)' },
			{ slug: 'income-shock', fa: 'مقابله با شوک درآمدی', en: 'Coping with income shocks' },
			{ slug: 'resilience-system', fa: 'طراحی سیستم تاب‌آوری مالی شخصی', en: 'Designing your personal resilience system' },
			{ slug: 'job-income', fa: 'شغل و میزان درآمدزایی', en: 'Your job and earning power' },
			{ slug: 'side-income', fa: 'اصول و برنامه شغل دوم یا درآمد جانبی', en: 'A second job or side income' },
			{ slug: 'job-return', fa: 'بازگشت به شغل یا تغییر شغل', en: 'Returning to work or changing jobs' },
		],
	},
	investing: {
		fa: 'سواد سرمایه‌گذاری', en: 'Investment Literacy',
		descFa: 'بعد از تاب‌آوری، منطق بازده و ریسک را یاد بگیر.', descEn: 'After resilience, learn the logic of return and risk.',
		topics: [
			{ slug: 'return-risk', fa: 'مفهوم بازده و ریسک', en: 'Return and risk' },
			{ slug: 'inflation', fa: 'تورم و قدرت خرید', en: 'Inflation and purchasing power' },
			{ slug: 'time-value', fa: 'ارزش زمانی پول', en: 'Time value of money' },
			{ slug: 'assets-markets', fa: 'دارایی‌ها و بازارها', en: 'Assets and markets' },
			{ slug: 'diversification', fa: 'تنوع‌بخشی', en: 'Diversification' },
			{ slug: 'horizon-allocation', fa: 'افق زمانی و تخصیص دارایی', en: 'Time horizon and allocation' },
			{ slug: 'psychology', fa: 'روان‌شناسی سرمایه‌گذاری', en: 'Investor psychology' },
			{ slug: 'decision-framework', fa: 'چارچوب تصمیم‌گیری سرمایه‌گذاری', en: 'An investment decision framework' },
		],
	},
	'life-design': {
		fa: 'طراحی زندگی مالی', en: 'Financial Life Design',
		descFa: 'تصمیم‌های بزرگ و برنامه‌ی بلندمدت.', descEn: 'Big decisions and the long-term plan.',
		topics: [
			{ slug: 'long-term-goals', fa: 'اهداف بلندمدت', en: 'Long-term goals' },
			{ slug: 'big-decisions', fa: 'تصمیم‌های بزرگ زندگی', en: 'Big life decisions' },
			{ slug: 'family-planning', fa: 'برنامه‌ریزی مالی خانواده', en: 'Family financial planning' },
			{ slug: 'review-system', fa: 'بازبینی و بهبود سیستم مالی شخصی', en: 'Reviewing and improving your system' },
		],
	},
};
