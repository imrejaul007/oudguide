import { PUBLIC_FIELDS } from '../../../../packages/contracts/src/rfq-public-schema.ts';

export function queryText(value: unknown, maxLength = 200): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

/** Preserve a CTA's context while using the wizard's actual option values. */
export function initialRfqValues(context: {
  family?: string;
  destination?: string;
  quantity?: string;
  supplier?: string;
  samples?: string;
}): Record<string, string | number> {
  const family = queryText(context.family, 60);
  const knownFamily = PUBLIC_FIELDS.product_family.options.find(
    (option) => option.value.toLowerCase() === family.toLowerCase()
  )?.value;
  return {
    request_mode: context.supplier ? 'selected_supplier' : 'matching',
    selected_supplier_id: context.supplier ?? '',
    max_recipient_cap: 3,
    product_family: knownFamily ?? (family ? 'not sure' : ''),
    product_trade_name: family && !knownFamily ? family : '',
    destination_country: queryText(context.destination),
    quantity: queryText(context.quantity),
    ...(context.samples === 'yes' ? { samples_requested: 'yes' } : {}),
  };
}

export function detailedRfqHref(locale: string, context: {
  family?: string;
  destination?: string;
  quantity?: string;
  supplier?: string;
  samples?: string;
}): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(context)) {
    if (value) params.set(key, value);
  }
  const query = params.toString();
  return `/${locale === 'ar' ? 'ar' : 'en'}/rfq${query ? `?${query}` : ''}`;
}
