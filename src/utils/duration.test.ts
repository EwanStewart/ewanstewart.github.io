import { monthsBetween, formatDuration } from './duration';

test('counts whole months between two dates', () => {
  expect(monthsBetween(new Date(2023, 6, 1), new Date(2025, 10, 1))).toBe(28);
});

test('formats years and months', () => {
  expect(formatDuration(28)).toBe('2 yrs 4 mos');
  expect(formatDuration(10)).toBe('10 mos');
  expect(formatDuration(12)).toBe('1 yr');
});

test('formats a part month as one month', () => {
  expect(formatDuration(0)).toBe('1 mo');
});
