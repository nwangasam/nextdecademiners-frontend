// Seasonal (Christmas) theme switch.
//
// On automatically from 1 December to 6 January, then it disappears by itself.
// Override with REACT_APP_FESTIVE=on | off (Netlify environment variables).
//
// To remove it completely: delete the src/festive folder and the lines marked
// "FESTIVE" (search the project for that word).

const override = process.env.REACT_APP_FESTIVE;

export const isFestive = (date = new Date()) => {
  if (override === 'on') return true;
  if (override === 'off') return false;
  const month = date.getMonth(); // 0 = January
  const day = date.getDate();
  return month === 11 || (month === 0 && day <= 6);
};

// The new year being welcomed: next year in December, this year in January
export const newYear = (date = new Date()) =>
  date.getMonth() === 11 ? date.getFullYear() + 1 : date.getFullYear();
