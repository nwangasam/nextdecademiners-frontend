import React from 'react';
import { Box, Grid, Text, Tabs, TabList, Tab, TabPanels } from '@chakra-ui/core';

import Users from './Users/Users';
import Deposits from './Deposits/Deposits';
import Withdrawals from './Withdrawals/Withdrawals';

import useDataTotals from '../../hooks/useDataTotals';
import { colors } from '../../design/tokens';
import { Panel, Pill, FOCUS_RING } from '../../design/ui';

const tabStyle = {
  minH: '44px',
  px: 1,
  mr: { base: 4, md: 6 },
  fontSize: '14px',
  fontWeight: '600',
  color: colors.ink3,
  borderBottom: '2px solid transparent',
  _selected: { color: colors.action, borderBottomColor: colors.action },
  _focus: FOCUS_RING,
};

const Admin = (props) => {
  const { total, error } = useDataTotals(props.token);

  const stats = [
    { text: 'Users', total: total.users },
    { text: 'Deposits', total: total.deposits },
    { text: 'Withdrawals', total: total.withdrawals },
  ];

  return (
    <Box>
      <Grid templateColumns={{ base: 'repeat(3, minmax(0, 1fr))' }} gap={{ base: 3, md: 5 }} mb={5}>
        {stats.map((s) => (
          <Panel key={s.text} p={{ base: 3, md: 5 }}>
            <Text fontSize='13px' color={colors.ink3}>{s.text}</Text>
            <Text fontSize={{ base: '22px', md: '32px' }} fontWeight='700' lineHeight='1.2' color={error ? colors.error : colors.ink}>
              {error ? '—' : s.total}
            </Text>
          </Panel>
        ))}
      </Grid>

      <Panel p={{ base: 4, md: 5 }}>
        <Tabs variant='unstyled'>
          <TabList borderBottom={`1px solid ${colors.line}`}>
            {stats.map((s) => (
              <Tab key={s.text} {...tabStyle}>
                {s.text}
                {!error && <Pill tone='neutral' ml={2} d={{ base: 'none', sm: 'inline-flex' }}>{s.total}</Pill>}
              </Tab>
            ))}
          </TabList>
          <TabPanels>
            <Users token={props.token} />
            <Deposits token={props.token} />
            <Withdrawals token={props.token} />
          </TabPanels>
        </Tabs>
      </Panel>
    </Box>
  );
};

export default Admin;
