export type Shift = {
  id: string;
  title: string;
  timeRange: string;
  userName: string;
  userRole: string;
  avatarUrl?: string;
  variant?: 'blue' | 'orange';
};

export type TimeSlotData = {
  time: string;
  shift?: Shift;
  isSelected?: boolean;
};

export type DateItem = {
  date: number;
  day: string;
  isToday?: boolean;
  hasEvents?: boolean;
};

export const mockDates: DateItem[] = [
  { date: 16, day: 'Fri' },
  { date: 17, day: 'Sat' },
  { date: 18, day: 'Sun', isToday: true },
  { date: 19, day: 'Mon' },
  { date: 20, day: 'Tue' },
  { date: 21, day: 'Wed' },
  { date: 22, day: 'Thu' },
];

export const mockTimeSlotsByDate: Record<number, TimeSlotData[]> = {
  16: [
    {
      time: '08:00',
      shift: {
        id: '16-1',
        title: 'Morning Shift',
        timeRange: '08:00 - 16:00',
        userName: 'Sarah M.',
        userRole: 'Beschikbaar',
        variant: 'blue',
      },
    },
    {
      time: '16:00',
      shift: {
        id: '16-2',
        title: 'Evening Shift',
        timeRange: '16:00 - 22:00',
        userName: 'John D.',
        userRole: 'Beschikbaar',
        variant: 'orange',
      },
    },
  ],
  17: [
    {
      time: '07:00',
      shift: {
        id: '17-1',
        title: 'Early Shift',
        timeRange: '07:00 - 15:00',
        userName: 'Lisa K.',
        userRole: 'Beschikbaar',
        variant: 'blue',
      },
    },
    {
      time: '15:00',
      shift: {
        id: '17-2',
        title: 'Afternoon Shift',
        timeRange: '15:00 - 21:00',
        userName: 'Mike R.',
        userRole: 'Beschikbaar',
        variant: 'orange',
      },
    },
  ],
  18: [
    {
      time: '08:00',
      shift: {
        id: '18-1',
        title: 'Morning Shift',
        timeRange: '08:00 - 12:00',
        userName: 'Omar R.',
        userRole: 'Beschikbaar',
        variant: 'blue',
      },
    },
    {
      time: '12:00',
      shift: {
        id: '18-2',
        title: 'Afternoon Shift',
        timeRange: '12:00 - 16:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        variant: 'orange',
      },
    },
    {
      time: '16:00',
      shift: {
        id: '18-3',
        title: 'Evening Shift',
        timeRange: '16:00 - 20:00',
        userName: 'David L.',
        userRole: 'Beschikbaar',
        variant: 'blue',
      },
    },
  ],
  19: [
    {
      time: '09:00',
      shift: {
        id: '19-1',
        title: 'Day Shift',
        timeRange: '09:00 - 17:00',
        userName: 'Anna P.',
        userRole: 'Beschikbaar',
        variant: 'blue',
      },
    },
    {
      time: '17:00',
      shift: {
        id: '19-2',
        title: 'Evening Shift',
        timeRange: '17:00 - 21:00',
        userName: 'Tom W.',
        userRole: 'Beschikbaar',
        variant: 'orange',
      },
    },
  ],
  20: [
    {
      time: '08:00',
      shift: {
        id: '20-1',
        title: 'Morning Shift',
        timeRange: '08:00 - 14:00',
        userName: 'Sophie B.',
        userRole: 'Beschikbaar',
        variant: 'blue',
      },
    },
    {
      time: '14:00',
      shift: {
        id: '20-2',
        title: 'Afternoon Shift',
        timeRange: '14:00 - 20:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        variant: 'orange',
      },
    },
  ],
  21: [
    {
      time: '10:00',
      shift: {
        id: '21-1',
        title: 'Late Morning Shift',
        timeRange: '10:00 - 18:00',
        userName: 'Nina S.',
        userRole: 'Beschikbaar',
        variant: 'blue',
      },
    },
  ],
  22: [
    {
      time: '07:30',
      shift: {
        id: '22-1',
        title: 'Early Shift',
        timeRange: '07:30 - 15:30',
        userName: 'Sarah M.',
        userRole: 'Beschikbaar',
        variant: 'orange',
      },
    },
    {
      time: '15:30',
      shift: {
        id: '22-2',
        title: 'Late Shift',
        timeRange: '15:30 - 21:30',
        userName: 'John D.',
        userRole: 'Beschikbaar',
        variant: 'blue',
      },
    },
  ],
};
