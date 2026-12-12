import React, { lazy, Suspense } from 'react';
import { Box, Flex, Heading, Text, Spinner } from '@chakra-ui/core';
import { Route, Switch, useLocation } from 'react-router-dom';

import useFetchUserData from '../hooks/useFetchUserData';
import Sidebar from '../components/Sidebar/Sidebar';
import TabBar from '../components/Sidebar/TabBar';
import { pageInfo } from '../components/Sidebar/nav';
import { colors } from '../design/tokens';
import { isFestive } from '../festive/config'; // FESTIVE

const MainNavigation = lazy(() =>
  import('../components/Navigation/MainNavigation/MainNavigation')
);
const Crypto = lazy(() => import('../components/Crypto/Crypto'));
const Deposit = lazy(() => import('../components/Deposit/Deposit'));
const Withdraw = lazy(() => import('../components/Withdraw/Withdraw'));
const Invest = lazy(() => import('../components/Investment/Investment'));
const Account = lazy(() => import('../components/Account/Account'));
const Admin = lazy(() => import('../components/Admin/Admin'));

const Loading = () => (
  <Flex h='50vh' align='center' justify='center'>
    <Spinner thickness='3px' speed='0.65s' emptyColor={colors.line} color={colors.action} size='lg' label='Loading' />
  </Flex>
);

const Dashboard = (props) => {
  const { pathname } = useLocation();
  const {
    data: { user },
  } = useFetchUserData(`/profile`, props.token);

  // Total of all wallets, formatted. Pass a number to format that instead.
  const renderTotalBalance = (currency) => {
    if (!user) return;
    let total = 0;
    const userBal = { ...user.balance };
    for (const cur in userBal) {
      total += userBal[cur];
    }
    if (currency && typeof currency === 'number') total = currency;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(Number(total));
  };

  const { title, sub } = pageInfo(pathname, user);

  return (
    <Flex minH='100vh' bg={colors.page} color={colors.ink}>
      <Sidebar user={user} logoutHandler={props.logoutHandler} />

      <Flex direction='column' flex='1' minW='0'>
        <Suspense fallback={<Box h='64px' bg='white' borderBottom={`1px solid ${colors.line}`} />}>
          <MainNavigation user={user} logoutHandler={props.logoutHandler} />
        </Suspense>

        <Box
          as='main'
          id='main'
          w='full'
          maxW='1184px'
          mx='auto'
          px={{ base: 4, lg: 8 }}
          pt={{ base: 5, lg: isFestive() ? '56px' : 8 }}
          pb={{ base: '96px', lg: 12 }}
        >
          {/* Phones show the title here; desktop shows it in the top bar */}
          <Box d={{ base: 'block', lg: 'none' }} mb={5}>
            <Heading as='h1' fontSize='24px' lineHeight='30px' fontWeight='700'>
              {title}
            </Heading>
            <Text fontSize='14px' color={colors.ink3} mt={1}>{sub}</Text>
          </Box>

          <Suspense fallback={<Loading />}>
            <Switch>
              <Route
                path='/'
                exact
                render={(properties) => (
                  <Crypto
                    {...properties}
                    token={props.token}
                    user={user}
                    totalBal={renderTotalBalance}
                  />
                )}
              />
              <Route
                path='/deposit'
                render={(properties) => (
                  <Deposit {...properties} user={user} token={props.token} />
                )}
              />
              <Route
                path='/invest'
                render={(properties) => <Invest {...properties} user={user} />}
              />
              <Route
                path='/withdraw'
                render={(properties) => (
                  <Withdraw
                    {...properties}
                    user={user}
                    token={props.token}
                    totalBalance={renderTotalBalance}
                  />
                )}
              />
              <Route
                path='/admin'
                render={(properties) => (
                  <Admin {...properties} user={user} token={props.token} />
                )}
              />
              <Route
                path='/account'
                render={(properties) => (
                  <Account
                    {...properties}
                    user={user}
                    totalBalance={renderTotalBalance}
                    logoutHandler={props.logoutHandler}
                  />
                )}
              />
            </Switch>
          </Suspense>
        </Box>
      </Flex>

      <TabBar />
    </Flex>
  );
};

export default Dashboard;
