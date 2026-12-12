import React from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Box, Flex, Text } from '@chakra-ui/core';

import { colors } from '../../design/tokens';
import { FOCUS_RING } from '../../design/ui';
import { NAV, isActive } from './nav';

// Phone and tablet navigation: the same five places, one tap away
const TabBar = () => {
  const { pathname } = useLocation();
  return (
    <Box
      as='nav'
      aria-label='Main'
      d={{ base: 'block', lg: 'none' }}
      pos='fixed'
      left='0'
      right='0'
      bottom='0'
      zIndex='sticky'
      bg='white'
      borderTop={`1px solid ${colors.line}`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <Flex as='ul' maxW='560px' mx='auto'>
        {NAV.map((item) => {
          const active = isActive(item, pathname);
          return (
            <Box as='li' key={item.to} flex='1' minW='0'>
              <Flex
                as={RouterLink}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                direction='column'
                align='center'
                justify='center'
                minH='64px'
                color={active ? colors.action : colors.ink3}
                _hover={{ color: colors.action, textDecoration: 'none' }}
                _focus={FOCUS_RING}
              >
                <Box as={item.icon} size='22px' aria-hidden='true' />
                <Text fontSize='12px' fontWeight={active ? '700' : '600'} mt='4px' lineHeight='14px'>
                  {item.short}
                </Text>
              </Flex>
            </Box>
          );
        })}
      </Flex>
    </Box>
  );
};

export default TabBar;
