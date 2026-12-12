import React from 'react';
import { Box, Flex, Heading, Text } from '@chakra-ui/core';

import { colors, usd, COINS } from '../../../design/tokens';
import { Panel, CoinIcon } from '../../../design/ui';

const ORDER = ['bitcoin', 'ethereum', 'bitcoin-cash'];

// One row per currency with its share of the portfolio
const Total = ({ user, ...props }) => {
  const balance = (user && user.balance) || {};
  const total = ORDER.reduce((a, id) => a + (Number(balance[id]) || 0), 0);

  return (
    <Panel as='section' aria-labelledby='wal-h' {...props}>
      <Flex align='baseline' justify='space-between' mb={2}>
        <Heading as='h2' id='wal-h' fontSize='18px' fontWeight='700'>Wallets</Heading>
        <Text fontSize='13px' color={colors.ink3}>{ORDER.length} currencies</Text>
      </Flex>
      <Box as='ul'>
        {ORDER.map((id, i) => {
          const coin = COINS[id];
          const value = Number(balance[id]) || 0;
          const share = total > 0 ? Math.round((value / total) * 100) : 0;
          return (
            <Flex
              as='li'
              key={id}
              align='center'
              py={3}
              borderTop={i === 0 ? 'none' : `1px solid ${colors.line2}`}
              style={{ gap: 12 }}
            >
              <CoinIcon currency={id} size={40} />
              <Box flex='1' minW='0'>
                <Text fontSize='15px' fontWeight='700'>{coin.name}</Text>
                <Box h='4px' mt={2} maxW='140px' bg={colors.line2} borderRadius='999px' overflow='hidden' aria-hidden='true'>
                  <Box h='4px' w={`${share}%`} bg={coin.color} />
                </Box>
              </Box>
              <Box textAlign='right' flexShrink={1} minW='0' maxW='50%'>
                <Text fontSize='15px' fontWeight='700' wordBreak='break-all'>{user ? usd(value) : '—'}</Text>
                <Text fontSize='13px' color={colors.ink3}>{coin.symbol} · {share}%</Text>
              </Box>
            </Flex>
          );
        })}
      </Box>
    </Panel>
  );
};

export default Total;
