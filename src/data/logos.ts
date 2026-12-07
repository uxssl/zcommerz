/** Partner logos extracted from the product-team file. `ar` = width / height. */
export const logos = {
  bkash: { src: '/assets/logos/bk.png', ar: 1.075, name: 'bKash' },
  daraz: { src: '/assets/logos/dz.png', ar: 3.2927, name: 'Daraz' },
  ecourier: { src: '/assets/logos/ec.webp', ar: 5.7812, name: 'eCourier' },
  facebook: { src: '/assets/logos/fb.svg', ar: 1, name: 'Facebook' },
  whatsapp: { src: '/assets/logos/wa.svg', ar: 1, name: 'WhatsApp' },
  messenger: { src: '/assets/logos/ms.svg', ar: 1, name: 'Messenger' },
  visa: { src: '/assets/logos/visa.svg', ar: 2.5, name: 'Visa' },
  mastercard: { src: '/assets/logos/mc.svg', ar: 1.5833, name: 'Mastercard' },
  pathao: { src: '/assets/logos/pa.svg', ar: 2.9574, name: 'Pathao Courier' },
  /* official Bangladesh Bank 'Bangla QR' mark, supplied by the user 2026-12-01 */
  banglaqr: { src: '/assets/logos/bangla-qr.png', ar: 0.8547, name: 'Bangla QR' },
  /* Easy Wallet (CashBaba) mark, as the zcommerz-onboarding project uses it (assets/images/cashbaba-icon.svg), 2026-12-07 */
  easywallet: { src: '/assets/logos/easy-wallet.svg', ar: 0.9815, name: 'Easy Wallet' },
  /* cropped from the official payment banner (public/assets/payment-banner.png) */
  sslcommerz: { src: '/assets/logos/sslcommerz.png', ar: 5.3733, name: 'SSLCOMMERZ' },
} as const;
export type LogoKey = keyof typeof logos;

export const SIGNUP_URL = 'https://merchant.zcommerz.com/auth/signup';
export const LOGIN_URL = 'https://merchant.zcommerz.com/auth/login';
