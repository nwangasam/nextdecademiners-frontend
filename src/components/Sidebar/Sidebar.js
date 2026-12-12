import React from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Box, Flex, Text, Image } from '@chakra-ui/core';
import { FiMessageCircle, FiLogOut, FiShield } from 'react-icons/fi';

import logo from '../../assets/images/logo.png';
import { colors } from '../../design/tokens';
import { FOCUS_RING, openSupportChat } from '../../design/ui';
import { FestiveHat } from '../../festive/Festive'; // FESTIVE
import { NAV, isActive } from './nav';

const ITEM = {
  display: 'flex',
  alignItems: 'center',
  minH: '44px',
  px: 3,
  borderRadius: '8px',
  fontSize: '14px',
  fontWeight: '600',
  transition: 'background-color .15s ease, color .15s ease',
  _focus: FOCUS_RING,
};

const NavLink = ({ item, active }) => (
  <Box
    as={RouterLink}
    to={item.to}
    aria-current={active ? 'page' : undefined}
    bg={active ? colors.actionSoft : 'transparent'}
    color={active ? colors.action : colors.ink2}
    _hover={{ bg: active ? colors.actionSoft : colors.page, color: active ? colors.action : colors.ink, textDecoration: 'none' }}
    {...ITEM}
  >
    <Box as={item.icon} size='18px' mr={3} aria-hidden='true' />
    {item.label}
  </Box>
);

// Desktop navigation. Below 1024px the TabBar takes over.
const Sidebar = ({ user, logoutHandler }) => {
  const { pathname } = useLocation();
  const items = user && user.isAdmin ? [...NAV, { to: '/admin', label: 'Admin', icon: FiShield }] : NAV;

  return (
    <Flex
      as='aside'
      d={{ base: 'none', lg: 'flex' }}
      direction='column'
      w='248px'
      flexShrink={0}
      h='100vh'
      pos='sticky'
      top='0'
      bg='white'
      borderRight={`1px solid ${colors.line}`}
      px={4}
      pt={6}
      pb={5}
    >
      <Box px={2} mb={8}>
        <FestiveHat left={-8} top={-14}>{/* FESTIVE */}
          <RouterLink to='/' aria-label='NextDecadeMiners overview'>
            <Image src={logo} alt='NextDecadeMiners' h='32px' />
          </RouterLink>
        </FestiveHat>
      </Box>

      <Box as='nav' aria-label='Main'>
        <Flex as='ul' direction='column' style={{ gap: 4 }}>
          {items.map((item) => (
            <li key={item.to}>
              <NavLink item={item} active={isActive(item, pathname)} />
            </li>
          ))}
        </Flex>
      </Box>

      <Box mt='auto'>
        <Box bg={colors.page} borderRadius='12px' p={4} mb={3}>
          <Flex align='center' mb={1} color={colors.ink}>
            <Box as={FiMessageCircle} size='16px' mr={2} aria-hidden='true' />
            <Text fontSize='14px' fontWeight='700'>Need help?</Text>
          </Flex>
          <Text fontSize='13px' lineHeight='20px' color={colors.ink2} mb={3}>
            Chat with support about deposits, withdrawals or your account.
          </Text>
          <Box
            as='button'
            type='button'
            onClick={openSupportChat}
            fontSize='13px'
            fontWeight='700'
            color={colors.action}
            minH='44px'
            borderRadius='6px'
            _hover={{ textDecoration: 'underline' }}
            _focus={FOCUS_RING}
          >
            Chat with us
          </Box>
        </Box>
        <Box
          as='button'
          type='button'
          onClick={() => logoutHandler()}
          w='full'
          textAlign='left'
          bg='transparent'
          color={colors.ink2}
          _hover={{ bg: colors.page, color: colors.ink }}
          {...ITEM}
        >
          <Box as={FiLogOut} size='18px' mr={3} aria-hidden='true' />
          Sign out
        </Box>
      </Box>
    </Flex>
  );
};

export default Sidebar;
