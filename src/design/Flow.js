import React from 'react';
import { Box, Flex, Text, Heading } from '@chakra-ui/core';
import { FiArrowLeft, FiX, FiCheck } from 'react-icons/fi';

import { colors } from './tokens';
import { FOCUS_RING } from './ui';

const IconButton = ({ icon, label, onClick }) => (
  <Box
    as='button'
    type='button'
    onClick={onClick}
    aria-label={label}
    w='44px'
    h='44px'
    d='flex'
    alignItems='center'
    justifyContent='center'
    bg='white'
    border={`1px solid ${colors.line}`}
    borderRadius='8px'
    color={colors.ink}
    _hover={{ bg: colors.page }}
    _focus={FOCUS_RING}
  >
    <Box as={icon} size='18px' />
  </Box>
);

// Full-screen task flow (deposit, withdraw): back, title, step count, close, progress
export const FlowShell = ({ title, step, steps, onBack, onClose, children }) => (
  <Box pos='fixed' top='0' left='0' right='0' bottom='0' zIndex='modal' bg={colors.page} overflowY='auto'>
    <Flex as='header' h='72px' px={{ base: 4, md: 8 }} align='center' justify='space-between' bg='white' pos='sticky' top='0' zIndex='1'>
      <Flex align='center' style={{ gap: 12 }}>
        <IconButton icon={FiArrowLeft} label='Go back' onClick={onBack} />
        <Text fontSize='16px' fontWeight='700'>{title}</Text>
      </Flex>
      <Text d={{ base: 'none', md: 'block' }} fontSize='14px' fontWeight='600' color={colors.ink3}>
        Step {step} of {steps.length}
      </Text>
      <IconButton icon={FiX} label='Close and return to overview' onClick={onClose} />
    </Flex>
    <Box h='4px' bg={colors.line} role='progressbar' aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={step} aria-label={`Step ${step} of ${steps.length}`}>
      <Box h='4px' bg={colors.action} w={`${(step / steps.length) * 100}%`} transition='width .25s ease' />
    </Box>
    <Box maxW='560px' mx='auto' px={{ base: 4, md: 0 }} pt={{ base: 6, md: 10 }} pb={{ base: 24, md: 16 }}>
      <Flex as='ol' align='center' mb={6} style={{ listStyle: 'none', gap: 12 }} wrap='wrap'>
        {steps.map((label, i) => {
          const n = i + 1;
          const done = n < step;
          const current = n === step;
          return (
            <Flex as='li' key={label} align='center' style={{ gap: 8 }} aria-current={current ? 'step' : undefined}>
              <Flex
                w='24px'
                h='24px'
                borderRadius='999px'
                align='center'
                justify='center'
                fontSize='12px'
                fontWeight='700'
                bg={done ? colors.success : current ? colors.action : colors.line}
                color={done || current ? 'white' : colors.ink3}
                aria-hidden='true'
              >
                {done ? <Box as={FiCheck} size='14px' /> : n}
              </Flex>
              <Text fontSize='14px' fontWeight={current ? '700' : '500'} color={current ? colors.ink : colors.ink3}>
                {label}
                {done && <Text as='span' className='sr-only'> (done)</Text>}
              </Text>
              {n < steps.length && <Box d={{ base: 'none', sm: 'block' }} w='24px' h='1px' bg={colors.line} aria-hidden='true' />}
            </Flex>
          );
        })}
      </Flex>
      {children}
    </Box>
  </Box>
);

export const FlowTitle = ({ children }) => (
  <Heading as='h1' fontSize={{ base: '24px', md: '28px' }} lineHeight='1.25' fontWeight='700' mb={6}>
    {children}
  </Heading>
);

export const FieldLabel = ({ children, htmlFor, right, ...props }) => (
  <Flex justify='space-between' align='baseline' mb={2}>
    <Text as={htmlFor ? 'label' : 'span'} htmlFor={htmlFor} fontSize='14px' fontWeight='700' {...props}>
      {children}
    </Text>
    {right}
  </Flex>
);

// A radio rendered as a card. `children` is the card's content.
export const Choice = ({ name, value, checked, disabled, onChange, children, ...props }) => (
  <label className='choice'>
    <input type='radio' name={name} value={value} checked={checked} disabled={disabled} onChange={onChange} />
    <Flex
      className='choice-box'
      align='center'
      minH='56px'
      px={4}
      py={3}
      bg={checked ? colors.actionSoft : 'white'}
      border={`${checked ? 2 : 1}px solid ${checked ? colors.action : colors.line}`}
      borderRadius='8px'
      opacity={disabled ? 0.55 : 1}
      transition='background-color .15s ease, border-color .15s ease'
      {...props}
    >
      {children}
    </Flex>
  </label>
);

export const textInput = {
  h: '48px',
  px: 4,
  bg: 'white',
  border: `1px solid ${colors.line}`,
  borderRadius: '8px',
  fontSize: '16px',
  _hover: { borderColor: '#C9D2E0' },
  _focus: { borderColor: colors.action, boxShadow: `0 0 0 3px ${colors.actionSoft}`, outline: 'none' },
};

export const SummaryRow = ({ label, value, strong, first }) => (
  <Flex justify='space-between' align='baseline' py={3} borderTop={first ? 'none' : `1px solid ${colors.line2}`} style={{ gap: 16 }}>
    <Text fontSize='14px' color={colors.ink3}>{label}</Text>
    <Text fontSize={strong ? '16px' : '14px'} fontWeight={strong ? '700' : '600'} textAlign='right'>{value}</Text>
  </Flex>
);
