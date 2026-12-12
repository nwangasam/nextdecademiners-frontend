import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Flex, Grid, Text } from '@chakra-ui/core';
import { FiCheck } from 'react-icons/fi';

import { colors } from '../../design/tokens';
import { PLANS, planRange } from '../../design/plans';
import { Panel, Pill, PlanBadge, NdmButton } from '../../design/ui';

// The four plans. Signed in, a card leads to a deposit with that plan chosen.
const Plan = ({ isAuth, user }) => (
  <Grid templateColumns={{ base: '1fr', md: 'repeat(2, minmax(0, 1fr))', xl: 'repeat(4, minmax(0, 1fr))' }} gap={4}>
    {PLANS.map((p) => {
      const mine = isAuth && user && user.upgradedTo === p.name;
      return (
        <Panel
          key={p.id}
          as='section'
          aria-labelledby={`plan-${p.id}`}
          p={5}
          border={`${mine ? 2 : 1}px solid ${mine ? colors.action : colors.line}`}
          pos='relative'
          d='flex'
          flexDirection='column'
        >
          {mine && <Pill tone='action' pos='absolute' top='16px' right='16px'>Your plan</Pill>}
          <PlanBadge plan={p} size={52} />
          <Text id={`plan-${p.id}`} mt={4} fontSize='12px' fontWeight='700' letterSpacing='0.1em' color={colors.ink2} textTransform='uppercase'>
            {p.name} plan
          </Text>
          <Text mt={2} fontSize='36px' lineHeight='1.1' fontWeight='700'>
            {p.rate}
            <Text as='span' fontSize='14px' fontWeight='500' color={colors.ink3} ml={2}>{p.every}</Text>
          </Text>
          <Text mt={3} fontSize='14px' color={colors.ink2} minH={{ xl: '40px' }}>{p.blurb}</Text>
          <Box as='ul' mt={4} pt={4} borderTop={`1px solid ${colors.line2}`} flex='1'>
            {[`Deposit ${planRange(p)}`, 'BTC, ETH or BCH', 'Withdraw any time'].map((t) => (
              <Flex as='li' key={t} align='center' fontSize='14px' mb={2}>
                <Box as={FiCheck} size='16px' color={colors.success} mr={2} flexShrink={0} aria-hidden='true' />
                {t}
              </Flex>
            ))}
          </Box>
          <NdmButton
            as={RouterLink}
            to={isAuth ? `/deposit?plan=${p.id}` : '/auth/signup'}
            kind={mine ? 'soft' : 'primary'}
            w='full'
            mt={3}
          >
            {isAuth ? `Invest in ${p.name}` : 'Sign up'}
          </NdmButton>
        </Panel>
      );
    })}
  </Grid>
);

export default Plan;
