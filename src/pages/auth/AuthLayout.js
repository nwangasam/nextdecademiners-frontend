import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Flex, Grid, Heading, Text, Image, Input } from '@chakra-ui/core';
import { FiAlertCircle, FiEye, FiEyeOff, FiLock, FiX } from 'react-icons/fi';

import logo from '../../assets/images/logo.png';
import { colors } from '../../design/tokens';
import { FOCUS_RING, NdmButton, openSupportChat } from '../../design/ui';
import { FieldLabel, textInput } from '../../design/Flow';
import { FestiveHat } from '../../festive/Festive'; // FESTIVE

// Login and signup share one page: a navy side on desktop, the form on white
export const AuthLayout = ({ title, switchText, switchLabel, switchTo, children }) => (
  <Grid templateColumns={{ base: '1fr', lg: '5fr 7fr' }} minH='100vh' bg='white' color={colors.ink}>
    <Flex
      direction='column'
      justify='space-between'
      bg={colors.navy}
      color={colors.onDark}
      px={{ base: 4, md: 8, lg: '56px' }}
      py={{ base: 5, lg: 12 }}
    >
      <FestiveHat left={-8} top={-14}>{/* FESTIVE */}
        <RouterLink to='/' aria-label='NextDecadeMiners home'>
          <Image src={logo} alt='NextDecadeMiners' h='32px' />
        </RouterLink>
      </FestiveHat>
      <Box d={{ base: 'none', lg: 'block' }}>
        <Text as='p' fontSize='36px' lineHeight='1.2' fontWeight='700' mb={4}>
          Grow your crypto with plans that pay you every cycle.
        </Text>
        <Text fontSize='16px' color={colors.onDark2} maxW='420px'>
          Choose a plan, deposit Bitcoin, Ethereum or Bitcoin Cash, and watch your balance update.
        </Text>
      </Box>
    </Flex>

    <Flex as='main' id='main' align={{ lg: 'center' }} justify='center' px={{ base: 4, md: 8 }} py={{ base: 8, lg: 12 }}>
      <Box w='full' maxW='400px'>
        <Heading as='h1' fontSize={{ base: '26px', md: '30px' }} lineHeight='1.2' fontWeight='700' mb={2}>
          {title}
        </Heading>
        <Text fontSize='14px' color={colors.ink2} mb={6}>
          {switchText}{' '}
          <Box as={RouterLink} to={switchTo} color={colors.action} fontWeight='700' borderRadius='4px' _hover={{ textDecoration: 'underline' }} _focus={FOCUS_RING}>
            {switchLabel}
          </Box>
        </Text>
        {children}
      </Box>
    </Flex>
  </Grid>
);

export const AuthError = ({ error, onClose }) => {
  if (!error) return null;
  const message = typeof error === 'string' ? error : error.message || error.msg || 'Something went wrong. Please try again.';
  const locked = /deactivated/i.test(message);
  return (
    <Box role='alert' bg={colors.errorTint} color={colors.error} borderRadius='8px' p={4} mb={5} pos='relative'>
      <Flex align='flex-start' pr={8}>
        <Box as={locked ? FiLock : FiAlertCircle} size='18px' mr={3} mt='2px' flexShrink={0} aria-hidden='true' />
        <Box>
          <Text fontSize='14px' fontWeight='700'>{message}</Text>
          {locked && <Text fontSize='14px' color={colors.ink2} mt={1}>Contact support to restore access.</Text>}
        </Box>
      </Flex>
      {onClose && (
        <Box as='button' type='button' onClick={onClose} aria-label='Dismiss message' pos='absolute' top='4px' right='4px' w='44px' h='44px' d='flex' alignItems='center' justifyContent='center' borderRadius='8px' _focus={FOCUS_RING}>
          <Box as={FiX} size='16px' />
        </Box>
      )}
      {locked && (
        <NdmButton type='button' kind='secondary' size='sm' mt={3} onClick={openSupportChat}>Chat with support</NdmButton>
      )}
    </Box>
  );
};

// Label + input + a message line that holds its space so the layout does not jump
export const Field = ({ id, label, error, hint, children }) => (
  <Box mb={3}>
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    {children}
    <Box minH='20px' mt={1}>
      {error ? (
        <Flex id={`${id}-msg`} align='center' color={colors.error} fontSize='13px'>
          <Box as={FiAlertCircle} size='14px' mr={2} aria-hidden='true' />
          {error}
        </Flex>
      ) : hint ? (
        <Text id={`${id}-msg`} fontSize='13px' color={colors.ink3}>{hint}</Text>
      ) : null}
    </Box>
  </Box>
);

export const TextField = React.forwardRef(({ id, invalid, ...props }, ref) => (
  <Input id={id} ref={ref} aria-invalid={invalid || undefined} aria-describedby={`${id}-msg`} {...textInput} borderColor={invalid ? colors.error : colors.line} {...props} />
));

export const PasswordField = ({ id, invalid, ...props }) => {
  const [show, setShow] = React.useState(false);
  return (
    <Box pos='relative'>
      <TextField id={id} invalid={invalid} type={show ? 'text' : 'password'} pr='52px' {...props} />
      <Box
        as='button'
        type='button'
        onClick={() => setShow((s) => !s)}
        aria-label={show ? 'Hide password' : 'Show password'}
        aria-pressed={show}
        pos='absolute'
        top='2px'
        right='2px'
        w='44px'
        h='44px'
        d='flex'
        alignItems='center'
        justifyContent='center'
        color={colors.ink3}
        borderRadius='8px'
        _hover={{ color: colors.ink }}
        _focus={FOCUS_RING}
      >
        <Box as={show ? FiEyeOff : FiEye} size='18px' />
      </Box>
    </Box>
  );
};
