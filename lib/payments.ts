// lib/payments.ts — Payment & Escrow integration (Stripe & BaridiMob / CCP)
import { eurToDzd, formatEur, formatDzd } from './currency';

export interface PaymentIntentRequest {
  renovationId: string;
  clientId: string;
  amountEur: number;
  milestoneTitle: string;
}

export interface BaridiMobPayoutOrder {
  orderId: string;
  recipientName: string;
  recipientPhone: string;
  ripNumber: string; // 20-digit Algerian BaridiMob RIP
  amountDzd: number;
  equivalentEur: number;
  purpose: string;
  status: 'pending' | 'processing' | 'settled' | 'rejected';
  referenceNumber?: string;
  transferredAt?: string;
}

export interface CcpTransferReceipt {
  receiptId: string;
  ccpAccount: string;
  keyCcp: string;
  beneficiaryName: string;
  stampDate: string;
  amountDzd: number;
  proofDocumentUrl: string;
}

/**
 * Creates a Stripe Checkout or PaymentIntent payload for funding DiarEscrow™ milestones
 */
export async function createEscrowDeposit(req: PaymentIntentRequest) {
  const stripeSecret = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecret) {
    // Fallback simulated session for demo/staging
    return {
      clientSecret: `pi_mock_${Date.now()}_secret_${Math.random().toString(36).substring(7)}`,
      amountEur: req.amountEur,
      amountDzd: eurToDzd(req.amountEur),
      status: 'requires_payment_method',
    };
  }

  // Real Stripe PaymentIntent
  const response = await fetch('https://api.stripe.com/v1/payment_intents', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${stripeSecret}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      amount: Math.round(req.amountEur * 100).toString(),
      currency: 'eur',
      'metadata[renovation_id]': req.renovationId,
      'metadata[client_id]': req.clientId,
      'metadata[milestone]': req.milestoneTitle,
      description: `DiarEscrow™ Milestone Funding: ${req.milestoneTitle}`,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Stripe error: ${errorData.error?.message || 'Payment intent creation failed'}`);
  }

  const data = await response.json();
  return {
    clientSecret: data.client_secret,
    amountEur: req.amountEur,
    amountDzd: eurToDzd(req.amountEur),
    status: data.status,
  };
}

export interface CheckoutSessionRequest extends PaymentIntentRequest {
  successUrl: string;
  cancelUrl: string;
  customerEmail?: string;
}

/**
 * Creates a Stripe Checkout Session for funding a DiarEscrow™ milestone.
 */
export async function createEscrowCheckoutSession(req: CheckoutSessionRequest) {
  const stripeSecret = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecret) {
    throw new Error('STRIPE_SECRET_KEY is not configured');
  }

  const params = new URLSearchParams({
    mode: 'payment',
    success_url: req.successUrl,
    cancel_url: req.cancelUrl,
    'line_items[0][price_data][currency]': 'eur',
    'line_items[0][price_data][unit_amount]': Math.round(req.amountEur * 100).toString(),
    'line_items[0][price_data][product_data][name]': `DiarEscrow™ — ${req.milestoneTitle}`,
    'line_items[0][quantity]': '1',
    'metadata[renovation_id]': req.renovationId,
    'metadata[client_id]': req.clientId,
    'metadata[milestone]': req.milestoneTitle,
  });
  if (req.customerEmail) params.set('customer_email', req.customerEmail);

  const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${stripeSecret}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(`Stripe error: ${errorData.error?.message || 'Checkout session creation failed'}`);
  }

  const data = await response.json();
  return {
    sessionId: data.id as string,
    url: data.url as string,
  };
}

/**
 * Generates an automated payout dispatch for local Algerian partners via BaridiMob RIP or CCP
 */
export function generateBaridiMobPayoutPayload(
  partner: { fullName: string; phone: string; rip: string },
  amountEur: number,
  workDescription: string
): BaridiMobPayoutOrder {
  const amountDzd = eurToDzd(amountEur);
  const orderId = `BM-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

  return {
    orderId,
    recipientName: partner.fullName,
    recipientPhone: partner.phone,
    ripNumber: partner.rip,
    amountDzd,
    equivalentEur: amountEur,
    purpose: `Règlement DiarCare: ${workDescription}`,
    status: 'pending',
  };
}

/**
 * Formats Algerian 20-digit RIP into readable grouped chunks: 007 99999 0012345678 99
 */
export function formatRipNumber(rip: string): string {
  const clean = rip.replace(/\s+/g, '');
  if (clean.length !== 20) return rip;
  return `${clean.slice(0, 3)} ${clean.slice(3, 8)} ${clean.slice(8, 18)} ${clean.slice(18, 20)}`;
}
