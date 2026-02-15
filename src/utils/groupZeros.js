export const groupZeros = number => {
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};
