import { theme } from '@chakra-ui/core';

import { colors } from './design/tokens';

export default {
  ...theme,
  colors: {
    ...theme.colors,
    ndm: colors,
  },
  fonts: {
    body: 'Montserrat',
    heading: 'Montserrat',
    mono: 'Menlo, monospace',
  },
};
