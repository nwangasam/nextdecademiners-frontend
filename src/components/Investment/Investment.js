import React from 'react';
import { Box, Heading, Text } from '@chakra-ui/core';

import { colors, usd } from '../../design/tokens';
import { PLANS } from '../../design/plans';
import InvestmentPlan from './plan';
import { Panel } from '../../design/ui';


const Investment = ({ user }) => {
  const silver = PLANS.find((p) => p.id === 'silver');
  const cycle = (1000 * parseFloat(silver.rate)) / 100;
  return (
    <Box>
      <InvestmentPlan isAuth user={user} />
      <Panel mt={5}>
        <Heading as='h2' fontSize='16px' fontWeight='700' mb={1}>What {usd(1000)} on Silver earns</Heading>
        <Text fontSize='14px' color={colors.ink2}>
          Silver pays {silver.rate} of your deposit {silver.every}: {usd(cycle)} per cycle.
        </Text>
      </Panel>
    </Box>
  );
};

export default Investment;
