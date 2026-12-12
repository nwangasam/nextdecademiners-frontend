import React from 'react';
import moment from 'moment';
import { Box, Flex, Grid, Heading, Text } from '@chakra-ui/core';
import { FiCheck, FiLogOut, FiInfo } from 'react-icons/fi';

import { colors } from '../../design/tokens';
import { Panel, Pill, NdmButton, openSupportChat } from '../../design/ui';

const Field = ({ label, value }) => (
  <Box>
    <Text as='dt' fontSize='13px' fontWeight='700' color={colors.ink3} mb={1}>{label}</Text>
    <Text as='dd' fontSize='16px' fontWeight='600' wordBreak='break-all'>{value || '—'}</Text>
  </Box>
);

const initials = (name) =>
  (name || '').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

const Account = ({ user, logoutHandler }) => (
  <Grid templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(0, 720px)' }} gap={5}>
    <Panel as='section' aria-labelledby='prof-h' p={{ base: 5, md: '28px' }}>
      <Flex align='center' justify='space-between' wrap='wrap' mb={6} style={{ gap: 12 }}>
        <Flex align='center' style={{ gap: 16 }}>
          <Flex w='56px' h='56px' borderRadius='999px' bg={colors.actionSoft} color={colors.action} align='center' justify='center' fontSize='20px' fontWeight='700' aria-hidden='true'>
            {initials(user && user.name)}
          </Flex>
          <Box>
            <Heading as='h2' id='prof-h' fontSize='20px' fontWeight='700'>{user ? user.name : ' '}</Heading>
            {user && user.createdAt && (
              <Text fontSize='14px' color={colors.ink3}>Member since {moment(user.createdAt).format('D MMM YYYY')}</Text>
            )}
          </Box>
        </Flex>
        {user && user.upgradedTo && <Pill tone='success' icon={FiCheck}>{user.upgradedTo} account</Pill>}
      </Flex>

      <Grid as='dl' templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={5}>
        <Field label='Full name' value={user && user.name} />
        <Field label='Email address' value={user && user.email} />
        <Field label='Referred by' value={user && (user.referalEmail || 'None')} />
        {user && user.phone && <Field label='Phone number' value={user.phone} />}
        {user && user.address && <Field label='Address' value={user.address} />}
      </Grid>

      <Flex bg={colors.actionSoft} color={colors.action} borderRadius='8px' p={4} mt={6} align='flex-start'>
        <Box as={FiInfo} size='18px' mr={3} mt='2px' flexShrink={0} aria-hidden='true' />
        <Box>
          <Text fontSize='14px' fontWeight='700'>Need to change your details?</Text>
          <Text fontSize='14px' color={colors.ink2} mt={1}>
            Chat with support and we’ll update them for you.{' '}
            <Box as='button' type='button' onClick={openSupportChat} color={colors.action} fontWeight='700' textDecoration='underline' borderRadius='4px'>
              Chat with us
            </Box>
          </Text>
        </Box>
      </Flex>
    </Panel>

    <Panel as='section' aria-labelledby='sess-h' p={{ base: 5, md: '28px' }}>
      <Heading as='h2' id='sess-h' fontSize='18px' fontWeight='700' mb={2}>Session</Heading>
      <Text fontSize='14px' color={colors.ink2} mb={4}>
        You’re signed in on this device. Sessions end automatically after 24 hours.
      </Text>
      <NdmButton kind='danger' icon={FiLogOut} onClick={() => logoutHandler()}>Sign out</NdmButton>
    </Panel>
  </Grid>
);

export default Account;
