export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.77, 0, 0.175, 1];

export const DUR = {
  reveal: 0.8,
  modal: 0.5,
  press: 0.16,
} as const;

export const SPRING = {
  type: "spring",
  duration: 0.5,
  bounce: 0.2,
} as const;