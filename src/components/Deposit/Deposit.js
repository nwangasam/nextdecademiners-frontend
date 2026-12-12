import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Flex, Grid, Text, Input, useClipboard } from '@chakra-ui/core';
import { QRCodeSVG } from 'qrcode.react';
import { FiAlertTriangle, FiCheck, FiCopy, FiCheckCircle } from 'react-icons/fi';

import { colors, usd, COINS } from '../../design/tokens';
import { PLANS, planForAmount, planRange } from '../../design/plans';
import { NdmButton, PlanBadge, CoinIcon, Pill, openSupportChat } from '../../design/ui';
import { FlowShell, FlowTitle, FieldLabel, Choice, textInput, SummaryRow } from '../../design/Flow';

// Where each currency is received
const ADDRESSES = {
  bitcoin: '1PV3JopimpWk4S2DHBjWdfNbVXyhqTk9Bb',
  ethereum: '0x2F67e3928544099543cF0948b00186B7268B7278',
  'bitcoin-cash': 'qzmz4c2s0dhrdssj7lapfgnevqy3nr539qnpjf8ant',
};

const STEPS = ['Amount', 'Send crypto', 'Done'];
const MIN = PLANS[0].min;
const MAX = PLANS[PLANS.length - 1].max;

const Deposit = (props) => {
  const preset = new URLSearchParams(props.location.search).get('plan');
  const presetPlan = PLANS.find((p) => p.id === preset);

  const [step, setStep] = useState(1);
  const [currencyId, setCurrencyId] = useState('bitcoin');
  const [amount, setAmount] = useState(presetPlan ? String(presetPlan.min) : '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const coin = COINS[currencyId];
  const address = ADDRESSES[currencyId];
  const { onCopy, hasCopied } = useClipboard(address);

  const value = Number(amount);
  const plan = planForAmount(value);
  const valid = amount !== '' && Number.isFinite(value) && !!plan;
  const hint =
    amount === ''
      ? 'Plans start at $100.'
      : value < MIN
      ? `The smallest deposit is ${usd(MIN)}.`
      : value > MAX
      ? `The largest deposit is ${usd(MAX)}.`
      : plan
      ? `${plan.name} plan: ${planRange(plan)}`
      : '';
  const perCycle = plan ? (value * parseFloat(plan.rate)) / 100 : 0;

  const close = () => props.history.push('/');
  const back = () => (step === 1 ? close() : setStep(step - 1));

  const send = () => {
    if (!props.user || !props.user._id || loading) return;
    setLoading(true);
    setError('');
    fetch(`${process.env.REACT_APP_API_URL}/api/user/deposit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${props.token}`,
      },
      body: JSON.stringify({
        currency: currencyId,
        amount: value,
        plan: plan.planString,
        user: props.user,
        email: props.user.email,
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
    <FlowShell title='Make a deposit' step={step} steps={STEPS} onBack={back} onClose={close}>
      {step === 1 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (valid) setStep(2);
          }}
          noValidate
        >
          <FlowTitle>How much would you like to invest?</FlowTitle>

          <Box as='fieldset' style={{ border: 0, padding: 0, margin: '0 0 24px', minWidth: 0 }}>
            <FieldLabel as='legend'>Currency</FieldLabel>
            <Grid templateColumns={{ base: '1fr', sm: 'repeat(3, 1fr)' }} gap={3}>
              {Object.values(COINS).map((c) => (
                <Choice key={c.id} name='currency' value={c.id} checked={currencyId === c.id} onChange={() => setCurrencyId(c.id)}>
                  <CoinIcon currency={c.id} size={28} mr={3} />
                  <Text fontSize='14px' fontWeight='700'>{c.name}</Text>
                </Choice>
              ))}
            </Grid>
          </Box>

          <Box mb={6}>
            <FieldLabel htmlFor='dep-amount'>Amount (USD)</FieldLabel>
            <Input
              id='dep-amount'
              type='number'
              inputMode='decimal'
              min={MIN}
              max={MAX}
              step='any'
              placeholder='$0.00'
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              aria-describedby='dep-hint'
              aria-invalid={amount !== '' && !valid}
              {...textInput}
            />
            <Text id='dep-hint' fontSize='13px' mt={2} color={amount !== '' && !valid ? colors.error : colors.ink3}>
              {hint}
            </Text>
          </Box>

          <Box as='fieldset' style={{ border: 0, padding: 0, margin: '0 0 24px', minWidth: 0 }}>
            <FieldLabel as='legend'>Plan for this amount</FieldLabel>
            <Box as='ul'>
              {PLANS.map((p) => {
                const on = plan && plan.id === p.id;
                return (
                  <Flex
                    as='li'
                    key={p.id}
                    align='center'
                    mb={2}
                    px={4}
                    py={3}
                    bg={on ? colors.actionSoft : 'white'}
                    border={`${on ? 2 : 1}px solid ${on ? colors.action : colors.line}`}
                    borderRadius='8px'
                    opacity={on || !plan ? 1 : 0.55}
                    aria-current={on ? 'true' : undefined}
                  >
                    <PlanBadge plan={p} size={36} />
                    <Box ml={3} flex='1' minW='0'>
                      <Text fontSize='14px' fontWeight='700'>{p.name} · {p.rate} {p.every}</Text>
                      <Text fontSize='13px' color={colors.ink3}>{planRange(p)}</Text>
                    </Box>
                    {on && <Pill tone='action'>Selected</Pill>}
                  </Flex>
                );
              })}
            </Box>
          </Box>

          {valid && (
            <Box bg='white' border={`1px solid ${colors.line}`} borderRadius='12px' px={4} mb={6}>
              <SummaryRow first label='You invest' value={usd(value)} />
              <SummaryRow label='Plan' value={`${plan.name} · ${plan.rate} ${plan.every}`} />
              <SummaryRow strong label='Each cycle earns' value={usd(perCycle)} />
            </Box>
          )}

          <NdmButton type='submit' w='full' isDisabled={!valid}>Continue to payment</NdmButton>
        </form>
      )}

      {step === 2 && (
        <Box>
          <FlowTitle>Send {usd(value)} in {coin.name}</FlowTitle>

          <Flex bg={colors.warningTint} color={colors.warning} borderRadius='12px' p={4} mb={5} role='note'>
            <Box as={FiAlertTriangle} size='20px' mr={3} mt='2px' flexShrink={0} aria-hidden='true' />
            <Box>
              <Text fontSize='14px' fontWeight='700'>Send only {coin.name} ({coin.symbol}) to this address</Text>
              <Text fontSize='14px' mt={1}>
                Other coins sent here can’t be recovered. Send the full amount, then confirm below so we can match it.
              </Text>
            </Box>
          </Flex>

          <Box bg='white' border={`1px solid ${colors.line}`} borderRadius='12px' p={5} mb={5}>
            <Flex direction={{ base: 'column', sm: 'row' }} align={{ sm: 'center' }} mb={5} style={{ gap: 20 }}>
              <Box p={2} border={`1px solid ${colors.line}`} borderRadius='8px' alignSelf={{ base: 'center', sm: 'auto' }} flexShrink={0}>
                <QRCodeSVG value={address} size={148} style={{ width: 148, height: 148, display: 'block' }} fgColor={colors.navy} role='img' title={`QR code for the ${coin.name} address below`} />
              </Box>
              <Box>
                <Text fontSize='13px' color={colors.ink3}>Amount to send</Text>
                <Text fontSize='20px' fontWeight='700' mb={3}>{usd(value)} in {coin.symbol}</Text>
                <Text fontSize='13px' color={colors.ink3}>Network</Text>
                <Text fontSize='15px' fontWeight='700'>{coin.name} ({coin.symbol})</Text>
              </Box>
            </Flex>
            <FieldLabel>{coin.name} address</FieldLabel>
            <Box id='dep-address' bg={colors.page} border={`1px solid ${colors.line}`} borderRadius='8px' p={3} fontFamily='Menlo, monospace' fontSize='14px' wordBreak='break-all' mb={3} tabIndex={0}>
              {address}
            </Box>
            <NdmButton type='button' kind='soft' size='sm' onClick={onCopy} icon={hasCopied ? FiCheck : FiCopy} aria-live='polite'>
              {hasCopied ? 'Copied' : 'Copy address'}
            </NdmButton>
          </Box>

          {error && (
            <Text role='alert' fontSize='14px' color={colors.error} bg={colors.errorTint} borderRadius='8px' p={3} mb={4}>
              {error}
            </Text>
          )}
          <NdmButton w='full' onClick={send} isLoading={loading} loadingText='Sending request' isDisabled={!props.user || !props.user._id}>
            I’ve sent {usd(value)}
          </NdmButton>
          <Text fontSize='13px' color={colors.ink3} mt={4}>
            Your deposit shows as pending until our team confirms the payment.
          </Text>
        </Box>
      )}

      {step === 3 && (
        <Box textAlign='center' pt={4}>
          <Flex w='64px' h='64px' mx='auto' mb={5} borderRadius='999px' bg={colors.successTint} color={colors.success} align='center' justify='center'>
            <Box as={FiCheckCircle} size='32px' aria-hidden='true' />
          </Flex>
          <FlowTitle>We have your deposit request</FlowTitle>
          <Text fontSize='16px' color={colors.ink2} mb={6}>
            {usd(value)} in {coin.name} on the {plan.name} plan is pending. It starts earning once our team confirms the payment, and you can follow it in your activity.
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

export default Deposit;
