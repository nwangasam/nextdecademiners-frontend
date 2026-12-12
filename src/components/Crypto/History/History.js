import React, { useMemo, useState } from 'react';
import moment from 'moment';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Flex, Grid, Heading, Text, Tabs, TabList, Tab, TabPanels, TabPanel, Skeleton } from '@chakra-ui/core';
import { FiArrowDown, FiArrowUp } from 'react-icons/fi';

import { colors, usd, COINS } from '../../../design/tokens';
import { planByString } from '../../../design/plans';
import { Panel, Pill, StatusPill, NdmButton, FOCUS_RING } from '../../../design/ui';

const STEP = 8;
const COLS = { base: '40px minmax(0, 1fr) auto', lg: '110px 150px minmax(0, 1fr) 130px 110px' };

const short = (a) => (a && a.length > 14 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a);

const Row = ({ item }) => {
  const dep = item.type === 'deposit';
  const coin = COINS[item.currency];
  const plan = dep ? planByString(item.plan) : null;
  const detail = dep
    ? `${coin ? coin.name : item.currency}${plan ? ` · ${plan.name} plan` : ''}`
    : `To ${short(item.address) || 'your wallet'}`;
  const date = moment(item.date);

  return (
    <Grid as='li' templateColumns={COLS} alignItems='center' columnGap={{ base: 3, lg: 4 }} py={3} borderTop={`1px solid ${colors.line2}`}>
      <Flex
        d={{ lg: 'none' }}
        w='36px'
        h='36px'
        borderRadius='8px'
        align='center'
        justify='center'
        bg={dep ? colors.successTint : colors.actionSoft}
        color={dep ? colors.success : colors.action}
        aria-hidden='true'
      >
        <Box as={dep ? FiArrowDown : FiArrowUp} size='16px' />
      </Flex>

      <Text d={{ base: 'none', lg: 'block' }} fontSize='14px' color={colors.ink2}>{date.format('D MMM YYYY')}</Text>

      <Flex d={{ base: 'none', lg: 'flex' }} align='center' fontSize='14px' fontWeight='600' style={{ gap: 8 }}>
        <Flex w='24px' h='24px' borderRadius='6px' align='center' justify='center' bg={dep ? colors.successTint : colors.actionSoft} color={dep ? colors.success : colors.action} aria-hidden='true'>
          <Box as={dep ? FiArrowDown : FiArrowUp} size='14px' />
        </Flex>
        {dep ? 'Deposit' : 'Withdrawal'}
      </Flex>

      <Box minW='0'>
        <Text d={{ lg: 'none' }} fontSize='14px' fontWeight='700'>{dep ? 'Deposit' : 'Withdrawal'}</Text>
        <Text fontSize='13px' color={colors.ink3} isTruncated>
          <Text as='span' d={{ lg: 'none' }}>{date.format('D MMM')} · </Text>
          {detail}
        </Text>
      </Box>

      <Box textAlign={{ base: 'right', lg: 'left' }}>
        <Text fontSize='14px' fontWeight='700' wordBreak='break-all'>{dep ? '+' : '−'}{usd(item.amount)}</Text>
        <Box d={{ lg: 'none' }} mt='2px'><StatusPill status={item.status} /></Box>
      </Box>

      <Box d={{ base: 'none', lg: 'block' }}><StatusPill status={item.status} /></Box>
    </Grid>
  );
};

const List = ({ items, loading, error }) => {
  const [shown, setShown] = useState(STEP);
  if (loading && items.length === 0) return <Skeleton h='120px' mt={3} />;
  if (error) return <Text fontSize='14px' color={colors.error} py={3}>We could not load your activity. Reload the page to try again.</Text>;
  if (items.length === 0) {
    return (
      <Box py={4}>
        <Text fontSize='14px' color={colors.ink2} mb={3}>Nothing here yet. Your deposits and withdrawals will appear in this list.</Text>
        <NdmButton as={RouterLink} to='/deposit' kind='soft' size='sm'>Make a deposit</NdmButton>
      </Box>
    );
  }
  const visible = items.slice(0, shown);
  return (
    <>
      <Grid d={{ base: 'none', lg: 'grid' }} templateColumns={COLS} columnGap={4} pt={3} pb={2} fontSize='12px' fontWeight='700' letterSpacing='0.06em' color={colors.ink3} textTransform='uppercase'>
        <span>Date</span><span>Type</span><span>Details</span><span>Amount</span><span>Status</span>
      </Grid>
      <Box as='ul'>{visible.map((it) => <Row key={it.type + it._id} item={it} />)}</Box>
      <Flex align='center' justify='space-between' pt={3} borderTop={`1px solid ${colors.line2}`}>
        <Text fontSize='13px' color={colors.ink3}>Showing {visible.length} of {items.length}</Text>
        {shown < items.length && (
          <Box as='button' type='button' onClick={() => setShown((n) => n + STEP)} minH='44px' px={2} fontSize='14px' fontWeight='600' color={colors.action} borderRadius='6px' _hover={{ textDecoration: 'underline' }} _focus={FOCUS_RING}>
            Show more
          </Box>
        )}
      </Flex>
    </>
  );
};

const tabStyle = {
  minH: '44px',
  px: 1,
  mr: { base: 3, md: 6 },
  flexShrink: 0,
  fontSize: '14px',
  fontWeight: '600',
  color: colors.ink3,
  _selected: { color: colors.action, borderBottomColor: colors.action },
  _focus: FOCUS_RING,
};

const History = ({ deposits, withdrawals, ...props }) => {
  const d = (deposits.data && deposits.data.deposits) || [];
  const w = (withdrawals.data && withdrawals.data.withdrawals) || [];
  const loading = deposits.loading || withdrawals.loading;
  const error = deposits.error || withdrawals.error;

  const dep = useMemo(() => d.map((x) => ({ ...x, type: 'deposit', date: x.createdAt })), [d]);
  const wit = useMemo(() => w.map((x) => ({ ...x, type: 'withdrawal', date: x.updatedAt || x.createdAt })), [w]);
  const all = useMemo(() => [...dep, ...wit].sort((a, b) => new Date(b.date) - new Date(a.date)), [dep, wit]);

  return (
    <Panel as='section' aria-labelledby='his-h' {...props}>
      <Heading as='h2' id='his-h' fontSize='18px' fontWeight='700' mb={1}>Activity</Heading>
      <Tabs variant='unstyled'>
        <TabList borderBottom={`1px solid ${colors.line}`} overflowX='auto'>
          <Tab {...tabStyle} borderBottom='2px solid transparent'>All</Tab>
          <Tab {...tabStyle} borderBottom='2px solid transparent'>
            Deposits <Pill tone='neutral' ml={{ base: 1, md: 2 }}>{dep.length}</Pill>
          </Tab>
          <Tab {...tabStyle} borderBottom='2px solid transparent'>
            Withdrawals <Pill tone='neutral' ml={{ base: 1, md: 2 }}>{wit.length}</Pill>
          </Tab>
        </TabList>
        <TabPanels>
          <TabPanel px={0} pb={0}><List items={all} loading={loading} error={error} /></TabPanel>
          <TabPanel px={0} pb={0}><List items={dep} loading={loading} error={error} /></TabPanel>
          <TabPanel px={0} pb={0}><List items={wit} loading={loading} error={error} /></TabPanel>
        </TabPanels>
      </Tabs>
    </Panel>
  );
};

export default History;
