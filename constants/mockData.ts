import { ImageSourcePropType } from 'react-native';
import womanDoctor from '../assets/images/woman-doctor.png';
import whiteDoctor from '../assets/images/white-doctor.png';
import asianDoctor from '../assets/images/asian-doctor.png';

export type Shift = {
  id: string;
  title: string;
  timeRange: string;
  userName: string;
  userRole: string;
  avatarUrl?: ImageSourcePropType;
  variant?: 'blue' | 'orange';
  description?: string;
  service?: {
    time: string;
    room: string;
  };
  team?: Array<{
    id: string;
    name: string;
    avatarUrl?: ImageSourcePropType;
    timeRange: string;
    variant?: 'blue' | 'orange';
  }>;
  notices?: Array<{
    id: string;
    userName: string;
    message: string;
    timeAgo: string;
    avatarUrl?: ImageSourcePropType;
  }>;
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
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Ochtend dienst met focus op patiëntenzorg',
        service: {
          time: 'Ochtend 8:00-16:00',
          room: 'Behandelkamer 1',
        },
        team: [
          {
            id: '1',
            name: 'Sarah M., Lisa K.',
            avatarUrl: womanDoctor,
            timeRange: '08:00 - 16:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sarah M',
            avatarUrl: womanDoctor,
            message: 'Dienst verloopt volgens planning',
            timeAgo: '10 min geleden',
          },
        ],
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
        avatarUrl: whiteDoctor,
        variant: 'orange',
        description: 'Avond dienst met administratieve taken',
        service: {
          time: 'Avond 16:00-22:00',
          room: 'Behandelkamer 2',
        },
        team: [
          {
            id: '1',
            name: 'John D., Mike R.',
            avatarUrl: whiteDoctor,
            timeRange: '16:00 - 22:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'John D',
            avatarUrl: whiteDoctor,
            message: 'Extra ondersteuning beschikbaar',
            timeAgo: '5 min geleden',
          },
        ],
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
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Vroege dienst met patiëntopname',
        service: {
          time: 'Ochtend 7:00-15:00',
          room: 'Opnameafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Lisa K., Sarah M.',
            avatarUrl: womanDoctor,
            timeRange: '07:00 - 15:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Lisa K',
            avatarUrl: womanDoctor,
            message: 'Nieuwe patiënten verwacht',
            timeAgo: '20 min geleden',
          },
        ],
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
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Middag dienst met controles',
        service: {
          time: 'Middag 15:00-21:00',
          room: 'Controleruimte',
        },
        team: [
          {
            id: '1',
            name: 'Mike R., Omar R.',
            avatarUrl: asianDoctor,
            timeRange: '15:00 - 21:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Mike R',
            avatarUrl: asianDoctor,
            message: 'Controles verlopen goed',
            timeAgo: '8 min geleden',
          },
        ],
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
        avatarUrl: asianDoctor,
        variant: 'blue',
        description:
          'Dit is een kamer voor gesprekken tussen chirurgische artsen en patiënten over',
        service: {
          time: 'Ochtend 8:00-12:00',
          room: 'Verkoeverruimte',
        },
        team: [
          {
            id: '1',
            name: 'Omar R., Elijah A.',
            avatarUrl: asianDoctor,
            timeRange: '4:00 - 8:00',
            variant: 'orange',
          },
          {
            id: '2',
            name: 'Omar R., Elijah A.',
            avatarUrl: asianDoctor,
            timeRange: '8:00 - 12:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Omar R',
            avatarUrl: asianDoctor,
            message: 'Medewerker is medisch toegewezen a...',
            timeAgo: '2 min geleden',
          },
          {
            id: '2',
            userName: 'Omar R',
            avatarUrl: asianDoctor,
            message: 'Medewerker is medisch toegewezen a...',
            timeAgo: '2 min geleden',
          },
        ],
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
        avatarUrl: womanDoctor,
        variant: 'orange',
        description:
          'Middag dienst voor patiëntenzorg en administratieve taken',
        service: {
          time: 'Middag 12:00-16:00',
          room: 'Behandelkamer 2',
        },
        team: [
          {
            id: '1',
            name: 'Emma T., Sarah M.',
            avatarUrl: womanDoctor,
            timeRange: '12:00 - 16:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Emma T',
            avatarUrl: womanDoctor,
            message: 'Extra ondersteuning nodig voor deze dienst',
            timeAgo: '15 min geleden',
          },
        ],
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
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Avond dienst met focus op spoedgevallen en monitoring',
        service: {
          time: 'Avond 16:00-20:00',
          room: 'Spoedafdeling',
        },
        team: [
          {
            id: '1',
            name: 'David L., Mike R.',
            avatarUrl: whiteDoctor,
            timeRange: '16:00 - 20:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'David L',
            avatarUrl: whiteDoctor,
            message: 'Verwacht drukke avond',
            timeAgo: '30 min geleden',
          },
        ],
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
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Dag dienst met reguliere zorg',
        service: {
          time: 'Dag 9:00-17:00',
          room: 'Zorgafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Anna P., Emma T.',
            avatarUrl: womanDoctor,
            timeRange: '09:00 - 17:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Anna P',
            avatarUrl: womanDoctor,
            message: 'Alle afspraken bevestigd',
            timeAgo: '12 min geleden',
          },
        ],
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
        avatarUrl: whiteDoctor,
        variant: 'orange',
        description: 'Avond dienst met monitoring',
        service: {
          time: 'Avond 17:00-21:00',
          room: 'Monitoringkamer',
        },
        team: [
          {
            id: '1',
            name: 'Tom W., David L.',
            avatarUrl: whiteDoctor,
            timeRange: '17:00 - 21:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Tom W',
            avatarUrl: whiteDoctor,
            message: 'Monitoring systemen gecontroleerd',
            timeAgo: '18 min geleden',
          },
        ],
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
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Ochtend dienst met consulten',
        service: {
          time: 'Ochtend 8:00-14:00',
          room: 'Consultatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Sophie B., Nina S.',
            avatarUrl: womanDoctor,
            timeRange: '08:00 - 14:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sophie B',
            avatarUrl: womanDoctor,
            message: 'Consulten volgens schema',
            timeAgo: '25 min geleden',
          },
        ],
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
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Middag dienst met behandelingen',
        service: {
          time: 'Middag 14:00-20:00',
          room: 'Behandelruimte',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., Omar R.',
            avatarUrl: asianDoctor,
            timeRange: '14:00 - 20:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Behandelingen verlopen vlot',
            timeAgo: '6 min geleden',
          },
        ],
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
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Late ochtend dienst met nazorg',
        service: {
          time: 'Dag 10:00-18:00',
          room: 'Nazorgafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Nina S., Sophie B.',
            avatarUrl: womanDoctor,
            timeRange: '10:00 - 18:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Nina S',
            avatarUrl: womanDoctor,
            message: 'Nazorg patiënten goed op weg',
            timeAgo: '14 min geleden',
          },
        ],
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
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Vroege dienst met voorbereiding',
        service: {
          time: 'Ochtend 7:30-15:30',
          room: 'Voorbereidingsruimte',
        },
        team: [
          {
            id: '1',
            name: 'Sarah M., Lisa K.',
            avatarUrl: womanDoctor,
            timeRange: '07:30 - 15:30',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sarah M',
            avatarUrl: womanDoctor,
            message: 'Voorbereidingen afgerond',
            timeAgo: '22 min geleden',
          },
        ],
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
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Late dienst met afsluiting',
        service: {
          time: 'Avond 15:30-21:30',
          room: 'Afsluitruimte',
        },
        team: [
          {
            id: '1',
            name: 'John D., Tom W.',
            avatarUrl: whiteDoctor,
            timeRange: '15:30 - 21:30',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'John D',
            avatarUrl: whiteDoctor,
            message: 'Afsluiting procedures gestart',
            timeAgo: '4 min geleden',
          },
        ],
      },
    },
  ],
};

