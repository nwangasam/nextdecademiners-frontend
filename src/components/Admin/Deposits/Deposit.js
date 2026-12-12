import React, { memo } from 'react';
import moment from 'moment';
import { Flex, Box, Text } from '@chakra-ui/core';
import { FiCheck, FiPause, FiPlay } from 'react-icons/fi';

import useAdminControls from '../../../hooks/useAdminControls';
import { colors, usd, COINS } from '../../../design/tokens';
import { planByString } from '../../../design/plans';
import { NdmButton, StatusPill } from '../../../design/ui';

const ACTION = {
  confirmed: { label: 'Pause', icon: FiPause, kind: 'secondary' },
  paused: { label: 'Resume', icon: FiPlay, kind: 'secondary' },
  unconfirmed: { label: 'Confirm', icon: FiCheck, kind: 'primary' },
};

const Deposit = ({ deposit, elRef, token }) => {
  const { updateDepositStatus, result, loading, error } = useAdminControls(token);

  if (result) deposit.status = result.status;

  const plan = planByString(deposit.plan);
  const coin = COINS[deposit.currency];
  const action = ACTION[deposit.status] || ACTION.unconfirmed;

  return (
    <Flex ref={elRef} align='center' wrap='wrap' py={3} borderBottom={`1px solid ${colors.line2}`} style={{ gap: 12 }}>
      <Box flex='1' minW={{ base: '100%', md: '220px' }}>
        <Text fontSize='15px' fontWeight='700' wordBreak='break-all'>{deposit.email}</Text>
        <Text fontSize='13px' color={colors.ink3}>
          {plan ? `${plan.name} plan` : deposit.plan} · {coin ? coin.symbol : deposit.currency} · {moment(deposit.createdAt).format('D MMM YYYY, HH:mm')}
        </Text>
      </Box>
      <Text fontSize='15px' fontWeight='700' minW='100px'>{usd(deposit.amount)}</Text>
      <StatusPill status={deposit.status} />
      <NdmButton size='sm' kind={action.kind} icon={action.icon} isLoading={loading} isDisabled={loading} onClick={() => updateDepositStatus(deposit)}>
        {action.label}
      </NdmButton>
      {error && <Text w='full' role='alert' fontSize='13px' color={colors.error}>Action was not successful. Try again.</Text>}
    </Flex>
  );
};

export default memo(Deposit, (prev, next) => {
  if (!prev.loading && prev.deposit._id === next.deposit._id) return true;
  return false;
});
