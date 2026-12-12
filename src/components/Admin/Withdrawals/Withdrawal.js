import React, { memo } from 'react';
import moment from 'moment';
import { Flex, Box, Text } from '@chakra-ui/core';
import { FiCheck } from 'react-icons/fi';

import useAdminControls from '../../../hooks/useAdminControls';
import { colors, usd, COINS } from '../../../design/tokens';
import { NdmButton, StatusPill } from '../../../design/ui';

const Withdrawal = ({ withdrawal, elRef, token }) => {
  const { acceptDepositRequest, loading, error, result } = useAdminControls(token);

  if (result) withdrawal.status = result.status;

  const coin = COINS[withdrawal.currency];
  const done = withdrawal.status === 'confirmed';

  return (
    <Flex ref={elRef} align='center' wrap='wrap' py={3} borderBottom={`1px solid ${colors.line2}`} style={{ gap: 12 }}>
      <Box flex='1' minW={{ base: '100%', md: '220px' }}>
        <Text fontSize='15px' fontWeight='700' wordBreak='break-all'>{withdrawal.email}</Text>
        <Text fontSize='13px' color={colors.ink2} fontFamily='Menlo, monospace' wordBreak='break-all'>{withdrawal.address}</Text>
        <Text fontSize='13px' color={colors.ink3}>
          {coin ? coin.symbol : withdrawal.currency} · {moment(withdrawal.createdAt).format('D MMM YYYY, HH:mm')}
        </Text>
      </Box>
      <Text fontSize='15px' fontWeight='700' minW='100px'>{usd(withdrawal.amount)}</Text>
      <StatusPill status={withdrawal.status} />
      <NdmButton size='sm' icon={done ? undefined : FiCheck} kind={done ? 'secondary' : 'primary'} isLoading={loading} isDisabled={loading || done} onClick={() => acceptDepositRequest(withdrawal)}>
        {done ? 'Confirmed' : 'Confirm'}
      </NdmButton>
      {error && <Text w='full' role='alert' fontSize='13px' color={colors.error}>Action was not successful. Try again.</Text>}
    </Flex>
  );
};

export default memo(Withdrawal, (prev, next) => {
  if (!prev.loading && prev.withdrawal._id === next.withdrawal._id) return true;
  return false;
});
