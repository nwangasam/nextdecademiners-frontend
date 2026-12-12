import React, { useEffect, useRef, useState, Suspense, lazy } from 'react';
import { Link as RouterLink, Route, Switch, useHistory } from 'react-router-dom';
import axios from 'axios';
import {
  Box,
  Flex,
  Grid,
  SimpleGrid,
  Heading,
  Text,
  Image,
  Spinner,
  Link,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
  AccordionIcon,
} from '@chakra-ui/core';
import {
  FiTrendingUp,
  FiDollarSign,
  FiUsers,
  FiCalendar,
  FiShield,
  FiCheck,
  FiMenu,
  FiX,
  FiMessageCircle,
  FiFileText,
  FiArrowUpRight,
} from 'react-icons/fi';
import { motion } from 'framer-motion';

import '../../App.css';
import logoSrc from '../../assets/images/logo.png';
import certificateSrc from '../../assets/images/certificate.png';
import heroArt from '../../assets/illustrations/hero.svg';
import spotEasy from '../../assets/illustrations/spot-easy.svg';
import spotTeam from '../../assets/illustrations/spot-team.svg';
import spotSupport from '../../assets/illustrations/spot-support.svg';

import { colors, usd, COINS, CONTAINER } from '../../design/tokens';
import { PLANS, planRange } from '../../design/plans';
import { NdmButton, CoinIcon, PlanBadge, Eyebrow, openSupportChat, FOCUS_RING } from '../../design/ui';
import { questions } from './faq';
import { FestiveGarland, FestiveHat, FestivePill, FestiveSnow } from '../../festive/Festive'; // FESTIVE

const Faq = lazy(() => import('./faq'));

const PRICES_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,bitcoin-cash&vs_currencies=usd&include_24hr_change=true';

const FEATURES = [
  [FiTrendingUp, 'Earn profit hourly'],
  [FiDollarSign, 'Deposit as low as $100'],
  [FiUsers, '50+ expert traders'],
  [FiCalendar, 'Long term program'],
];

const STEPS = [
  ['Create your account', 'Sign up with your name and email. It takes about a minute.'],
  ['Deposit and pick a plan', 'Send Bitcoin, Ethereum or Bitcoin Cash and choose from Bronze to Platinum.'],
  ['Earn and withdraw', 'Profit is added every cycle. Withdraw to your own wallet when you like.'],
];

const WHY = [
  [
    spotEasy,
    'Easy to use',
    "Whether you are a beginner or a veteran in online investment, you will find our platform easy to use. It's designed to be easy to navigate on every device.",
  ],
  [
    spotTeam,
    'Professional team',
    'We have a team of experienced and qualified financial analysts who are developing new strategies.',
  ],
  [
    spotSupport,
    '24/7 support',
    'We provide support through mail and live chat for a professional, fast and effective response. Phone support is provided 24/7 for our VIP members.',
  ],
];

const sectionPad = { py: { base: 12, md: 20 } };

const Inset = ({ children }) => (
  <Box bg='white' border='1px solid' borderColor={colors.line} borderRadius='12px' p={4} mb={5} aria-hidden='true' data-ui=''>
    {children}
  </Box>
);

