import React from 'react';
import { Box, Flex, Text, Button, Image } from '@chakra-ui/core';

import { colors, COINS } from './tokens';

// White panel with a hairline border (cards, lists, forms)
export const Panel = ({ children, ...props }) => (
  <Box
    bg='white'
    border='1px solid'
    borderColor={colors.line}
    borderRadius='12px'
    p={{ base: 4, md: 5 }}
    {...props}
  >
    {children}
  </Box>
);

const TONES = {
  success: [colors.successTint, colors.success],
  warning: [colors.warningTint, colors.warning],
  error: [colors.errorTint, colors.error],
  action: [colors.actionSoft, colors.action],
  neutral: [colors.line2, colors.ink2],
  dark: [colors.navy2, colors.onDark],
};

export const Pill = ({ tone = 'neutral', icon, children, ...props }) => {
  const [bg, fg] = TONES[tone];
  return (
    <Flex
      as='span'
      d='inline-flex'
      align='center'
      bg={bg}
      color={fg}
      fontSize='12px'
      fontWeight='600'
      lineHeight='18px'
      px='9px'
      py='2px'
      borderRadius='999px'
      whiteSpace='nowrap'
      {...props}
    >
      {icon && <Box as={icon} size='12px' mr='5px' />}
      {children}
    </Flex>
  );
};

// API statuses in plain words, with one colour each
const STATUS = {
  confirmed: ['Confirmed', 'success'],
  unconfirmed: ['Pending', 'warning'],
  paused: ['Paused', 'warning'],
};

export const StatusPill = ({ status, ...props }) => {
  const [label, tone] = STATUS[status] || [status || 'Pending', 'neutral'];
  return (
    <Pill tone={tone} {...props}>
      {label}
    </Pill>
  );
};

const BUTTONS = {
  primary: { bg: colors.action, color: 'white', _hover: { bg: colors.actionHover }, _active: { bg: colors.actionHover } },
  secondary: {
    bg: 'white',
    color: colors.ink,
    border: '1px solid',
    borderColor: colors.line,
    _hover: { bg: colors.page },
    _active: { bg: colors.line2 },
  },
  soft: { bg: colors.actionSoft, color: colors.action, _hover: { bg: '#DCE8F7' }, _active: { bg: '#DCE8F7' } },
  dark: { bg: colors.navy2, color: 'white', _hover: { bg: '#2C3C61' }, _active: { bg: '#2C3C61' } },
  ghost: { bg: 'transparent', color: colors.action, _hover: { bg: colors.actionSoft }, _active: { bg: colors.actionSoft } },
  // the secondary button on a navy ground: an outline, never a second filled colour
  outlineDark: {
    bg: 'transparent',
    color: 'white',
    border: '1px solid',
    borderColor: 'rgba(255,255,255,0.45)',
    _hover: { bg: 'rgba(255,255,255,0.08)' },
    _active: { bg: 'rgba(255,255,255,0.12)' },
  },
  danger: {
    bg: 'white',
    color: colors.error,
    border: '1px solid',
    borderColor: colors.line,
    _hover: { bg: colors.errorTint },
    _active: { bg: colors.errorTint },
  },
};

// A ring that shows on white and on navy alike
export const FOCUS_RING = { outline: 'none', boxShadow: `0 0 0 2px #FFFFFF, 0 0 0 4px ${colors.action}` };

// The one button. kind: primary | secondary | outlineDark | soft | dark | ghost | danger.
// To navigate, pass as={RouterLink} to="/path": never wrap a button in a link.
export const NdmButton = React.forwardRef(
  ({ kind = 'primary', size = 'md', icon, children, ...props }, ref) => (
    <Button
      ref={ref}
      h={size === 'sm' ? '40px' : '48px'}
      px={size === 'sm' ? 4 : 5}
      borderRadius='8px'
      fontSize='14px'
      fontWeight='600'
      transition='background-color .15s ease, transform .15s ease'
      {...BUTTONS[kind]}
      _hover={{ ...BUTTONS[kind]._hover, transform: 'translateY(-1px)', textDecoration: 'none' }}
      _active={{ ...BUTTONS[kind]._active, transform: 'translateY(0) scale(0.98)' }}
      _focus={FOCUS_RING}
      {...props}
    >
      {icon && <Box as={icon} size={size === 'sm' ? '16px' : '18px'} mr={2} />}
      {children}
    </Button>
  )
);

export const CoinIcon = ({ currency = 'bitcoin', size = 36, ...props }) => {
  const c = COINS[currency] || COINS.bitcoin;
  return (
    <Flex
      align='center'
      justify='center'
      flexShrink={0}
      w={`${size}px`}
      h={`${size}px`}
      borderRadius='999px'
      bg={c.color}
      color='white'
      fontWeight='700'
      fontSize={`${Math.round(size * 0.45)}px`}
      aria-hidden='true'
      {...props}
    >
      {c.glyph}
    </Flex>
  );
};

export const PlanBadge = ({ plan, size = 40, ...props }) =>
  plan ? (
    <Image src={plan.badge} alt='' aria-hidden='true' w={`${size}px`} h={`${size}px`} flexShrink={0} {...props} />
  ) : null;

export const Eyebrow = ({ children, ...props }) => (
  <Text fontSize='12px' fontWeight='700' letterSpacing='0.12em' color={colors.orangeText} textTransform='uppercase' {...props}>
    {children}
  </Text>
);

// Opens the Smartsupp support chat (loaded in public/index.html)
export const openSupportChat = () => {
  if (window.smartsupp) window.smartsupp('chat:open');
};
