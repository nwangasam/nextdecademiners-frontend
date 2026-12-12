import React from 'react';
import moment from 'moment';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Flex, Heading, Text, Skeleton } from '@chakra-ui/core';

import { colors, usd, COINS } from '../../../design/tokens';
import { planByString } from '../../../design/plans';
import { Panel, Pill, PlanBadge, FOCUS_RING } from '../../../design/ui';

// Deposits that are earning (confirmed) or stopped by an admin (paused)
const Investments = ({ deposits, ...props }) => {
  const { data, loading, error } = deposits;
  const list = ((data && data.deposits) || []).filter((d) => d.status === 'confirmed' || d.status === 'paused');

  return (
    <Panel as='section' aria-labelledby='inv-h' {...props}>
      <Flex align='center' justify='space-between' mb={2}>
        <Heading as='h2' id='inv-h' fontSize='18px' fontWeight='700'>Investments</Heading>
        <Box
          as={RouterLink}
          to='/invest'
          fontSize='14px'
          fontWeight='600'
          color={colors.action}
          borderRadius='4px'
          _hover={{ textDecoration: 'underline' }}
          _focus={FOCUS_RING}
        >
          See plans
        </Box>
      </Flex>

      {loading && !data.deposits && <Skeleton h='56px' mt={3} />}
      {error && <Text fontSize='14px' color={colors.error} py={3}>We could not load your investments. Reload the page to try again.</Text>}
      {!loading && !error && list.length === 0 && (
        <Text fontSize='14px' color={colors.ink2} py={3}>
          You have no active investments yet. A deposit starts earning once it is confirmed.
        </Text>
      )}

      <Box as='ul'>
        {list.map((d, i) => {
          const plan = planByString(d.plan);
          const coin = COINS[d.currency];
          const paused = d.status === 'paused';
          return (
            <Flex
              as='li'
              key={d._id}
              align='center'
              py={3}
              borderTop={i === 0 ? 'none' : `1px solid ${colors.line2}`}
              style={{ gap: 12 }}
            >
              <PlanBadge plan={plan} size={40} opacity={paused ? 0.55 : 1} />
              <Box flex='1' minW='0'>
                <Flex align='center' wrap='wrap' style={{ gap: 8 }}>
                  <Text fontSize='15px' fontWeight='700'>{plan ? `${plan.name} plan` : d.plan}</Text>
                  <Pill tone={paused ? 'warning' : 'success'}>{paused ? 'Paused' : 'Active'}</Pill>
                </Flex>
                <Text fontSize='13px' color={colors.ink3} mt='2px'>
                  {plan ? `${plan.rate} ${plan.every}` : d.plan}
                  {coin ? ` · ${coin.name}` : ''}
                </Text>
              </Box>
              <Box textAlign='right' flexShrink={1} minW='0' maxW='50%'>
                <Text fontSize='15px' fontWeight='700' wordBreak='break-all'>{usd(d.amount)}</Text>
                <Text fontSize='13px' color={colors.ink3}>{moment(d.createdAt).format('D MMM YYYY')}</Text>
              </Box>
            </Flex>
          );
        })}
      </Box>
    </Panel>
  );
};

export default Investments;
