import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Flex, Text, Input } from '@chakra-ui/core';
import { FiAlertCircle, FiCheckCircle } from 'react-icons/fi';

import { colors, usd, COINS } from '../../design/tokens';
import { NdmButton, CoinIcon, openSupportChat } from '../../design/ui';
import { FlowShell, FlowTitle, FieldLabel, Choice, textInput, SummaryRow } from '../../design/Flow';

const STEPS = ['Amount', 'Review', 'Done'];
const MIN_ADDRESS = 14;

const Withdraw = (props) => {
  const { user } = props;
  const balance = (user && user.balance) || {};

  const [step, setStep] = useState(1);
  const [currencyId, setCurrencyId] = useState('bitcoin');
  const [amount, setAmount] = useState('');
  const [address, setAddress] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const coin = COINS[currencyId];
  const available = Number(balance[currencyId]) || 0;
  const value = Number(amount);
  const addr = address.trim();

  const amountError =
    amount === '' ? 'Enter an amount.' : !(value > 0) ? 'Enter an amount above $0.' : value > available ? `You have ${usd(available)} in ${coin.name}. Enter ${usd(available)} or less.` : '';
  const addressError = addr.length < MIN_ADDRESS ? `Enter your ${coin.name} address.` : '';
  const valid = !amountError && !addressError;

  const close = () => props.history.push('/');
  const back = () => (step === 1 ? close() : setStep(step - 1));

  const send = () => {
    if (!user || !user._id || loading) return;
    setLoading(true);
    setError('');
    fetch(`${process.env.REACT_APP_API_URL}/api/user/withdraw`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${props.token}`,
      },
      body: JSON.stringify({
        currency: currencyId,
        amount: value,
        address: addr,
        email: user.email,
        user: user._id,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('failed');
        setLoading(false);
        setStep(3);
      })
      .catch(() => {
        setLoading(false);
        setError('We could not send your request. Check your connection and try again, or chat with us.');
      });
  };

  return (
    <FlowShell title='Withdraw' step={step} steps={STEPS} onBack={back} onClose={close}>
      {step === 1 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setTouched(true);
            if (valid) setStep(2);
          }}
          noValidate
        >
          <FlowTitle>Withdraw to your wallet</FlowTitle>

          <Box as='fieldset' style={{ border: 0, padding: 0, margin: '0 0 24px', minWidth: 0 }}>
            <FieldLabel as='legend'>From</FieldLabel>
            {Object.values(COINS).map((c) => {
              const have = Number(balance[c.id]) || 0;
              return (
                <Box key={c.id} mb={3}>
                  <Choice name='currency' value={c.id} checked={currencyId === c.id} disabled={have <= 0} onChange={() => setCurrencyId(c.id)} minH='60px'>
                    <CoinIcon currency={c.id} size={28} mr={3} />
                    <Text fontSize='14px' fontWeight='700' flex='1'>{c.name}</Text>
                    <Text fontSize='14px' color={colors.ink2}>{have > 0 ? `${usd(have)} available` : 'Nothing to withdraw'}</Text>
                  </Choice>
                </Box>
              );
            })}
          </Box>

          <Box mb={6}>
            <FieldLabel
              htmlFor='wd-amount'
              right={
                available > 0 && (
                  <Box as='button' type='button' onClick={() => setAmount(String(available))} fontSize='14px' fontWeight='600' color={colors.action} minH='44px' px={1} borderRadius='4px' _hover={{ textDecoration: 'underline' }}>
                    Use max
                  </Box>
                )
              }
            >
              Amount (USD)
            </FieldLabel>
            <Input
              id='wd-amount'
              type='number'
              inputMode='decimal'
              min='0'
              step='any'
              placeholder='$0.00'
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              onBlur={() => setTouched(true)}
              aria-invalid={touched && !!amountError}
              aria-describedby='wd-amount-err'
              {...textInput}
              borderColor={touched && amountError ? colors.error : colors.line}
            />
            <Box id='wd-amount-err' minH='20px'>
              {touched && amountError && (
                <Flex align='center' mt={2} color={colors.error} fontSize='13px'>
                  <Box as={FiAlertCircle} size='14px' mr={2} aria-hidden='true' />
                  {amountError}
                </Flex>
              )}
            </Box>
          </Box>

          <Box mb={6}>
            <FieldLabel htmlFor='wd-address'>Your {coin.name} address</FieldLabel>
            <Input
              id='wd-address'
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              onBlur={() => setTouched(true)}
              autoComplete='off'
              spellCheck={false}
              aria-invalid={touched && !!addressError}
              aria-describedby='wd-address-hint'
              fontFamily='Menlo, monospace'
              {...textInput}
              borderColor={touched && addressError ? colors.error : colors.line}
            />
            <Text id='wd-address-hint' fontSize='13px' mt={2} color={touched && addressError ? colors.error : colors.ink3}>
              {touched && addressError ? addressError : 'Check it carefully: crypto sent to a wrong address can’t be returned.'}
            </Text>
          </Box>

          <NdmButton type='submit' w='full' isDisabled={!user || !user._id}>Review withdrawal</NdmButton>
        </form>
      )}

      {step === 2 && (
        <Box>
          <FlowTitle>Check your withdrawal</FlowTitle>
          <Box bg='white' border={`1px solid ${colors.line}`} borderRadius='12px' px={4} mb={6}>
            <SummaryRow first label='Currency' value={`${coin.name} (${coin.symbol})`} />
            <SummaryRow label='Amount' value={usd(value)} strong />
            <SummaryRow label='To address' value={<Text as='span' fontFamily='Menlo, monospace' wordBreak='break-all'>{addr}</Text>} />
          </Box>
          {error && (
            <Text role='alert' fontSize='14px' color={colors.error} bg={colors.errorTint} borderRadius='8px' p={3} mb={4}>
              {error}
            </Text>
          )}
          <NdmButton w='full' onClick={send} isLoading={loading} loadingText='Sending request'>Send withdrawal request</NdmButton>
          <Text fontSize='13px' color={colors.ink3} mt={4}>
            Our team reviews every request. It shows as pending in your activity until it is sent.
          </Text>
        </Box>
      )}

      {step === 3 && (
        <Box textAlign='center' pt={4}>
          <Flex w='64px' h='64px' mx='auto' mb={5} borderRadius='999px' bg={colors.successTint} color={colors.success} align='center' justify='center'>
            <Box as={FiCheckCircle} size='32px' aria-hidden='true' />
          </Flex>
          <FlowTitle>Withdrawal requested</FlowTitle>
          <Text fontSize='16px' color={colors.ink2} mb={6}>
            {usd(value)} in {coin.name} is pending. You can follow it in your activity.
          </Text>
          <Flex direction={{ base: 'column', sm: 'row' }} justify='center' style={{ gap: 12 }}>
            <NdmButton as={RouterLink} to='/'>Back to overview</NdmButton>
            <NdmButton kind='secondary' onClick={openSupportChat}>Chat with us</NdmButton>
          </Flex>
        </Box>
      )}
    </FlowShell>
  );
};

export default Withdraw;
