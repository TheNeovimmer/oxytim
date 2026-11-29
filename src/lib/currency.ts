export const currencies = [
	{ code: 'TND', label: 'Dinar tunisien', unit: 'TND' },
	{ code: 'EUR', label: 'Euro', unit: '€' },
	{ code: 'USD', label: 'Dollar américain', unit: '$' }
] as const;

export type Currency = (typeof currencies)[number]['code'];

export function isCurrency(value: unknown): value is Currency {
	return typeof value === 'string' && currencies.some((item) => item.code === value);
}

export function currencyUnit(currency: Currency): string {
	return currencies.find((item) => item.code === currency)?.unit ?? 'TND';
}

function formatAmount(amount: number): string {
	return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(amount);
}

export function salaryLabel(min: number | null, max: number | null, currency: Currency): string {
	const unit = currencyUnit(currency);
	if (min === null && max === null) return '—';
	if (min === null) return `jusqu’à ${formatAmount(max ?? 0)} ${unit} / mois`;
	if (max === null) return `à partir de ${formatAmount(min)} ${unit} / mois`;
	return `${formatAmount(min)}–${formatAmount(max)} ${unit} / mois`;
}
