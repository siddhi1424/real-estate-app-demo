export const pageAnimation = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 3, ease: "easeOut" } },
  exit: {
    opacity: 0,
    y: -40,
    transition: { duration: 0.4 },
  },
};