// What each step looks like in the app
const STEP_VISUALS = [
  <Inset key='signup'>
    <Text fontSize='12px' fontWeight='600' color={colors.ink3} mb={1}>
      Full name
    </Text>
    <Box h='34px' borderRadius='6px' border='2px solid' borderColor={colors.action} mb={3} />
    <Flex justify='flex-end'>
      <Box bg={colors.action} color='white' fontSize='12px' fontWeight='600' borderRadius='6px' px={3} py='7px'>
        Create account
      </Box>
    </Flex>
  </Inset>,
  <Inset key='deposit'>
    <Flex align='center' justify='space-between'>
      <Flex>
        {['bitcoin', 'ethereum', 'bitcoin-cash'].map((c, i) => (
          <CoinIcon key={c} currency={c} size={32} ml={i ? '-6px' : 0} border='2px solid white' />
        ))}
      </Flex>
      <Flex align='center' bg={colors.actionSoft} borderRadius='999px' pl={1} pr={3} py='4px'>
        <PlanBadge plan={PLANS[1]} size={24} mr={2} />
        <Text fontSize='12px' fontWeight='600' color={colors.action}>
          Silver · 4%
        </Text>
      </Flex>
    </Flex>
    <Box mt={3} h='6px' borderRadius='999px' bg={colors.line2}>
      <Box w='60%' h='6px' borderRadius='999px' bg={colors.action} />
    </Box>
  </Inset>,
  <Inset key='earn'>
    <Flex align='center'>
      <Flex align='center' justify='center' w='32px' h='32px' borderRadius='8px' bg={colors.successTint} color={colors.success} mr={3}>
        <Box as={FiArrowUpRight} size='18px' />
      </Flex>
      <Box flex='1'>
        <Text fontSize='13px' fontWeight='600' color={colors.ink}>
          Profit added
        </Text>
        <Text fontSize='12px' color={colors.ink3}>
          $1,000 on Silver, one cycle
        </Text>
      </Box>
      <Text fontSize='14px' fontWeight='700' color={colors.success}>
        +$40.00
      </Text>
    </Flex>
  </Inset>,
];

