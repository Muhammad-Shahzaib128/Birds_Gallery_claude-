/* Lets a focusable <article> act like a button when Enter is pressed on it. */
export const onEnter = (handler) => (event) => {
  if (event.key === 'Enter' && event.target === event.currentTarget) handler();
};
