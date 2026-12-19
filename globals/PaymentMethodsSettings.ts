import type { GlobalConfig } from 'payload'

// One row per PaymentMethodOption value (app/checkout/actions.ts). The checkout page reads this
// global fresh on every load via getPaymentMethodSettings(), so a save here takes effect
// immediately — no redeploy, no cache to bust. Order here is display order on /checkout.
const METHOD_DEFAULTS: Array<{ method: string; enabled: boolean; label: string; description: string }> = [
  { method: 'axiomonepay', enabled: true, label: 'Card', description: 'Pay by card now — secure checkout, no account needed' },
  { method: 'zelle', enabled: false, label: 'Zelle', description: 'Direct payment with instant confirmation' },
  { method: 'venmo', enabled: false, label: 'Venmo', description: 'Pay via Venmo' },
  { method: 'cashapp', enabled: false, label: 'Cash App', description: 'Pay via Cash App' },
  { method: 'amex', enabled: false, label: 'Amex', description: 'Pay with American Express' },
  { method: 'circoflows', enabled: false, label: 'Circoflows', description: 'Pay via Circoflows' },
  { method: 'stripe_link', enabled: false, label: 'Stripe', description: "We'll email or text a secure Stripe payment link" },
  { method: 'stripe', enabled: false, label: 'Stripe', description: 'Pay by card' },
]
const METHOD_VALUES = METHOD_DEFAULTS.map((m) => m.method)

export const PaymentMethodsSettings: GlobalConfig = {
  slug: 'payment-methods-settings',
  admin: { group: 'Store' },
  access: {
    read: () => true,
    update: ({ req: { user } }) => !!user && ['admin', 'staff'].includes(user.role as string),
  },
  fields: [
    {
      name: 'methods',
      type: 'array',
      admin: {
        description:
          'One row per supported payment method. Drag to reorder — this is the order customers see them in at checkout. Removing a row here has no effect; a method is only hidden by unchecking "Enabled". The method identifier itself (used in code) cannot be changed from here.',
        components: {
          RowLabel: '/components/admin/PaymentMethodRowLabel#default',
        },
      },
      defaultValue: METHOD_DEFAULTS,
      fields: [
        {
          name: 'method',
          type: 'select',
          required: true,
          options: METHOD_VALUES,
          admin: {
            description: 'Internal identifier. Must match a PaymentMethodOption value in the checkout code.',
          },
        },
        {
          name: 'enabled',
          type: 'checkbox',
          defaultValue: false,
          admin: { description: 'Show this payment method at checkout.' },
        },
        {
          name: 'label',
          type: 'text',
          required: true,
          admin: { description: 'Short name shown at checkout, e.g. "Card".' },
        },
        {
          name: 'description',
          type: 'text',
          admin: { description: 'One-line helper text shown under the label, e.g. "Pay by card now".' },
        },
      ],
    },
  ],
}
