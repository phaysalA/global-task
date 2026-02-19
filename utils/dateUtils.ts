import { DateItem, mockTimeSlotsByDate } from '@/constants/mockData';

const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const generateDatesForMonth = (
  month: number,
  year: number
): DateItem[] => {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const dates: DateItem[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayOfWeek = date.getDay();

    dates.push({
      date: day,
      day: DAYS_SHORT[dayOfWeek],
      hasEvents: mockTimeSlotsByDate[day] !== undefined,
    });
  }

  return dates;
};

export const getCurrentMonthYear = (): { month: number; year: number } => {
  const now = new Date();
  return {
    month: now.getMonth(),
    year: now.getFullYear(),
  };
};

export const getCurrentDay = (): number => {
  return new Date().getDate();
};