// Live prices; the strip hides itself when they can't be loaded
const usePrices = () => {
  const [state, setState] = useState({ prices: null, asAt: null });
  useEffect(() => {
    let alive = true;
    axios
      .get(PRICES_URL)
      .then(({ data }) => alive && setState({ prices: data, asAt: new Date() }))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return state;
};

const Ticker = () => {
  const { prices, asAt } = usePrices();
  if (!prices) return null;
  return (
    <Flex {...CONTAINER} wrap='wrap' align='center' mt={1} mb={2} aria-label='Live prices'>
      {Object.values(COINS).map((c) => {
        const p = prices[c.id];
        if (!p) return null;
        const chg = p.usd_24h_change || 0;
        return (
          <Flex key={c.id} align='center' bg={colors.navy2} borderRadius='999px' h='34px' pl={2} pr={3} mr={2} mb={2}>
            <CoinIcon currency={c.id} size={20} mr={2} />
            <Text fontSize='12px' fontWeight='700' color='white' mr={2}>
              {c.symbol}
            </Text>
            <Text fontSize='12px' color={colors.onDark2} mr={2}>
              {usd(p.usd)}
            </Text>
            <Text fontSize='12px' fontWeight='600' color={chg >= 0 ? 'white' : colors.onDark2} d={{ base: 'none', sm: 'block' }}>
              {chg >= 0 ? '+' : '−'}
              {Math.abs(chg).toFixed(2)}%
            </Text>
          </Flex>
        );
      })}
      {asAt && (
        <Text fontSize='11px' color={colors.onDark2} mb={2} d={{ base: 'none', md: 'block' }}>
          Prices as at {asAt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
        </Text>
      )}
    </Flex>
  );
};

const NavBar = ({ go, links }) => {
  const [open, setOpen] = useState(false);
  return (
    <Box as='header' pos='relative' zIndex={3}>
      <Flex {...CONTAINER} as='nav' h={{ base: '64px', md: '72px' }} align='center' justify='space-between'>
        <Link as={RouterLink} to='/' aria-label='NextDecadeMiners home' d='flex' alignItems='center' minH='44px' _focus={FOCUS_RING}>
          <FestiveHat left={-4} top={-10} size={26}> {/* FESTIVE */}
            <Image src={logoSrc} alt='NextDecadeMiners' h={{ base: '28px', md: '34px' }} />
          </FestiveHat> {/* FESTIVE */}
        </Link>
        <Flex as='ul' d={{ base: 'none', lg: 'flex' }} style={{ listStyle: 'none' }} m={0} p={0}>
          {links.map(([label, target]) => (
            <Box as='li' key={label} mx={4}>
              <Link as='button' onClick={() => go(target)} fontSize='14px' fontWeight='500' color={colors.onDark2} _hover={{ color: 'white' }} _focus={FOCUS_RING} minH='44px'>
                {label}
              </Link>
            </Box>
          ))}
        </Flex>
        <Flex align='center' d={{ base: 'none', md: 'flex' }}>
          <NdmButton as={RouterLink} to='/auth/login' kind='ghost' size='sm' color='white' _hover={{ bg: colors.navy2 }} mr={2}>
            Log in
          </NdmButton>
          <NdmButton as={RouterLink} to='/auth/signup' size='sm'>
            Get started
          </NdmButton>
        </Flex>
        <Box
          as='button'
          d={{ base: 'flex', md: 'none' }}
          alignItems='center'
          justifyContent='center'
          w='44px'
          h='44px'
          color='white'
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Box as={open ? FiX : FiMenu} size='24px' />
        </Box>
      </Flex>
      {open && (
        <Box d={{ md: 'none' }} bg={colors.navy2} px={4} py={3}>
          {links.map(([label, target]) => (
            <Box
              as='button'
              key={label}
              d='block'
              w='full'
              textAlign='left'
              py={3}
              minH='48px'
              color='white'
              fontWeight='500'
              onClick={() => {
                setOpen(false);
                go(target);
              }}
            >
              {label}
            </Box>
          ))}
          <Flex mt={2}>
            <NdmButton as={RouterLink} to='/auth/login' kind='outlineDark' flex='1' mr={2}>
              Log in
            </NdmButton>
            <NdmButton as={RouterLink} to='/auth/signup' flex='1'>
              Get started
            </NdmButton>
          </Flex>
        </Box>
      )}
    </Box>
  );
};

const Section = React.forwardRef(({ children, bg, ...props }, ref) => (
  <Box as='section' ref={ref} bg={bg} {...sectionPad} {...props}>
    <Box {...CONTAINER}>{children}</Box>
  </Box>
));

const SectionHead = ({ eyebrow, title, sub }) => (
  <Box textAlign='center' maxW='720px' mx='auto' mb={{ base: 8, md: 10 }}>
    <Eyebrow mb={3}>{eyebrow}</Eyebrow>
    <Heading as='h2' fontSize={{ base: '28px', md: '40px' }} fontWeight='700' color={colors.ink} lineHeight='1.2' letterSpacing='-0.01em'>
      {title}
    </Heading>
    {sub && (
      <Text mt={3} fontSize={{ base: '16px', md: '17px' }} color={colors.ink2} lineHeight='1.6'>
        {sub}
      </Text>
    )}
  </Box>
);

const PlanCard = ({ plan }) => (
  <Flex direction='column' align='center' bg='white' border='1px solid' borderColor={colors.line} borderRadius='16px' p={{ base: 5, md: 6 }} pt={{ base: 5, md: '28px' }}>
    <Flex direction={{ base: 'row', md: 'column' }} align='center' w='full' textAlign={{ base: 'left', md: 'center' }}>
      <PlanBadge plan={plan} size={80} d={{ base: 'none', md: 'block' }} />
      <PlanBadge plan={plan} size={56} d={{ base: 'block', md: 'none' }} mr={4} />
      <Box>
        <Text mt={{ md: 3 }} fontSize='12px' fontWeight='700' letterSpacing='0.08em' color={colors.ink2}>
          {plan.name.toUpperCase()} PLAN
        </Text>
        <Flex align='baseline' mt={{ base: 1, md: 2 }} justify={{ md: 'center' }}>
          <Text fontSize={{ base: '30px', md: '40px' }} fontWeight='700' color={colors.ink} letterSpacing='-0.01em' lineHeight='1.1'>
            {plan.rate}
          </Text>
          <Text ml={2} fontSize='14px' fontWeight='500' color={colors.ink3}>
            {plan.every}
          </Text>
        </Flex>
      </Box>
    </Flex>
    <Box as='ul' w='full' mt={{ base: 4, md: 5 }} pt={4} borderTop={`1px solid ${colors.line2}`} style={{ listStyle: 'none' }}>
      {[`Deposit ${planRange(plan)}`, 'BTC, ETH or BCH', 'Instant withdrawal'].map((f) => (
        <Flex as='li' key={f} align='center' mb={{ base: 2, md: 3 }} fontSize='14px' fontWeight='500' color={colors.ink}>
          <Box as={FiCheck} size='15px' color={colors.success} mr={2} flexShrink={0} />
          {f}
        </Flex>
      ))}
    </Box>
    <NdmButton as={RouterLink} to='/auth/signup' kind='secondary' w='full' mt={2}>
      Choose {plan.name}
    </NdmButton>
  </Flex>
);

const Footer = ({ go, homeRef, aboutRef, plansRef }) => (
  <Box as='footer' bg={colors.navy} color='white' pt={{ base: 10, md: 16 }} pb={6}>
    <Box {...CONTAINER}>
      <Grid templateColumns={{ base: '1fr', md: '1.4fr 1fr 1fr 1.2fr' }} gap={8}>
        <Box>
          <Image src={logoSrc} alt='NextDecadeMiners' h='32px' />
          <Text mt={3} fontSize='14px' color={colors.onDark2} lineHeight='1.6' maxW='320px'>
            A UK registered crypto trading platform. Company No. 11971174.
          </Text>
        </Box>
        <Box as='nav' aria-label='Footer'>
          <Text fontSize='12px' fontWeight='700' letterSpacing='0.08em' mb={3}>
            LINKS
          </Text>
          {[
            ['Home', () => go(homeRef)],
            ['Plans', () => go(plansRef)],
            ['About us', () => go(aboutRef)],
          ].map(([label, fn]) => (
            <Link key={label} as='button' d='flex' alignItems='center' minH={{ base: '44px', md: '28px' }} onClick={fn} fontSize='14px' color={colors.onDark2} _hover={{ color: 'white' }} _focus={FOCUS_RING}>
              {label}
            </Link>
          ))}
          <Link as={RouterLink} to='/faqs' d='flex' alignItems='center' minH={{ base: '44px', md: '28px' }} fontSize='14px' color={colors.onDark2} _hover={{ color: 'white' }} _focus={FOCUS_RING}>
            FAQs
          </Link>
        </Box>
        <Box>
          <Text fontSize='12px' fontWeight='700' letterSpacing='0.08em' mb={3}>
            LOCATION
          </Text>
          <Text fontSize='14px' color={colors.onDark2} lineHeight='1.7'>
            Enterprise House, 2 Pass Street,
            <br />
            Oldham, Manchester,
            <br />
            United Kingdom, OL9 6HZ
          </Text>
        </Box>
        <Box>
          <Text fontSize='12px' fontWeight='700' letterSpacing='0.08em' mb={3}>
            CONTACT
          </Text>
          <Link href='mailto:admin@nextdecademiners.com' fontSize='14px' color={colors.onDark2} d='flex' alignItems='center' minH={{ base: '44px', md: '28px' }} _focus={FOCUS_RING}>
            admin@nextdecademiners.com
          </Link>
          <Text fontSize='14px' color={colors.onDark2}>
            Phone support for VIP members
          </Text>
        </Box>
      </Grid>
      <Flex mt={10} pt={5} borderTop={`1px solid ${colors.navy2}`} justify='space-between' align='center' wrap='wrap'>
        <Text fontSize='12px' color={colors.onDark2} mr={4} mb={2}>
          © 2020–{new Date().getFullYear()} NEXTDECADEMINERS.COM · v1.2.0
        </Text>
        <Box id='google_translate_element' mb={2}></Box>
      </Flex>
    </Box>
  </Box>
);

const MotionBox = motion.custom(Box);
const reduceMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const enter = reduceMotion ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: 'easeOut' } };

const LandingPage = () => {
  const history = useHistory();
  const homeRef = useRef(null);
  const plansRef = useRef(null);
  const howRef = useRef(null);
  const aboutRef = useRef(null);
  const faqRef = useRef(null);

  // Scroll to a section; from /faqs, go home first
  const go = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    } else {
      history.push('/');
      window.scrollTo(0, 0);
    }
  };
  const links = [
    ['Plans', plansRef],
    ['How it works', howRef],
    ['About', aboutRef],
    ['FAQ', faqRef],
  ];

  return (
    <Box bg={colors.page} minH='100vh' ref={homeRef} color={colors.ink}>
      <Link
        href='#main'
        pos='absolute'
        left='16px'
        top='-60px'
        zIndex={10}
        bg='white'
        color={colors.ink}
        px={4}
        py={3}
        borderRadius='8px'
        fontWeight='600'
        _focus={{ ...FOCUS_RING, top: '16px' }}
      >
        Skip to content
      </Link>
      <Box as='main' id='main'>
      <Switch>
        <Route path='/faqs'>
          <Box bg={colors.navy} pos='relative'>
            <FestiveGarland /> {/* FESTIVE */}
            <Box pt={{ base: 5, md: 6 }} />
            <NavBar go={go} links={links} />
          </Box>
          <Box {...CONTAINER} py={10} maxW='880px'>
            <Suspense fallback={<Spinner color='blue.500' />}>
              <Faq />
            </Suspense>
          </Box>
        </Route>
        <Route path='/'>
          <Box
            as='section'
            pos='relative'
            bg={colors.navy}
            overflow='hidden'
            pb={{ base: 8, md: 16 }}
            minH={{ lg: '100vh' }}
            style={{ backgroundImage: 'radial-gradient(circle at 78% 18%, rgba(43,108,176,0.40), rgba(43,108,176,0) 45%)' }}
          >
            <FestiveSnow /> {/* FESTIVE */}
            <FestiveGarland /> {/* FESTIVE */}
            <Box pt={{ base: 5, md: 6 }} />
            <NavBar go={go} links={links} />
            <Ticker />
            <Flex {...CONTAINER} direction={{ base: 'column', lg: 'row' }} align='center' pt={{ base: 4, md: 10 }} pos='relative' zIndex={1}>
              <MotionBox flex='1' maxW={{ lg: '620px' }} mr={{ lg: 10 }} {...enter}>
                <FestivePill /> {/* FESTIVE */}
                <Flex
                  as='p'
                  d='inline-flex'
                  align='center'
                  bg={colors.navy2}
                  color={colors.onDark2}
                  borderRadius='999px'
                  px={3}
                  py='6px'
                  fontSize='12px'
                  fontWeight='600'
                  mb={5}
                >
                  <Box as={FiShield} size='14px' mr={2} />
                  <Box as='span' d={{ base: 'none', md: 'inline' }}>UK registered company · No. 11971174 · Since 1 Dec 2019</Box>
                  <Box as='span' d={{ base: 'inline', md: 'none' }}>UK company 11971174 · Since 2019</Box>
                </Flex>
                <Heading
                  as='h1'
                  color='white'
                  fontSize={{ base: '36px', md: '48px', xl: '56px' }}
                  lineHeight='1.12'
                  fontWeight='700'
                  letterSpacing='-0.02em'
                >
                  Generate profit trading crypto with{' '}
                  <Box as='span' color={colors.orange}>
                    Experts
                  </Box>
                </Heading>
                <Text mt={5} fontSize={{ base: '16px', md: '18px' }} lineHeight='1.6' color={colors.onDark2} maxW='560px'>
                  Nextdecademiners experts help you make massive profit hourly. Choose a plan, deposit Bitcoin, Ethereum or
                  Bitcoin Cash, and watch your balance grow.
                </Text>
                <Flex mt='28px' direction={{ base: 'column', sm: 'row' }}>
                  <NdmButton as={RouterLink} to='/auth/signup' h='52px' px='28px' w={{ base: 'full', sm: 'auto' }} mb={{ base: 3, sm: 0 }} mr={{ sm: 3 }}>
                    Get started
                  </NdmButton>
                  <NdmButton kind='outlineDark' h='52px' px='28px' onClick={() => go(plansRef)}>
                    See plans
                  </NdmButton>
                </Flex>
                <Flex mt={6} wrap='wrap'>
                  {['Deposit from $100', 'BTC, ETH and BCH', '24/7 support'].map((t) => (
                    <Flex key={t} align='center' mr={5} mb={2} fontSize='13px' fontWeight='500' color={colors.onDark2}>
                      <Box as={FiCheck} size='14px' color='#4ADE80' mr='6px' />
                      {t}
                    </Flex>
                  ))}
                </Flex>
              </MotionBox>
              <Box flex='1' w='full' maxW='560px' mt={{ base: 8, lg: 0 }}>
                <Image src={heroArt} alt='' aria-hidden='true' w='full' />
              </Box>
            </Flex>
            <Box {...CONTAINER} mt={{ base: 8, md: 12 }} pos='relative' zIndex={1}>
              <SimpleGrid
                columns={{ base: 2, lg: 4 }}
                spacing={{ base: 3, lg: 0 }}
                bg={{ lg: 'white' }}
                borderRadius='16px'
                py={{ lg: 6 }}
                boxShadow={{ lg: '0 2px 4px rgba(16,24,40,.08), 0 8px 24px rgba(16,24,40,.12)' }}
              >
                {FEATURES.map(([icon, label], i) => (
                  <Flex
                    key={label}
                    align={{ base: 'flex-start', lg: 'center' }}
                    direction={{ base: 'column', lg: 'row' }}
                    bg={{ base: 'white', lg: 'transparent' }}
                    borderRadius={{ base: '12px', lg: 0 }}
                    p={{ base: 4, lg: 0 }}
                    px={{ lg: 6 }}
                    borderRight={{ lg: i < 3 ? `1px solid ${colors.line2}` : 'none' }}
                  >
                    <Flex align='center' justify='center' w='44px' h='44px' borderRadius='10px' bg={colors.actionSoft} color={colors.action} flexShrink={0} mb={{ base: 3, lg: 0 }} mr={{ lg: 4 }}>
                      <Box as={icon} size='22px' />
                    </Flex>
                    <Text fontSize={{ base: '14px', lg: '15px' }} fontWeight='600' color={colors.ink}>
                      {label}
                    </Text>
                  </Flex>
                ))}
              </SimpleGrid>
            </Box>
          </Box>

          <Section ref={plansRef}>
              <SectionHead
                eyebrow='Investment plans'
                title='Choose an investment plan'
                sub='Pick the plan that fits how much you want to invest. Every plan works with Bitcoin, Ethereum and Bitcoin Cash.'
              />
              <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={5}>
                {PLANS.map((p) => (
                  <PlanCard key={p.id} plan={p} />
                ))}
              </SimpleGrid>
            </Section>

          <Section ref={howRef} bg='white'>
              <SectionHead eyebrow='How it works' title='Start earning in three steps' />
              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={5}>
                {STEPS.map(([t, d], i) => (
                  <Box key={t} bg={colors.page} borderRadius='16px' p='28px'>
                    {STEP_VISUALS[i]}
                    <Flex align='center'>
                      <Flex align='center' justify='center' w='32px' h='32px' borderRadius='999px' bg={colors.action} color='white' fontWeight='700' fontSize='14px' mr={3} flexShrink={0}>
                        {i + 1}
                      </Flex>
                      <Text fontSize='18px' fontWeight='700' color={colors.ink}>
                        {t}
                      </Text>
                    </Flex>
                    <Text mt={2} fontSize='16px' lineHeight='1.6' color={colors.ink2}>
                      {d}
                    </Text>
                  </Box>
                ))}
              </SimpleGrid>
            </Section>

          <Section ref={aboutRef}>
              <Grid templateColumns={{ base: '1fr', lg: '1fr 460px' }} gap={{ base: 8, lg: 16 }} alignItems='start'>
                <Box>
                  <Eyebrow mb={3}>About us</Eyebrow>
                  <Heading as='h2' fontSize={{ base: '28px', md: '40px' }} fontWeight='700' color={colors.ink} lineHeight='1.2' letterSpacing='-0.01em'>
                    A UK registered crypto trading company
                  </Heading>
                  <Text mt={4} fontSize='16px' lineHeight='1.7' color={colors.ink2}>
                    Nextdecademiners.com is a United Kingdom registered company (Company Number: 11971174, Enterprise House, 2
                    Pass Street, Oldham, Manchester, United Kingdom, OL9 6HZ). We are a 24/7 crypto-currency trading platform
                    that works automatically, and it has been registered in the UK. We offer a no-experience trading method to
                    help you remove unnecessary risks.
                  </Text>
                  <Text mt={4} fontSize='16px' lineHeight='1.7' color={colors.ink2}>
                    Over the past two years, our experts have come up with a workable automated arbitrage trading software from
                    manual strategic trading that can help you earn a lot of money. We accept Bitcoin, Ethereum and Bitcoin Cash.
                  </Text>
                </Box>
                <Box bg='white' border='1px solid' borderColor={colors.line} borderRadius='16px' px={6} pt={2} pb={5}>
                  {[
                    ['Company number', '11971174'],
                    ['Incorporated', '1 December 2019'],
                    ['Registered address', 'Enterprise House, 2 Pass Street, Oldham, Manchester, OL9 6HZ'],
                  ].map(([k, v], i) => (
                    <Flex key={k} justify='space-between' align='flex-start' py={3} borderTop={i ? `1px solid ${colors.line2}` : 'none'}>
                      <Text fontSize='13px' color={colors.ink3} mr={4}>
                        {k}
                      </Text>
                      <Text fontSize='14px' fontWeight='600' color={colors.ink} textAlign='right' maxW='240px'>
                        {v}
                      </Text>
                    </Flex>
                  ))}
                  <Link
                    href={certificateSrc}
                    isExternal
                    d='block'
                    mt={3}
                    p={3}
                    borderRadius='10px'
                    bg={colors.page}
                    _hover={{ textDecoration: 'none', bg: colors.line2 }}
                    _focus={FOCUS_RING}
                  >
                    <Box overflow='hidden' borderRadius='6px' border='1px solid' borderColor={colors.line} bg='white' h={{ base: '220px', md: '260px' }}>
                      <Image
                        src={certificateSrc}
                        alt='Certificate of incorporation for NextDecade Miners, issued by Companies House'
                        w='full'
                        h='full'
                        objectFit='cover'
                        objectPosition='top'
                        transition='transform .3s ease'
                      />
                    </Box>
                    <Flex align='center' justify='space-between' mt={3}>
                      <Box>
                        <Text fontSize='14px' fontWeight='600' color={colors.ink}>
                          Certificate of incorporation
                        </Text>
                        <Text fontSize='12px' color={colors.ink3}>
                          Companies House, England and Wales
                        </Text>
                      </Box>
                      <Flex align='center' fontSize='13px' fontWeight='600' color={colors.action} flexShrink={0} ml={3}>
                        <Box as={FiFileText} size='14px' mr={1} />
                        View
                      </Flex>
                    </Flex>
                  </Link>
                </Box>
              </Grid>
            </Section>

          <Section bg='white'>
            <SectionHead eyebrow='Why choose us' title='Built for first-time and seasoned investors' />
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={5}>
              {WHY.map(([art, t, d]) => (
                <Flex key={t} direction={{ base: 'row', md: 'column' }} align='flex-start' bg={colors.page} borderRadius='16px' p={{ base: 5, md: '28px' }}>
                  <Image src={art} alt='' aria-hidden='true' w={{ base: '72px', md: '120px' }} flexShrink={0} mr={{ base: 4, md: 0 }} mb={{ md: 5 }} />
                  <Box>
                    <Text fontSize={{ base: '16px', md: '18px' }} fontWeight='700' color={colors.ink}>
                      {t}
                    </Text>
                    <Text mt={2} fontSize='16px' lineHeight='1.6' color={colors.ink2}>
                      {d}
                    </Text>
                  </Box>
                </Flex>
              ))}
            </SimpleGrid>
          </Section>

          <Section ref={faqRef}>
              <Grid templateColumns={{ base: '1fr', lg: '380px 1fr' }} gap={{ base: 6, lg: 16 }} alignItems='start'>
                <Box>
                  <Eyebrow mb={3}>FAQ</Eyebrow>
                  <Heading as='h2' fontSize={{ base: '28px', md: '40px' }} fontWeight='700' color={colors.ink} lineHeight='1.2'>
                    Questions, answered
                  </Heading>
                  <Text mt={4} fontSize='16px' color={colors.ink2} lineHeight='1.6'>
                    Can’t find what you need? Our team replies in live chat.
                  </Text>
                  <NdmButton kind='secondary' icon={FiMessageCircle} mt={5} w={{ base: 'full', sm: 'auto' }} onClick={openSupportChat}>
                    Chat with us
                  </NdmButton>
                </Box>
                <Accordion allowToggle defaultIndex={0}>
                  {questions.map((q) => (
                    <AccordionItem key={q.question} bg='white' border='1px solid' borderColor={colors.line} borderRadius='12px' mb={3} overflow='hidden'>
                      <AccordionHeader px={6} py={5} _hover={{ bg: colors.page }} _focus={{ outline: 'none', boxShadow: `inset 0 0 0 2px ${colors.action}` }}>
                        <Box flex='1' textAlign='left' fontSize='16px' fontWeight='600' color={colors.ink}>
                          {q.question}
                        </Box>
                        <AccordionIcon color={colors.ink3} />
                      </AccordionHeader>
                      <AccordionPanel px={6} pb={5} pt={0} fontSize='16px' lineHeight='1.6' color={colors.ink2}>
                        {q.answer}
                      </AccordionPanel>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Grid>
            </Section>

          <Box {...CONTAINER} pb={{ base: 12, md: 20 }}>
            <Flex
              bg={colors.navy}
              borderRadius='20px'
              p={{ base: '28px', md: 12 }}
              direction={{ base: 'column', md: 'row' }}
              align={{ base: 'flex-start', md: 'center' }}
              justify='space-between'
            >
              <Box mr={{ md: 8 }}>
                <Heading as='h2' color='white' fontSize={{ base: '28px', md: '40px' }} fontWeight='700' letterSpacing='-0.01em' lineHeight='1.2'>
                  Start growing your crypto today
                </Heading>
                <Text mt={3} fontSize={{ base: '15px', md: '17px' }} color={colors.onDark2}>
                  Open an account in a minute, then choose the plan that suits you.
                </Text>
                <NdmButton as={RouterLink} to='/auth/signup' h='52px' px='28px' mt={6} w={{ base: 'full', sm: 'auto' }}>
                  Get started
                </NdmButton>
              </Box>
              <Flex mt={{ base: 8, md: 0 }} flexShrink={0}>
                {PLANS.map((p) => (
                  <PlanBadge key={p.id} plan={p} size={76} w={{ base: '52px', md: '76px' }} h={{ base: '52px', md: '76px' }} mr={2} />
                ))}
              </Flex>
            </Flex>
          </Box>
        </Route>
      </Switch>
      </Box>
      <Footer go={go} homeRef={homeRef} aboutRef={aboutRef} plansRef={plansRef} />
    </Box>
  );
};

export default LandingPage;
