import React from 'react';
import {
  Box,
  Flex,
  Heading,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from '@chakra-ui/core';
import { FiChevronDown } from 'react-icons/fi';

import { colors, COINS } from '../../design/tokens';
import { CoinIcon, FOCUS_RING } from '../../design/ui';

// coinlib widget ids for each currency
const API_IDS = { bitcoin: '859', ethereum: '145', 'bitcoin-cash': '157' };

const Chart = (props) => {
  const [currencyId, setCurrencyId] = React.useState('bitcoin');
  const coin = COINS[currencyId];

  return (
    <Box as='section' aria-labelledby='chart-h' bg={colors.navy} color='white' borderRadius='16px' p={{ base: 4, md: 5 }} {...props}>
      <Flex align='center' justify='space-between' mb={3}>
        <Heading as='h2' id='chart-h' fontSize='18px' fontWeight='700'>Market</Heading>
        <Menu>
          <MenuButton
            as='button'
            aria-label={`Chart currency: ${coin.name}. Change currency`}
            d='flex'
            alignItems='center'
            minH='44px'
            px={3}
            borderRadius='8px'
            bg={colors.navy2}
            fontSize='14px'
            fontWeight='600'
            _hover={{ bg: '#2C3C61' }}
            _focus={FOCUS_RING}
          >
            <Flex align='center'>
              <CoinIcon currency={currencyId} size={24} mr={2} />
              {coin.name}
              <Box as={FiChevronDown} size='16px' ml={2} aria-hidden='true' />
            </Flex>
          </MenuButton>
          <MenuList color={colors.ink} zIndex='popover'>
            {Object.values(COINS).map((c) => (
              <MenuItem key={c.id} minH='44px' onClick={() => setCurrencyId(c.id)}>
                <CoinIcon currency={c.id} size={24} mr={3} />
                {c.name} ({c.symbol})
              </MenuItem>
            ))}
          </MenuList>
        </Menu>
      </Flex>
      <Box
        as='iframe'
        title={`${coin.name} live price chart`}
        src={`https://widget.coinlib.io/widget?type=chart&theme=dark&coin_id=${API_IDS[currencyId]}&pref_coin_id=1505`}
        w='100%'
        h={{ base: '340px', lg: '420px' }}
        borderRadius='8px'
        style={{ border: 0, display: 'block' }}
      />
    </Box>
  );
};

export default React.memo(Chart);
