import React, { memo } from 'react';
import moment from 'moment';
import { Flex, Box, Text } from '@chakra-ui/core';
import { FiTrash2 } from 'react-icons/fi';

import { colors } from '../../../design/tokens';
import { NdmButton } from '../../../design/ui';

const initials = (name) =>
  (name || '').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

const User = ({ user, handleDeletingUser, elRef }) => (
  <Flex as='article' ref={elRef} align='center' py={3} borderBottom={`1px solid ${colors.line2}`} style={{ gap: 12 }}>
    <Flex w='40px' h='40px' borderRadius='999px' bg={colors.actionSoft} color={colors.action} align='center' justify='center' fontSize='13px' fontWeight='700' flexShrink={0} aria-hidden='true'>
      {initials(user.name)}
    </Flex>
    <Box flex='1' minW='0'>
      <Text fontSize='15px' fontWeight='700' isTruncated>{user.name}</Text>
      <Text fontSize='13px' color={colors.ink2} isTruncated>{user.email}</Text>
      <Text fontSize='13px' color={colors.ink3} isTruncated>
        Referral: {user.referalEmail ? user.referalEmail : 'None'} · Joined {moment(user.createdAt).format('D MMM YYYY')}
      </Text>
    </Box>
    <NdmButton kind='danger' size='sm' icon={FiTrash2} onClick={handleDeletingUser} aria-label={`Delete ${user.name}`}>
      <Box as='span' d={{ base: 'none', md: 'inline' }}>Delete</Box>
    </NdmButton>
  </Flex>
);

export default memo(User, (prev, next) => {
  if (!prev.loading && prev.user._id === next.user._id) return true;
  return false;
});