export type ShiftDetailsData = {
  timeRange: string;
  date: string;
  description: string;
  service: {
    time: string;
    room: string;
  };
  team: Array<{
    id: string;
    name: string;
    avatarUrl?: ImageSourcePropType;
    timeRange: string;
    variant?: 'blue' | 'orange';
  }>;
  notices: Array<{
    id: string;
    userName: string;
    message: string;
    timeAgo: string;
    avatarUrl?: ImageSourcePropType;
  }>;
};

export const mockShiftDetails: ShiftDetailsData = {
  timeRange: '8:00am - 12:00pm',
  date: '10-02-2024',
  description:
    'Dit is een kamer voor gesprekken tussen chirurgische artsen en patiënten over',
  service: {
    time: 'Ochtend 8:00-12:00',
    room: 'Verkoeverruimte',
  },
  team: [
    {
      id: '1',
      name: 'Omar r., Elijah a.',
      avatarUrl: asianDoctor,
      timeRange: '4:00 - 8:00',
      variant: 'orange',
    },
    {
      id: '2',
      name: 'Omar r., Elijah a.',
      avatarUrl: asianDoctor,
      timeRange: '8:00 - 12:00',
      variant: 'blue',
    },
  ],
  notices: [
    {
      id: '1',
      userName: 'Omar r',
      avatarUrl: asianDoctor,
      message: 'Medewerker is medisch toegewezen a...',
      timeAgo: '2 min geleden',
    },
    {
      id: '2',
      userName: 'Omar r',
      avatarUrl: asianDoctor,
      message: 'Medewerker is medisch toegewezen a...',
      timeAgo: '2 min geleden',
    },
  ],
};
