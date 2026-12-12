import React from 'react';
import { Link as RouterLink, useHistory, useLocation } from 'react-router-dom';
import {
  Box,
  Flex,
  Heading,
  Text,
  Image,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
} from '@chakra-ui/core';
import { FiChevronDown, FiShield, FiUser, FiLogOut } from 'react-icons/fi';

import logo from '../../../assets/images/logo.png';
import { colors } from '../../../design/tokens';
import { FOCUS_RING } from '../../../design/ui';
import { pageInfo } from '../../Sidebar/nav';
import { FestiveGarland, FestiveHat } from '../../../festive/Festive'; // FESTIVE
import { isFestive } from '../../../festive/config'; // FESTIVE

const initials = (name) =>
  (name || '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

const Avatar = ({ name }) => (
  <Flex
    align='center'
    justify='center'
    w='36px'
    h='36px'
    borderRadius='999px'
    bg={colors.actionSoft}
    color={colors.action}
    fontSize='13px'
    fontWeight='700'
    flexShrink={0}
    aria-hidden='true'
  >
    {initials(name) || <Box as={FiUser} size='16px' />}
  </Flex>
);

// Top bar: the page title on desktop, the logo on phones, and the account menu
const MainNavigation = ({ user, logoutHandler }) => {
  const { pathname } = useLocation();
  const history = useHistory();
  const { title, sub } = pageInfo(pathname, user);

  return (
    <Flex
      as='header'
      pos='sticky'
      top='0'
      zIndex='sticky'
      h='64px'
      px={{ base: 4, lg: 8 }}
      align='center'
      justify='space-between'
      bg='white'
      borderBottom={`1px solid ${colors.line}`}
    >
      <Box d={{ base: 'none', lg: 'block' }}>
        <Heading as='h1' fontSize='20px' lineHeight='26px' fontWeight='700' color={colors.ink}>
          {title}
        </Heading>
        <Text fontSize='13px' color={colors.ink3}>{sub}</Text>
      </Box>

      <Box d={{ base: 'block', lg: 'none' }}>
        <FestiveHat left={-8} top={-13}>{/* FESTIVE */}
          <RouterLink to='/' aria-label='NextDecadeMiners overview'>
            <Image src={logo} alt='NextDecadeMiners' h='28px' />
          </RouterLink>
        </FestiveHat>
      </Box>

      <Menu>
        <MenuButton
          as='button'
          aria-label='Account menu'
          d='flex'
          alignItems='center'
          minH='44px'
          px={1}
          borderRadius='999px'
          bg='transparent'
          _hover={{ bg: colors.page }}
          _focus={FOCUS_RING}
        >
          <Flex align='center'>
          <Avatar name={user && user.name} />
          <Text
            d={{ base: 'none', md: 'block' }}
            ml={3}
            fontSize='14px'
            fontWeight='600'
            color={colors.ink}
            maxW='180px'
            isTruncated
          >
            {user && user.name}
          </Text>
          <Box as={FiChevronDown} size='16px' ml={2} color={colors.ink3} d={{ base: 'none', md: 'block' }} aria-hidden='true' />
          </Flex>
        </MenuButton>
        <MenuList zIndex='popover' minW='200px'>
          <MenuItem minH='44px' onClick={() => history.push('/account')}>
            <Box as={FiUser} size='16px' mr={3} aria-hidden='true' /> Profile
          </MenuItem>
          {user && user.isAdmin && (
            <MenuItem minH='44px' onClick={() => history.push('/admin')}>
              <Box as={FiShield} size='16px' mr={3} aria-hidden='true' /> Admin
            </MenuItem>
          )}
          <MenuDivider />
          <MenuItem minH='44px' onClick={() => logoutHandler()}>
            <Box as={FiLogOut} size='16px' mr={3} aria-hidden='true' /> Sign out
          </MenuItem>
        </MenuList>
      </Menu>

      {/* FESTIVE */}
      <Box pos='absolute' left='0' right='0' top='64px' h='0' d={{ base: 'none', md: isFestive() ? 'block' : 'none' }}>
        <FestiveGarland />
      </Box>
    </Flex>
  );
};

export default MainNavigation;
