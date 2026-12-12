// Design tokens for the NextDecadeMiners redesign (mirrors the FigCraft "Foundations" page).
// One action colour (blue) on neutral surfaces; navy carries the brand.

export const colors = {
  navy: '#15213B',
  navy2: '#22304F',
  orange: '#F26B1D',
  orangeText: '#B54708', // the brand orange darkened for small text on light grounds (5.1:1)
  action: '#2B6CB0',
  actionHover: '#245A94',
  actionSoft: '#E8F0FA',
  page: '#F5F7FB',
  panel: '#FFFFFF',
  line: '#E3E8F0',
  line2: '#EEF2F7',
  ink: '#1A2233',
  ink2: '#4A5468',
  ink3: '#677085',
  onDark: '#FFFFFF',
  onDark2: '#B9C3DA',
  success: '#1E7A4C',
  successTint: '#E6F5EC',
  warning: '#9A5B06',
  warningTint: '#FDF3E2',
  error: '#C0362C',
  errorTint: '#FDECEA',
  btc: '#F7931A',
  eth: '#627EEA',
  bch: '#0AC18E',
  skeleton: '#E9EDF3',
};

// One money format everywhere: $1,234.56
export const usd = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
    Number(n) || 0
  );

export const COINS = {
  bitcoin: { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', color: colors.btc, glyph: '₿' },
  ethereum: { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', color: colors.eth, glyph: 'Ξ' },
  'bitcoin-cash': { id: 'bitcoin-cash', name: 'Bitcoin Cash', symbol: 'BCH', color: colors.bch, glyph: '₿' },
};

// Content edges sit on the box edges at desktop widths, so every section shares one left and right line
export const CONTAINER = { w: 'full', maxW: { base: '100%', xl: '1184px' }, mx: 'auto', px: { base: 4, md: 8, xl: 0 } };
