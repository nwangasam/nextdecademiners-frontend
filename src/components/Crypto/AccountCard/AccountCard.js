import React, { memo } from 'react';
import moment from 'moment';
import { Box, Flex, Heading, Text } from '@chakra-ui/core';
import { FiCheck } from 'react-icons/fi';

import { colors } from '../../../design/tokens';
import { Panel, Pill } from '../../../design/ui';

const Row = ({ label, value, first }) => (
  <Flex direction={{ base: 'column', sm: 'row' }} justify='space-between' align={{ base: 'flex-start', sm: 'baseline' }} py={3} borderTop={first ? 'none' : `1px solid ${colors.line2}`} style={{ gap: 16 }}>
    <Text fontSize='14px' color={colors.ink3} flexShrink={0}>{label}</Text>
    <Text fontSize='14px' fontWeight='600' textAlign={{ base: 'left', sm: 'right' }} overflowWrap='anywhere' minW='0'>{value}</Text>
  </Flex>
);

// Account details and, when one was uploaded, the ID document
const AccountCard = ({ user, ...props }) => {
  if (!user || !user.upgradedTo) return null;
  return (
    <Panel as='section' aria-labelledby='acc-h' {...props}>
      <Flex align='center' justify='space-between' wrap='wrap' mb={1} style={{ gap: 8 }}>
        <Heading as='h2' id='acc-h' fontSize='18px' fontWeight='700'>Account details</Heading>
        <Pill tone='success' icon={FiCheck}>Account upgraded</Pill>
      </Flex>
      <Row first label='Name' value={user.name} />
      <Row label='Email' value={user.email} />
      <Row label='Referral' value={user.referalEmail || 'None'} />
      <Row label='Date joined' value={user.createdAt ? moment(user.createdAt).format('D MMM YYYY') : '—'} />
      {user.idUrl && (
        <Box mt={3}>
          <Box as='img' src={user.idUrl} alt='Identity document on file' w='full' maxW='360px' borderRadius='8px' border={`1px solid ${colors.line}`} />
        </Box>
      )}
    </Panel>
  );
};

export default memo(AccountCard);
