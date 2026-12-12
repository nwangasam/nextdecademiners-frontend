import { FiHome, FiBarChart2, FiDownload, FiUpload, FiUser } from 'react-icons/fi';

// The five places a signed-in investor goes. Admins get a sixth, in the sidebar and the account menu.
export const NAV = [
  { to: '/', label: 'Overview', short: 'Overview', icon: FiHome, exact: true },
  { to: '/invest', label: 'Our plans', short: 'Plans', icon: FiBarChart2 },
  { to: '/deposit', label: 'Deposit', short: 'Deposit', icon: FiDownload },
  { to: '/withdraw', label: 'Withdraw', short: 'Withdraw', icon: FiUpload },
  { to: '/account', label: 'Profile', short: 'Profile', icon: FiUser },
];

export const isActive = (item, pathname) =>
  item.exact ? pathname === item.to : pathname.startsWith(item.to);

const hour = () => new Date().getHours();
export const greeting = () => (hour() < 12 ? 'Good morning' : hour() < 18 ? 'Good afternoon' : 'Good evening');

// Page title and one line under it, by route
export const pageInfo = (pathname, user) => {
  const first = user && user.name ? user.name.trim().split(' ')[0] : '';
  if (pathname === '/') return { title: `${greeting()}${first ? `, ${first}` : ''}`, sub: 'Here is your portfolio today' };
  if (pathname.startsWith('/invest')) return { title: 'Our plans', sub: 'Compare the four plans and pick one to deposit into' };
  if (pathname.startsWith('/deposit')) return { title: 'Deposit', sub: 'Add funds to an investment plan' };
  if (pathname.startsWith('/withdraw')) return { title: 'Withdraw', sub: 'Send your funds to your own wallet' };
  if (pathname.startsWith('/account')) return { title: 'Profile', sub: 'Your account details' };
  if (pathname.startsWith('/admin')) return { title: 'Admin', sub: 'Users, deposits and withdrawals' };
  return { title: '', sub: '' };
};
