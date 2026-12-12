import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Flex, Grid, Text } from '@chakra-ui/core';
import { FiDownload, FiUpload, FiEye, FiEyeOff } from 'react-icons/fi';

import useFetchUserData from '../../hooks/useFetchUserData';
import { colors } from '../../design/tokens';
import { NdmButton, Pill, FOCUS_RING } from '../../design/ui';
import { FestiveGreeting } from '../../festive/Festive'; // FESTIVE
import Investments from './Investments/Investments';
import Total from './Total/Total';
import History from './History/History';
import AccountCard from './AccountCard/AccountCard';
import Chart from '../Chart/Chart';

// Shrink the headline figure as it gets longer so it always fits the card
const balanceSize = (n) => {
  const len = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n).length;
  if (len <= 11) return { base: '36px', lg: '48px' };
  if (len <= 14) return { base: '28px', lg: '40px' };
  if (len <= 18) return { base: '22px', lg: '32px' };
  return { base: '18px', lg: '26px' };
};

const sumBalance = (user) =>
  user && user.balance ? Object.values(user.balance).reduce((a, b) => a + (Number(b) || 0), 0) : 0;

// Dollars big, cents small
const Amount = ({ value, hidden }) => {
  if (hidden) return <span aria-label='Balance hidden'>••••••</span>;
  const [dollars, cents] = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  })
    .format(value)
    .split('.');
  return (
    <>
      {dollars}
      <Text as='span' fontSize='0.5em' color={colors.onDark2}>.{cents}</Text>
    </>
  );
};

const Crypto = ({ user, token }) => {
  const [hidden, setHidden] = useState(false);
  const deposits = useFetchUserData('/deposits', token);
  const withdrawals = useFetchUserData('/withdrawals', token);

  const total = sumBalance(user);

  return (
    <Box>
      <FestiveGreeting user={user} /> {/* FESTIVE */}

      <Grid templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) 360px' }} gap={5} alignItems='start'>
        <Box d={{ base: 'contents', lg: 'block' }}>
          <Box
            order={1}
            bg={colors.navy}
            color={colors.onDark}
            borderRadius='16px'
            p={{ base: 5, lg: '28px' }}
            mb={{ lg: 5 }}
          >
            <Flex align='center' justify='space-between' wrap='wrap' style={{ gap: 8 }}>
              <Flex align='center' color={colors.onDark2} fontSize='14px'>
                Total balance
                <Box
                  as='button'
                  type='button'
                  onClick={() => setHidden((h) => !h)}
                  aria-label={hidden ? 'Show balance' : 'Hide balance'}
                  aria-pressed={hidden}
                  ml={1}
                  w='44px'
                  h='44px'
                  d='flex'
                  alignItems='center'
                  justifyContent='center'
                  borderRadius='8px'
                  _hover={{ color: 'white' }}
                  _focus={FOCUS_RING}
                >
                  <Box as={hidden ? FiEyeOff : FiEye} size='16px' />
                </Box>
              </Flex>
              {user && user.isAdminDeposit && <Pill tone='dark'>Admin initiated deposit</Pill>}
            </Flex>
            <Text
              as='p'
              fontSize={balanceSize(total)}
              wordBreak='break-word'
              overflowWrap='anywhere'
              lineHeight='1.1'
              fontWeight='700'
              letterSpacing='-0.01em'
              mt={1}
            >
              {user ? <Amount value={total} hidden={hidden} /> : '—'}
            </Text>
            <Text fontSize='14px' color={colors.onDark2} mt={3} mb={5}>
              Across Bitcoin, Ethereum and Bitcoin Cash
            </Text>
            <Grid templateColumns={{ base: '1fr 1fr', sm: 'auto auto' }} gap={3} justifyContent={{ sm: 'start' }}>
              <NdmButton as={RouterLink} to='/deposit' icon={FiDownload}>Deposit</NdmButton>
              <NdmButton as={RouterLink} to='/withdraw' kind='dark' icon={FiUpload}>Withdraw</NdmButton>
            </Grid>
          </Box>

          <Investments order={2} deposits={deposits} mb={{ lg: 5 }} />
          <History order={4} deposits={deposits} withdrawals={withdrawals} />
        </Box>

        <Box d={{ base: 'contents', lg: 'block' }}>
          <Total order={3} user={user} mb={{ lg: 5 }} />
          <Chart order={5} mb={{ lg: 5 }} />
          <AccountCard order={6} user={user} />
        </Box>
      </Grid>
    </Box>
  );
};

export default Crypto;
