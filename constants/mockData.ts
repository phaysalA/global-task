import { ImageSourcePropType } from 'react-native';
import womanDoctor from '../assets/images/woman-doctor.png';
import whiteDoctor from '../assets/images/white-doctor.png';
import asianDoctor from '../assets/images/asian-doctor.png';
import youngDoctor from '../assets/images/young-doctor.png';
import firstAid from '../assets/images/first-aid.png';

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
      time: '06:00',
      shift: {
        id: '16-1',
        title: 'Early Morning Shift',
        timeRange: '06:00 - 09:00',
        userName: 'Lisa K.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Vroege ochtend dienst met opname',
        service: {
          time: 'Vroeg 6:00-9:00',
          room: 'Opnameafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Lisa K., Nina S.',
            avatarUrl: womanDoctor,
            timeRange: '06:00 - 09:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Lisa K',
            avatarUrl: womanDoctor,
            message: 'Opname procedures klaar',
            timeAgo: '8 min geleden',
          },
        ],
      },
    },
    {
      time: '07:00',
      shift: {
        id: '16-2',
        title: 'Morning Rounds',
        timeRange: '07:00 - 10:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Ochtend rondes en medicatie',
        service: {
          time: 'Ochtend 7:00-10:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Emma T., Sarah M.',
            avatarUrl: womanDoctor,
            timeRange: '07:00 - 10:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Emma T',
            avatarUrl: womanDoctor,
            message: 'Medicatie rondes gestart',
            timeAgo: '12 min geleden',
          },
        ],
      },
    },
    {
      time: '08:00',
      shift: {
        id: '16-3',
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
      time: '09:00',
      shift: {
        id: '16-4',
        title: 'Consultation Shift',
        timeRange: '09:00 - 12:00',
        userName: 'Omar R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Consulten en patiëntbesprekingen',
        service: {
          time: 'Ochtend 9:00-12:00',
          room: 'Consultatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Omar R., Chris H.',
            avatarUrl: asianDoctor,
            timeRange: '09:00 - 12:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Omar R',
            avatarUrl: asianDoctor,
            message: 'Consulten volgens planning',
            timeAgo: '15 min geleden',
          },
        ],
      },
    },
    {
      time: '10:00',
      shift: {
        id: '16-5',
        title: 'Therapy Session',
        timeRange: '10:00 - 13:00',
        userName: 'John D.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Therapie sessies en revalidatie',
        service: {
          time: 'Ochtend 10:00-13:00',
          room: 'Therapieruimte',
        },
        team: [
          {
            id: '1',
            name: 'John D., Sophie B.',
            avatarUrl: whiteDoctor,
            timeRange: '10:00 - 13:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'John D',
            avatarUrl: whiteDoctor,
            message: 'Therapie sessies ingepland',
            timeAgo: '7 min geleden',
          },
        ],
      },
    },
    {
      time: '11:00',
      shift: {
        id: '16-6',
        title: 'Lab Work',
        timeRange: '11:00 - 14:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Lab werk en uitslagen',
        service: {
          time: 'Middag 11:00-14:00',
          room: 'Laboratorium',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., Mike R.',
            avatarUrl: asianDoctor,
            timeRange: '11:00 - 14:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Lab uitslagen verwerkt',
            timeAgo: '9 min geleden',
          },
        ],
      },
    },
    {
      time: '12:00',
      shift: {
        id: '16-7',
        title: 'Lunch Coverage',
        timeRange: '12:00 - 15:00',
        userName: 'Nina S.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Lunch dekking en patiëntenzorg',
        service: {
          time: 'Middag 12:00-15:00',
          room: 'Algemene Zorg',
        },
        team: [
          {
            id: '1',
            name: 'Nina S., Anna P.',
            avatarUrl: womanDoctor,
            timeRange: '12:00 - 15:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Nina S',
            avatarUrl: womanDoctor,
            message: 'Lunch dekking actief',
            timeAgo: '11 min geleden',
          },
        ],
      },
    },
    {
      time: '13:00',
      shift: {
        id: '16-8',
        title: 'Afternoon Treatment',
        timeRange: '13:00 - 17:00',
        userName: 'Mike R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Middag behandelingen',
        service: {
          time: 'Middag 13:00-17:00',
          room: 'Behandelkamer 3',
        },
        team: [
          {
            id: '1',
            name: 'Mike R., Omar R.',
            avatarUrl: asianDoctor,
            timeRange: '13:00 - 17:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Mike R',
            avatarUrl: asianDoctor,
            message: 'Behandelingen lopen op schema',
            timeAgo: '6 min geleden',
          },
        ],
      },
    },
    {
      time: '14:00',
      shift: {
        id: '16-9',
        title: 'Patient Care',
        timeRange: '14:00 - 18:00',
        userName: 'Sophie B.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Patiëntenzorg en nazorg',
        service: {
          time: 'Middag 14:00-18:00',
          room: 'Nazorgafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Sophie B., Emma T.',
            avatarUrl: womanDoctor,
            timeRange: '14:00 - 18:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sophie B',
            avatarUrl: womanDoctor,
            message: 'Nazorg patiënten stabiel',
            timeAgo: '13 min geleden',
          },
        ],
      },
    },
    {
      time: '15:00',
      shift: {
        id: '16-10',
        title: 'Discharge Planning',
        timeRange: '15:00 - 18:00',
        userName: 'Anna P.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Ontslag planning en administratie',
        service: {
          time: 'Middag 15:00-18:00',
          room: 'Ontslagafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Anna P., Lisa K.',
            avatarUrl: womanDoctor,
            timeRange: '15:00 - 18:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Anna P',
            avatarUrl: womanDoctor,
            message: 'Ontslag procedures afgerond',
            timeAgo: '5 min geleden',
          },
        ],
      },
    },
    {
      time: '16:00',
      shift: {
        id: '16-11',
        title: 'Evening Shift',
        timeRange: '16:00 - 22:00',
        userName: 'John D.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'blue',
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
            variant: 'blue',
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
    {
      time: '17:00',
      shift: {
        id: '16-12',
        title: 'Evening Monitoring',
        timeRange: '17:00 - 21:00',
        userName: 'Tom W.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'orange',
        description: 'Avond monitoring en controle',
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
            message: 'Monitoring systemen actief',
            timeAgo: '14 min geleden',
          },
        ],
      },
    },
    {
      time: '19:00',
      shift: {
        id: '16-13',
        title: 'Late Evening Shift',
        timeRange: '19:00 - 23:00',
        userName: 'David L.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Late avond dienst met spoedzorg',
        service: {
          time: 'Avond 19:00-23:00',
          room: 'Spoedafdeling',
        },
        team: [
          {
            id: '1',
            name: 'David L., John D.',
            avatarUrl: whiteDoctor,
            timeRange: '19:00 - 23:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'David L',
            avatarUrl: whiteDoctor,
            message: 'Spoedzorg stand-by',
            timeAgo: '4 min geleden',
          },
        ],
      },
    },
    {
      time: '21:00',
      shift: {
        id: '16-14',
        title: 'Night Shift',
        timeRange: '21:00 - 06:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Nacht dienst met bewaking',
        service: {
          time: 'Nacht 21:00-6:00',
          room: 'Bewakingsruimte',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., Mike R.',
            avatarUrl: asianDoctor,
            timeRange: '21:00 - 06:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Nachtdienst gestart',
            timeAgo: '3 min geleden',
          },
        ],
      },
    },
    {
      time: '23:00',
      shift: {
        id: '16-15',
        title: 'Late Night Shift',
        timeRange: '23:00 - 06:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Late nacht dienst met observatie',
        service: {
          time: 'Nacht 23:00-6:00',
          room: 'Observatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Emma T., Anna P.',
            avatarUrl: womanDoctor,
            timeRange: '23:00 - 06:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Emma T',
            avatarUrl: womanDoctor,
            message: 'Observatie patiënten stabiel',
            timeAgo: '8 min geleden',
          },
        ],
      },
    },
  ],
  17: [
    {
      time: '06:00',
      shift: {
        id: '17-1',
        title: 'Early Morning Shift',
        timeRange: '06:00 - 09:00',
        userName: 'Nina S.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Vroege ochtend dienst met voorbereiding',
        service: {
          time: 'Vroeg 6:00-9:00',
          room: 'Voorbereidingsruimte',
        },
        team: [
          {
            id: '1',
            name: 'Nina S., Lisa K.',
            avatarUrl: womanDoctor,
            timeRange: '06:00 - 09:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Nina S',
            avatarUrl: womanDoctor,
            message: 'Voorbereidingen gestart',
            timeAgo: '6 min geleden',
          },
        ],
      },
    },
    {
      time: '07:00',
      shift: {
        id: '17-2',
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
      time: '09:00',
      shift: {
        id: '17-3',
        title: 'Morning Consultation',
        timeRange: '09:00 - 12:00',
        userName: 'Omar R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Ochtend consulten',
        service: {
          time: 'Ochtend 9:00-12:00',
          room: 'Consultatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Omar R., Chris H.',
            avatarUrl: asianDoctor,
            timeRange: '09:00 - 12:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Omar R',
            avatarUrl: asianDoctor,
            message: 'Consulten ingepland',
            timeAgo: '11 min geleden',
          },
        ],
      },
    },
    {
      time: '10:00',
      shift: {
        id: '17-4',
        title: 'Therapy Session',
        timeRange: '10:00 - 13:00',
        userName: 'John D.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Therapie sessies',
        service: {
          time: 'Ochtend 10:00-13:00',
          room: 'Therapieruimte',
        },
        team: [
          {
            id: '1',
            name: 'John D., Sophie B.',
            avatarUrl: whiteDoctor,
            timeRange: '10:00 - 13:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'John D',
            avatarUrl: whiteDoctor,
            message: 'Therapie sessies actief',
            timeAgo: '9 min geleden',
          },
        ],
      },
    },
    {
      time: '11:00',
      shift: {
        id: '17-5',
        title: 'Lab Work',
        timeRange: '11:00 - 14:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Lab werk en analyses',
        service: {
          time: 'Middag 11:00-14:00',
          room: 'Laboratorium',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., Mike R.',
            avatarUrl: asianDoctor,
            timeRange: '11:00 - 14:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Lab analyses gestart',
            timeAgo: '7 min geleden',
          },
        ],
      },
    },
    {
      time: '12:00',
      shift: {
        id: '17-6',
        title: 'Lunch Coverage',
        timeRange: '12:00 - 15:00',
        userName: 'Sarah M.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Lunch dekking',
        service: {
          time: 'Middag 12:00-15:00',
          room: 'Algemene Zorg',
        },
        team: [
          {
            id: '1',
            name: 'Sarah M., Anna P.',
            avatarUrl: womanDoctor,
            timeRange: '12:00 - 15:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sarah M',
            avatarUrl: womanDoctor,
            message: 'Lunch dekking actief',
            timeAgo: '13 min geleden',
          },
        ],
      },
    },
    {
      time: '13:00',
      shift: {
        id: '17-7',
        title: 'Afternoon Treatment',
        timeRange: '13:00 - 17:00',
        userName: 'Sophie B.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Middag behandelingen',
        service: {
          time: 'Middag 13:00-17:00',
          room: 'Behandelkamer 3',
        },
        team: [
          {
            id: '1',
            name: 'Sophie B., Emma T.',
            avatarUrl: womanDoctor,
            timeRange: '13:00 - 17:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sophie B',
            avatarUrl: womanDoctor,
            message: 'Behandelingen lopen goed',
            timeAgo: '10 min geleden',
          },
        ],
      },
    },
    {
      time: '14:00',
      shift: {
        id: '17-8',
        title: 'Patient Monitoring',
        timeRange: '14:00 - 18:00',
        userName: 'Anna P.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Patiënt monitoring',
        service: {
          time: 'Middag 14:00-18:00',
          room: 'Monitoringkamer',
        },
        team: [
          {
            id: '1',
            name: 'Anna P., Nina S.',
            avatarUrl: womanDoctor,
            timeRange: '14:00 - 18:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Anna P',
            avatarUrl: womanDoctor,
            message: 'Monitoring actief',
            timeAgo: '8 min geleden',
          },
        ],
      },
    },
    {
      time: '15:00',
      shift: {
        id: '17-9',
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
    {
      time: '16:00',
      shift: {
        id: '17-10',
        title: 'Discharge Planning',
        timeRange: '16:00 - 19:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Ontslag planning',
        service: {
          time: 'Middag 16:00-19:00',
          room: 'Ontslagafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Emma T., Lisa K.',
            avatarUrl: womanDoctor,
            timeRange: '16:00 - 19:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Emma T',
            avatarUrl: womanDoctor,
            message: 'Ontslag procedures gestart',
            timeAgo: '12 min geleden',
          },
        ],
      },
    },
    {
      time: '17:00',
      shift: {
        id: '17-11',
        title: 'Evening Shift',
        timeRange: '17:00 - 21:00',
        userName: 'Tom W.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'orange',
        description: 'Avond dienst',
        service: {
          time: 'Avond 17:00-21:00',
          room: 'Behandelkamer 2',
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
            message: 'Avond dienst gestart',
            timeAgo: '5 min geleden',
          },
        ],
      },
    },
    {
      time: '19:00',
      shift: {
        id: '17-12',
        title: 'Late Evening Shift',
        timeRange: '19:00 - 23:00',
        userName: 'David L.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Late avond dienst',
        service: {
          time: 'Avond 19:00-23:00',
          room: 'Spoedafdeling',
        },
        team: [
          {
            id: '1',
            name: 'David L., John D.',
            avatarUrl: whiteDoctor,
            timeRange: '19:00 - 23:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'David L',
            avatarUrl: whiteDoctor,
            message: 'Spoedzorg stand-by',
            timeAgo: '6 min geleden',
          },
        ],
      },
    },
    {
      time: '20:00',
      shift: {
        id: '17-13',
        title: 'Evening Rounds',
        timeRange: '20:00 - 22:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Avond rondes',
        service: {
          time: 'Avond 20:00-22:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., Mike R.',
            avatarUrl: asianDoctor,
            timeRange: '20:00 - 22:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Avond rondes gestart',
            timeAgo: '4 min geleden',
          },
        ],
      },
    },
    {
      time: '21:00',
      shift: {
        id: '17-14',
        title: 'Night Shift',
        timeRange: '21:00 - 06:00',
        userName: 'Nina S.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Nacht dienst',
        service: {
          time: 'Nacht 21:00-6:00',
          room: 'Bewakingsruimte',
        },
        team: [
          {
            id: '1',
            name: 'Nina S., Emma T.',
            avatarUrl: womanDoctor,
            timeRange: '21:00 - 06:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Nina S',
            avatarUrl: womanDoctor,
            message: 'Nachtdienst gestart',
            timeAgo: '2 min geleden',
          },
        ],
      },
    },
    {
      time: '23:00',
      shift: {
        id: '17-15',
        title: 'Late Night Shift',
        timeRange: '23:00 - 06:00',
        userName: 'Anna P.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Late nacht dienst',
        service: {
          time: 'Nacht 23:00-6:00',
          room: 'Observatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Anna P., Sarah M.',
            avatarUrl: womanDoctor,
            timeRange: '23:00 - 06:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Anna P',
            avatarUrl: womanDoctor,
            message: 'Observatie actief',
            timeAgo: '9 min geleden',
          },
        ],
      },
    },
  ],
  18: [
    {
      time: '06:00',
      shift: {
        id: '18-1',
        title: 'Early Morning Shift',
        timeRange: '06:00 - 09:00',
        userName: 'Lisa K.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Vroege ochtend dienst',
        service: {
          time: 'Vroeg 6:00-9:00',
          room: 'Opnameafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Lisa K., Sarah M.',
            avatarUrl: womanDoctor,
            timeRange: '06:00 - 09:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Lisa K',
            avatarUrl: womanDoctor,
            message: 'Opname procedures klaar',
            timeAgo: '5 min geleden',
          },
        ],
      },
    },
    {
      time: '07:00',
      shift: {
        id: '18-2',
        title: 'Morning Rounds',
        timeRange: '07:00 - 10:00',
        userName: 'Nina S.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Ochtend rondes',
        service: {
          time: 'Ochtend 7:00-10:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Nina S., Emma T.',
            avatarUrl: womanDoctor,
            timeRange: '07:00 - 10:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Nina S',
            avatarUrl: womanDoctor,
            message: 'Medicatie rondes gestart',
            timeAgo: '7 min geleden',
          },
        ],
      },
    },
    {
      time: '08:00',
      shift: {
        id: '18-3',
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
      time: '09:00',
      shift: {
        id: '18-4',
        title: 'Consultation Shift',
        timeRange: '09:00 - 13:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Consulten en besprekingen',
        service: {
          time: 'Ochtend 9:00-13:00',
          room: 'Consultatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., Omar R.',
            avatarUrl: asianDoctor,
            timeRange: '09:00 - 13:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Consulten volgens planning',
            timeAgo: '10 min geleden',
          },
        ],
      },
    },
    {
      time: '10:00',
      shift: {
        id: '18-5',
        title: 'Therapy Session',
        timeRange: '10:00 - 13:00',
        userName: 'John D.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Therapie sessies',
        service: {
          time: 'Ochtend 10:00-13:00',
          room: 'Therapieruimte',
        },
        team: [
          {
            id: '1',
            name: 'John D., Sophie B.',
            avatarUrl: whiteDoctor,
            timeRange: '10:00 - 13:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'John D',
            avatarUrl: whiteDoctor,
            message: 'Therapie sessies actief',
            timeAgo: '8 min geleden',
          },
        ],
      },
    },
    {
      time: '11:00',
      shift: {
        id: '18-6',
        title: 'Lab Work',
        timeRange: '11:00 - 14:00',
        userName: 'Mike R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Lab werk en analyses',
        service: {
          time: 'Middag 11:00-14:00',
          room: 'Laboratorium',
        },
        team: [
          {
            id: '1',
            name: 'Mike R., Chris H.',
            avatarUrl: asianDoctor,
            timeRange: '11:00 - 14:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Mike R',
            avatarUrl: asianDoctor,
            message: 'Lab analyses gestart',
            timeAgo: '6 min geleden',
          },
        ],
      },
    },
    {
      time: '12:00',
      shift: {
        id: '18-7',
        title: 'Afternoon Shift',
        timeRange: '12:00 - 16:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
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
            variant: 'blue',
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
      time: '13:00',
      shift: {
        id: '18-8',
        title: 'Afternoon Treatment',
        timeRange: '13:00 - 17:00',
        userName: 'Sophie B.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Middag behandelingen',
        service: {
          time: 'Middag 13:00-17:00',
          room: 'Behandelkamer 3',
        },
        team: [
          {
            id: '1',
            name: 'Sophie B., Anna P.',
            avatarUrl: womanDoctor,
            timeRange: '13:00 - 17:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sophie B',
            avatarUrl: womanDoctor,
            message: 'Behandelingen lopen goed',
            timeAgo: '11 min geleden',
          },
        ],
      },
    },
    {
      time: '14:00',
      shift: {
        id: '18-9',
        title: 'Patient Monitoring',
        timeRange: '14:00 - 18:00',
        userName: 'Anna P.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Patiënt monitoring',
        service: {
          time: 'Middag 14:00-18:00',
          room: 'Monitoringkamer',
        },
        team: [
          {
            id: '1',
            name: 'Anna P., Nina S.',
            avatarUrl: womanDoctor,
            timeRange: '14:00 - 18:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Anna P',
            avatarUrl: womanDoctor,
            message: 'Monitoring actief',
            timeAgo: '9 min geleden',
          },
        ],
      },
    },
    {
      time: '15:00',
      shift: {
        id: '18-10',
        title: 'Discharge Planning',
        timeRange: '15:00 - 18:00',
        userName: 'Sarah M.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Ontslag planning',
        service: {
          time: 'Middag 15:00-18:00',
          room: 'Ontslagafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Sarah M., Lisa K.',
            avatarUrl: womanDoctor,
            timeRange: '15:00 - 18:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sarah M',
            avatarUrl: womanDoctor,
            message: 'Ontslag procedures gestart',
            timeAgo: '13 min geleden',
          },
        ],
      },
    },
    {
      time: '16:00',
      shift: {
        id: '18-11',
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
    {
      time: '17:00',
      shift: {
        id: '18-12',
        title: 'Evening Monitoring',
        timeRange: '17:00 - 21:00',
        userName: 'Tom W.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'orange',
        description: 'Avond monitoring',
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
            message: 'Monitoring systemen actief',
            timeAgo: '12 min geleden',
          },
        ],
      },
    },
    {
      time: '19:00',
      shift: {
        id: '18-13',
        title: 'Late Evening Shift',
        timeRange: '19:00 - 23:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'blue',
        description: 'Late avond dienst',
        service: {
          time: 'Avond 19:00-23:00',
          room: 'Spoedafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., John D.',
            avatarUrl: asianDoctor,
            timeRange: '19:00 - 23:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Spoedzorg stand-by',
            timeAgo: '7 min geleden',
          },
        ],
      },
    },
    {
      time: '20:00',
      shift: {
        id: '18-14',
        title: 'Evening Rounds',
        timeRange: '20:00 - 22:00',
        userName: 'Omar R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Avond rondes',
        service: {
          time: 'Avond 20:00-22:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Omar R., Mike R.',
            avatarUrl: asianDoctor,
            timeRange: '20:00 - 22:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Omar R',
            avatarUrl: asianDoctor,
            message: 'Avond rondes gestart',
            timeAgo: '4 min geleden',
          },
        ],
      },
    },
    {
      time: '21:00',
      shift: {
        id: '18-15',
        title: 'Night Shift',
        timeRange: '21:00 - 06:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Nacht dienst',
        service: {
          time: 'Nacht 21:00-6:00',
          room: 'Bewakingsruimte',
        },
        team: [
          {
            id: '1',
            name: 'Emma T., Nina S.',
            avatarUrl: womanDoctor,
            timeRange: '21:00 - 06:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Emma T',
            avatarUrl: womanDoctor,
            message: 'Nachtdienst gestart',
            timeAgo: '3 min geleden',
          },
        ],
      },
    },
  ],
  19: [
    {
      time: '06:00',
      shift: {
        id: '19-1',
        title: 'Early Morning Shift',
        timeRange: '06:00 - 09:00',
        userName: 'Lisa K.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Vroege ochtend dienst met patiëntopname',
        service: {
          time: 'Vroeg 6:00-9:00',
          room: 'Opnameafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Lisa K., Sarah M.',
            avatarUrl: womanDoctor,
            timeRange: '06:00 - 09:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Lisa K',
            avatarUrl: womanDoctor,
            message: 'Opname procedures voorbereid',
            timeAgo: '5 min geleden',
          },
        ],
      },
    },
    {
      time: '09:00',
      shift: {
        id: '19-2',
        title: 'Day Shift',
        timeRange: '09:00 - 13:00',
        userName: 'Anna P.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Dag dienst met reguliere zorg',
        service: {
          time: 'Dag 9:00-13:00',
          room: 'Zorgafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Anna P., Emma T.',
            avatarUrl: womanDoctor,
            timeRange: '09:00 - 13:00',
            variant: 'orange',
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
      time: '11:00',
      shift: {
        id: '19-3',
        title: 'Consultation Shift',
        timeRange: '11:00 - 14:00',
        userName: 'Omar R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'blue',
        description: 'Consulten en patiëntbesprekingen',
        service: {
          time: 'Middag 11:00-14:00',
          room: 'Consultatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Omar R., Chris H.',
            avatarUrl: asianDoctor,
            timeRange: '11:00 - 14:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Omar R',
            avatarUrl: asianDoctor,
            message: 'Consulten volgens planning',
            timeAgo: '8 min geleden',
          },
        ],
      },
    },
    {
      time: '13:00',
      shift: {
        id: '19-4',
        title: 'Afternoon Shift',
        timeRange: '13:00 - 17:00',
        userName: 'Mike R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Middag dienst met behandelingen',
        service: {
          time: 'Middag 13:00-17:00',
          room: 'Behandelkamer 3',
        },
        team: [
          {
            id: '1',
            name: 'Mike R., Omar R.',
            avatarUrl: asianDoctor,
            timeRange: '13:00 - 17:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Mike R',
            avatarUrl: asianDoctor,
            message: 'Behandelingen lopen op schema',
            timeAgo: '15 min geleden',
          },
        ],
      },
    },
    {
      time: '15:00',
      shift: {
        id: '19-5',
        title: 'Late Afternoon Shift',
        timeRange: '15:00 - 19:00',
        userName: 'Sophie B.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Late middag dienst met nazorg',
        service: {
          time: 'Middag 15:00-19:00',
          room: 'Nazorgafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Sophie B., Nina S.',
            avatarUrl: womanDoctor,
            timeRange: '15:00 - 19:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sophie B',
            avatarUrl: womanDoctor,
            message: 'Nazorg patiënten stabiel',
            timeAgo: '10 min geleden',
          },
        ],
      },
    },
    {
      time: '17:00',
      shift: {
        id: '19-6',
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
    {
      time: '19:00',
      shift: {
        id: '19-7',
        title: 'Late Evening Shift',
        timeRange: '19:00 - 23:00',
        userName: 'David L.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Late avond dienst met spoedzorg',
        service: {
          time: 'Avond 19:00-23:00',
          room: 'Spoedafdeling',
        },
        team: [
          {
            id: '1',
            name: 'David L., John D.',
            avatarUrl: whiteDoctor,
            timeRange: '19:00 - 23:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'David L',
            avatarUrl: whiteDoctor,
            message: 'Spoedzorg stand-by',
            timeAgo: '3 min geleden',
          },
        ],
      },
    },
    {
      time: '21:00',
      shift: {
        id: '19-8',
        title: 'Night Shift',
        timeRange: '21:00 - 06:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Nacht dienst met bewaking',
        service: {
          time: 'Nacht 21:00-6:00',
          room: 'Bewakingsruimte',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., Mike R.',
            avatarUrl: asianDoctor,
            timeRange: '21:00 - 06:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Nachtdienst gestart',
            timeAgo: '2 min geleden',
          },
        ],
      },
    },
    {
      time: '23:00',
      shift: {
        id: '19-9',
        title: 'Late Night Shift',
        timeRange: '23:00 - 06:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Late nacht dienst met observatie',
        service: {
          time: 'Nacht 23:00-6:00',
          room: 'Observatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Emma T., Anna P.',
            avatarUrl: womanDoctor,
            timeRange: '23:00 - 06:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Emma T',
            avatarUrl: womanDoctor,
            message: 'Observatie patiënten stabiel',
            timeAgo: '7 min geleden',
          },
        ],
      },
    },
    {
      time: '07:00',
      shift: {
        id: '19-10',
        title: 'Morning Rounds',
        timeRange: '07:00 - 10:00',
        userName: 'Nina S.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Ochtend rondes en medicatie',
        service: {
          time: 'Ochtend 7:00-10:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Nina S., Lisa K.',
            avatarUrl: womanDoctor,
            timeRange: '07:00 - 10:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Nina S',
            avatarUrl: womanDoctor,
            message: 'Medicatie rondes gestart',
            timeAgo: '4 min geleden',
          },
        ],
      },
    },
    {
      time: '10:00',
      shift: {
        id: '19-11',
        title: 'Therapy Session',
        timeRange: '10:00 - 12:00',
        userName: 'John D.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Therapie sessies en revalidatie',
        service: {
          time: 'Ochtend 10:00-12:00',
          room: 'Therapieruimte',
        },
        team: [
          {
            id: '1',
            name: 'John D., Sophie B.',
            avatarUrl: whiteDoctor,
            timeRange: '10:00 - 12:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'John D',
            avatarUrl: whiteDoctor,
            message: 'Therapie sessies ingepland',
            timeAgo: '6 min geleden',
          },
        ],
      },
    },
    {
      time: '12:00',
      shift: {
        id: '19-12',
        title: 'Lunch Coverage',
        timeRange: '12:00 - 14:00',
        userName: 'Sarah M.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Lunch dekking en patiëntenzorg',
        service: {
          time: 'Middag 12:00-14:00',
          room: 'Algemene Zorg',
        },
        team: [
          {
            id: '1',
            name: 'Sarah M., Anna P.',
            avatarUrl: womanDoctor,
            timeRange: '12:00 - 14:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sarah M',
            avatarUrl: womanDoctor,
            message: 'Lunch dekking actief',
            timeAgo: '9 min geleden',
          },
        ],
      },
    },
    {
      time: '14:00',
      shift: {
        id: '19-13',
        title: 'Lab Coordination',
        timeRange: '14:00 - 16:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'blue',
        description: 'Lab coördinatie en uitslagen',
        service: {
          time: 'Middag 14:00-16:00',
          room: 'Laboratorium',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., Omar R.',
            avatarUrl: asianDoctor,
            timeRange: '14:00 - 16:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Lab uitslagen verwerkt',
            timeAgo: '11 min geleden',
          },
        ],
      },
    },
    {
      time: '16:00',
      shift: {
        id: '19-14',
        title: 'Patient Discharge',
        timeRange: '16:00 - 18:00',
        userName: 'Lisa K.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Patiënt ontslag en administratie',
        service: {
          time: 'Middag 16:00-18:00',
          room: 'Ontslagafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Lisa K., Tom W.',
            avatarUrl: womanDoctor,
            timeRange: '16:00 - 18:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Lisa K',
            avatarUrl: womanDoctor,
            message: 'Ontslag procedures afgerond',
            timeAgo: '14 min geleden',
          },
        ],
      },
    },
    {
      time: '20:00',
      shift: {
        id: '19-15',
        title: 'Evening Rounds',
        timeRange: '20:00 - 22:00',
        userName: 'Mike R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'blue',
        description: 'Avond rondes en medicatie',
        service: {
          time: 'Avond 20:00-22:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Mike R., David L.',
            avatarUrl: asianDoctor,
            timeRange: '20:00 - 22:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Mike R',
            avatarUrl: asianDoctor,
            message: 'Avond medicatie uitgedeeld',
            timeAgo: '5 min geleden',
          },
        ],
      },
    },
  ],
  20: [
    {
      time: '06:00',
      shift: {
        id: '20-1',
        title: 'Early Morning Shift',
        timeRange: '06:00 - 09:00',
        userName: 'Lisa K.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Vroege ochtend dienst',
        service: {
          time: 'Vroeg 6:00-9:00',
          room: 'Opnameafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Lisa K., Nina S.',
            avatarUrl: womanDoctor,
            timeRange: '06:00 - 09:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Lisa K',
            avatarUrl: womanDoctor,
            message: 'Opname procedures klaar',
            timeAgo: '6 min geleden',
          },
        ],
      },
    },
    {
      time: '07:00',
      shift: {
        id: '20-2',
        title: 'Morning Rounds',
        timeRange: '07:00 - 10:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Ochtend rondes',
        service: {
          time: 'Ochtend 7:00-10:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Emma T., Sarah M.',
            avatarUrl: womanDoctor,
            timeRange: '07:00 - 10:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Emma T',
            avatarUrl: womanDoctor,
            message: 'Medicatie rondes gestart',
            timeAgo: '8 min geleden',
          },
        ],
      },
    },
    {
      time: '08:00',
      shift: {
        id: '20-3',
        title: 'Morning Shift',
        timeRange: '08:00 - 14:00',
        userName: 'Sophie B.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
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
            variant: 'orange',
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
      time: '09:00',
      shift: {
        id: '20-4',
        title: 'Consultation Shift',
        timeRange: '09:00 - 12:00',
        userName: 'Omar R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'blue',
        description: 'Consulten en besprekingen',
        service: {
          time: 'Ochtend 9:00-12:00',
          room: 'Consultatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Omar R., Chris H.',
            avatarUrl: asianDoctor,
            timeRange: '09:00 - 12:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Omar R',
            avatarUrl: asianDoctor,
            message: 'Consulten volgens planning',
            timeAgo: '11 min geleden',
          },
        ],
      },
    },
    {
      time: '10:00',
      shift: {
        id: '20-5',
        title: 'Therapy Session',
        timeRange: '10:00 - 13:00',
        userName: 'John D.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'orange',
        description: 'Therapie sessies',
        service: {
          time: 'Ochtend 10:00-13:00',
          room: 'Therapieruimte',
        },
        team: [
          {
            id: '1',
            name: 'John D., Sophie B.',
            avatarUrl: whiteDoctor,
            timeRange: '10:00 - 13:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'John D',
            avatarUrl: whiteDoctor,
            message: 'Therapie sessies actief',
            timeAgo: '9 min geleden',
          },
        ],
      },
    },
    {
      time: '11:00',
      shift: {
        id: '20-6',
        title: 'Lab Work',
        timeRange: '11:00 - 14:00',
        userName: 'Mike R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'blue',
        description: 'Lab werk en analyses',
        service: {
          time: 'Middag 11:00-14:00',
          room: 'Laboratorium',
        },
        team: [
          {
            id: '1',
            name: 'Mike R., Chris H.',
            avatarUrl: asianDoctor,
            timeRange: '11:00 - 14:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Mike R',
            avatarUrl: asianDoctor,
            message: 'Lab analyses gestart',
            timeAgo: '7 min geleden',
          },
        ],
      },
    },
    {
      time: '12:00',
      shift: {
        id: '20-7',
        title: 'Lunch Coverage',
        timeRange: '12:00 - 15:00',
        userName: 'Anna P.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Lunch dekking',
        service: {
          time: 'Middag 12:00-15:00',
          room: 'Algemene Zorg',
        },
        team: [
          {
            id: '1',
            name: 'Anna P., Sarah M.',
            avatarUrl: womanDoctor,
            timeRange: '12:00 - 15:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Anna P',
            avatarUrl: womanDoctor,
            message: 'Lunch dekking actief',
            timeAgo: '10 min geleden',
          },
        ],
      },
    },
    {
      time: '13:00',
      shift: {
        id: '20-8',
        title: 'Afternoon Treatment',
        timeRange: '13:00 - 17:00',
        userName: 'Nina S.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Middag behandelingen',
        service: {
          time: 'Middag 13:00-17:00',
          room: 'Behandelkamer 3',
        },
        team: [
          {
            id: '1',
            name: 'Nina S., Emma T.',
            avatarUrl: womanDoctor,
            timeRange: '13:00 - 17:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Nina S',
            avatarUrl: womanDoctor,
            message: 'Behandelingen lopen goed',
            timeAgo: '12 min geleden',
          },
        ],
      },
    },
    {
      time: '14:00',
      shift: {
        id: '20-9',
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
    {
      time: '15:00',
      shift: {
        id: '20-10',
        title: 'Patient Monitoring',
        timeRange: '15:00 - 19:00',
        userName: 'Sarah M.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Patiënt monitoring',
        service: {
          time: 'Middag 15:00-19:00',
          room: 'Monitoringkamer',
        },
        team: [
          {
            id: '1',
            name: 'Sarah M., Lisa K.',
            avatarUrl: womanDoctor,
            timeRange: '15:00 - 19:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sarah M',
            avatarUrl: womanDoctor,
            message: 'Monitoring actief',
            timeAgo: '8 min geleden',
          },
        ],
      },
    },
    {
      time: '16:00',
      shift: {
        id: '20-11',
        title: 'Discharge Planning',
        timeRange: '16:00 - 19:00',
        userName: 'Sophie B.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Ontslag planning',
        service: {
          time: 'Middag 16:00-19:00',
          room: 'Ontslagafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Sophie B., Anna P.',
            avatarUrl: womanDoctor,
            timeRange: '16:00 - 19:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sophie B',
            avatarUrl: womanDoctor,
            message: 'Ontslag procedures gestart',
            timeAgo: '14 min geleden',
          },
        ],
      },
    },
    {
      time: '17:00',
      shift: {
        id: '20-12',
        title: 'Evening Shift',
        timeRange: '17:00 - 21:00',
        userName: 'Tom W.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Avond dienst',
        service: {
          time: 'Avond 17:00-21:00',
          room: 'Behandelkamer 2',
        },
        team: [
          {
            id: '1',
            name: 'Tom W., David L.',
            avatarUrl: whiteDoctor,
            timeRange: '17:00 - 21:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Tom W',
            avatarUrl: whiteDoctor,
            message: 'Avond dienst gestart',
            timeAgo: '5 min geleden',
          },
        ],
      },
    },
    {
      time: '19:00',
      shift: {
        id: '20-13',
        title: 'Late Evening Shift',
        timeRange: '19:00 - 23:00',
        userName: 'David L.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'orange',
        description: 'Late avond dienst',
        service: {
          time: 'Avond 19:00-23:00',
          room: 'Spoedafdeling',
        },
        team: [
          {
            id: '1',
            name: 'David L., John D.',
            avatarUrl: whiteDoctor,
            timeRange: '19:00 - 23:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'David L',
            avatarUrl: whiteDoctor,
            message: 'Spoedzorg stand-by',
            timeAgo: '7 min geleden',
          },
        ],
      },
    },
    {
      time: '20:00',
      shift: {
        id: '20-14',
        title: 'Evening Rounds',
        timeRange: '20:00 - 22:00',
        userName: 'Omar R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'blue',
        description: 'Avond rondes',
        service: {
          time: 'Avond 20:00-22:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Omar R., Mike R.',
            avatarUrl: asianDoctor,
            timeRange: '20:00 - 22:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Omar R',
            avatarUrl: asianDoctor,
            message: 'Avond rondes gestart',
            timeAgo: '4 min geleden',
          },
        ],
      },
    },
    {
      time: '21:00',
      shift: {
        id: '20-15',
        title: 'Night Shift',
        timeRange: '21:00 - 06:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Nacht dienst',
        service: {
          time: 'Nacht 21:00-6:00',
          room: 'Bewakingsruimte',
        },
        team: [
          {
            id: '1',
            name: 'Emma T., Nina S.',
            avatarUrl: womanDoctor,
            timeRange: '21:00 - 06:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Emma T',
            avatarUrl: womanDoctor,
            message: 'Nachtdienst gestart',
            timeAgo: '3 min geleden',
          },
        ],
      },
    },
  ],
  21: [
    {
      time: '06:00',
      shift: {
        id: '21-1',
        title: 'Early Morning Shift',
        timeRange: '06:00 - 09:00',
        userName: 'Sarah M.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Vroege ochtend dienst',
        service: {
          time: 'Vroeg 6:00-9:00',
          room: 'Opnameafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Sarah M., Lisa K.',
            avatarUrl: womanDoctor,
            timeRange: '06:00 - 09:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sarah M',
            avatarUrl: womanDoctor,
            message: 'Opname procedures klaar',
            timeAgo: '7 min geleden',
          },
        ],
      },
    },
    {
      time: '07:00',
      shift: {
        id: '21-2',
        title: 'Morning Rounds',
        timeRange: '07:00 - 10:00',
        userName: 'Anna P.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Ochtend rondes',
        service: {
          time: 'Ochtend 7:00-10:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Anna P., Emma T.',
            avatarUrl: womanDoctor,
            timeRange: '07:00 - 10:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Anna P',
            avatarUrl: womanDoctor,
            message: 'Medicatie rondes gestart',
            timeAgo: '9 min geleden',
          },
        ],
      },
    },
    {
      time: '08:00',
      shift: {
        id: '21-3',
        title: 'Morning Shift',
        timeRange: '08:00 - 12:00',
        userName: 'Omar R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'blue',
        description: 'Ochtend dienst met consulten',
        service: {
          time: 'Ochtend 8:00-12:00',
          room: 'Consultatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Omar R., Chris H.',
            avatarUrl: asianDoctor,
            timeRange: '08:00 - 12:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Omar R',
            avatarUrl: asianDoctor,
            message: 'Consulten volgens planning',
            timeAgo: '10 min geleden',
          },
        ],
      },
    },
    {
      time: '09:00',
      shift: {
        id: '21-4',
        title: 'Consultation Shift',
        timeRange: '09:00 - 13:00',
        userName: 'John D.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'orange',
        description: 'Consulten en besprekingen',
        service: {
          time: 'Ochtend 9:00-13:00',
          room: 'Consultatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'John D., Sophie B.',
            avatarUrl: whiteDoctor,
            timeRange: '09:00 - 13:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'John D',
            avatarUrl: whiteDoctor,
            message: 'Consulten ingepland',
            timeAgo: '12 min geleden',
          },
        ],
      },
    },
    {
      time: '10:00',
      shift: {
        id: '21-5',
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
    {
      time: '11:00',
      shift: {
        id: '21-6',
        title: 'Lab Work',
        timeRange: '11:00 - 14:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Lab werk en analyses',
        service: {
          time: 'Middag 11:00-14:00',
          room: 'Laboratorium',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., Mike R.',
            avatarUrl: asianDoctor,
            timeRange: '11:00 - 14:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Lab analyses gestart',
            timeAgo: '8 min geleden',
          },
        ],
      },
    },
    {
      time: '12:00',
      shift: {
        id: '21-7',
        title: 'Lunch Coverage',
        timeRange: '12:00 - 15:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Lunch dekking',
        service: {
          time: 'Middag 12:00-15:00',
          room: 'Algemene Zorg',
        },
        team: [
          {
            id: '1',
            name: 'Emma T., Anna P.',
            avatarUrl: womanDoctor,
            timeRange: '12:00 - 15:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Emma T',
            avatarUrl: womanDoctor,
            message: 'Lunch dekking actief',
            timeAgo: '11 min geleden',
          },
        ],
      },
    },
    {
      time: '13:00',
      shift: {
        id: '21-8',
        title: 'Afternoon Treatment',
        timeRange: '13:00 - 17:00',
        userName: 'Mike R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Middag behandelingen',
        service: {
          time: 'Middag 13:00-17:00',
          room: 'Behandelkamer 3',
        },
        team: [
          {
            id: '1',
            name: 'Mike R., Omar R.',
            avatarUrl: asianDoctor,
            timeRange: '13:00 - 17:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Mike R',
            avatarUrl: asianDoctor,
            message: 'Behandelingen lopen goed',
            timeAgo: '13 min geleden',
          },
        ],
      },
    },
    {
      time: '14:00',
      shift: {
        id: '21-9',
        title: 'Patient Monitoring',
        timeRange: '14:00 - 18:00',
        userName: 'Sophie B.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Patiënt monitoring',
        service: {
          time: 'Middag 14:00-18:00',
          room: 'Monitoringkamer',
        },
        team: [
          {
            id: '1',
            name: 'Sophie B., Nina S.',
            avatarUrl: womanDoctor,
            timeRange: '14:00 - 18:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sophie B',
            avatarUrl: womanDoctor,
            message: 'Monitoring actief',
            timeAgo: '9 min geleden',
          },
        ],
      },
    },
    {
      time: '15:00',
      shift: {
        id: '21-10',
        title: 'Discharge Planning',
        timeRange: '15:00 - 18:00',
        userName: 'Lisa K.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Ontslag planning',
        service: {
          time: 'Middag 15:00-18:00',
          room: 'Ontslagafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Lisa K., Sarah M.',
            avatarUrl: womanDoctor,
            timeRange: '15:00 - 18:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Lisa K',
            avatarUrl: womanDoctor,
            message: 'Ontslag procedures gestart',
            timeAgo: '15 min geleden',
          },
        ],
      },
    },
    {
      time: '16:00',
      shift: {
        id: '21-11',
        title: 'Evening Shift',
        timeRange: '16:00 - 20:00',
        userName: 'Tom W.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Avond dienst',
        service: {
          time: 'Avond 16:00-20:00',
          room: 'Behandelkamer 2',
        },
        team: [
          {
            id: '1',
            name: 'Tom W., David L.',
            avatarUrl: whiteDoctor,
            timeRange: '16:00 - 20:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Tom W',
            avatarUrl: whiteDoctor,
            message: 'Avond dienst gestart',
            timeAgo: '6 min geleden',
          },
        ],
      },
    },
    {
      time: '17:00',
      shift: {
        id: '21-12',
        title: 'Evening Monitoring',
        timeRange: '17:00 - 21:00',
        userName: 'David L.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'orange',
        description: 'Avond monitoring',
        service: {
          time: 'Avond 17:00-21:00',
          room: 'Monitoringkamer',
        },
        team: [
          {
            id: '1',
            name: 'David L., Tom W.',
            avatarUrl: whiteDoctor,
            timeRange: '17:00 - 21:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'David L',
            avatarUrl: whiteDoctor,
            message: 'Monitoring systemen actief',
            timeAgo: '10 min geleden',
          },
        ],
      },
    },
    {
      time: '19:00',
      shift: {
        id: '21-13',
        title: 'Late Evening Shift',
        timeRange: '19:00 - 23:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'blue',
        description: 'Late avond dienst',
        service: {
          time: 'Avond 19:00-23:00',
          room: 'Spoedafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., John D.',
            avatarUrl: asianDoctor,
            timeRange: '19:00 - 23:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Spoedzorg stand-by',
            timeAgo: '8 min geleden',
          },
        ],
      },
    },
    {
      time: '20:00',
      shift: {
        id: '21-14',
        title: 'Evening Rounds',
        timeRange: '20:00 - 22:00',
        userName: 'Omar R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Avond rondes',
        service: {
          time: 'Avond 20:00-22:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Omar R., Mike R.',
            avatarUrl: asianDoctor,
            timeRange: '20:00 - 22:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Omar R',
            avatarUrl: asianDoctor,
            message: 'Avond rondes gestart',
            timeAgo: '5 min geleden',
          },
        ],
      },
    },
    {
      time: '21:00',
      shift: {
        id: '21-15',
        title: 'Night Shift',
        timeRange: '21:00 - 06:00',
        userName: 'Anna P.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Nacht dienst',
        service: {
          time: 'Nacht 21:00-6:00',
          room: 'Bewakingsruimte',
        },
        team: [
          {
            id: '1',
            name: 'Anna P., Emma T.',
            avatarUrl: womanDoctor,
            timeRange: '21:00 - 06:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Anna P',
            avatarUrl: womanDoctor,
            message: 'Nachtdienst gestart',
            timeAgo: '4 min geleden',
          },
        ],
      },
    },
  ],
  22: [
    {
      time: '06:00',
      shift: {
        id: '22-1',
        title: 'Early Morning Shift',
        timeRange: '06:00 - 09:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Vroege ochtend dienst',
        service: {
          time: 'Vroeg 6:00-9:00',
          room: 'Opnameafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Emma T., Nina S.',
            avatarUrl: womanDoctor,
            timeRange: '06:00 - 09:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Emma T',
            avatarUrl: womanDoctor,
            message: 'Opname procedures klaar',
            timeAgo: '8 min geleden',
          },
        ],
      },
    },
    {
      time: '07:00',
      shift: {
        id: '22-2',
        title: 'Morning Rounds',
        timeRange: '07:00 - 10:00',
        userName: 'Lisa K.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Ochtend rondes',
        service: {
          time: 'Ochtend 7:00-10:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Lisa K., Sarah M.',
            avatarUrl: womanDoctor,
            timeRange: '07:00 - 10:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Lisa K',
            avatarUrl: womanDoctor,
            message: 'Medicatie rondes gestart',
            timeAgo: '10 min geleden',
          },
        ],
      },
    },
    {
      time: '07:30',
      shift: {
        id: '22-3',
        title: 'Early Shift',
        timeRange: '07:30 - 15:30',
        userName: 'Sarah M.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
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
            variant: 'blue',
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
      time: '09:00',
      shift: {
        id: '22-4',
        title: 'Consultation Shift',
        timeRange: '09:00 - 12:00',
        userName: 'Omar R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Consulten en besprekingen',
        service: {
          time: 'Ochtend 9:00-12:00',
          room: 'Consultatieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Omar R., Chris H.',
            avatarUrl: asianDoctor,
            timeRange: '09:00 - 12:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Omar R',
            avatarUrl: asianDoctor,
            message: 'Consulten volgens planning',
            timeAgo: '11 min geleden',
          },
        ],
      },
    },
    {
      time: '10:00',
      shift: {
        id: '22-5',
        title: 'Therapy Session',
        timeRange: '10:00 - 13:00',
        userName: 'Sophie B.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Therapie sessies',
        service: {
          time: 'Ochtend 10:00-13:00',
          room: 'Therapieruimte',
        },
        team: [
          {
            id: '1',
            name: 'Sophie B., John D.',
            avatarUrl: womanDoctor,
            timeRange: '10:00 - 13:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Sophie B',
            avatarUrl: womanDoctor,
            message: 'Therapie sessies actief',
            timeAgo: '9 min geleden',
          },
        ],
      },
    },
    {
      time: '11:00',
      shift: {
        id: '22-6',
        title: 'Lab Work',
        timeRange: '11:00 - 14:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Lab werk en analyses',
        service: {
          time: 'Middag 11:00-14:00',
          room: 'Laboratorium',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., Mike R.',
            avatarUrl: asianDoctor,
            timeRange: '11:00 - 14:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Lab analyses gestart',
            timeAgo: '7 min geleden',
          },
        ],
      },
    },
    {
      time: '12:00',
      shift: {
        id: '22-7',
        title: 'Lunch Coverage',
        timeRange: '12:00 - 15:00',
        userName: 'Anna P.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Lunch dekking',
        service: {
          time: 'Middag 12:00-15:00',
          room: 'Algemene Zorg',
        },
        team: [
          {
            id: '1',
            name: 'Anna P., Emma T.',
            avatarUrl: womanDoctor,
            timeRange: '12:00 - 15:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Anna P',
            avatarUrl: womanDoctor,
            message: 'Lunch dekking actief',
            timeAgo: '12 min geleden',
          },
        ],
      },
    },
    {
      time: '13:00',
      shift: {
        id: '22-8',
        title: 'Afternoon Treatment',
        timeRange: '13:00 - 17:00',
        userName: 'Mike R.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Middag behandelingen',
        service: {
          time: 'Middag 13:00-17:00',
          room: 'Behandelkamer 3',
        },
        team: [
          {
            id: '1',
            name: 'Mike R., Omar R.',
            avatarUrl: asianDoctor,
            timeRange: '13:00 - 17:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Mike R',
            avatarUrl: asianDoctor,
            message: 'Behandelingen lopen goed',
            timeAgo: '14 min geleden',
          },
        ],
      },
    },
    {
      time: '14:00',
      shift: {
        id: '22-9',
        title: 'Patient Monitoring',
        timeRange: '14:00 - 18:00',
        userName: 'Nina S.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Patiënt monitoring',
        service: {
          time: 'Middag 14:00-18:00',
          room: 'Monitoringkamer',
        },
        team: [
          {
            id: '1',
            name: 'Nina S., Sophie B.',
            avatarUrl: womanDoctor,
            timeRange: '14:00 - 18:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Nina S',
            avatarUrl: womanDoctor,
            message: 'Monitoring actief',
            timeAgo: '10 min geleden',
          },
        ],
      },
    },
    {
      time: '15:00',
      shift: {
        id: '22-10',
        title: 'Discharge Planning',
        timeRange: '15:00 - 18:00',
        userName: 'Emma T.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'orange',
        description: 'Ontslag planning',
        service: {
          time: 'Middag 15:00-18:00',
          room: 'Ontslagafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Emma T., Lisa K.',
            avatarUrl: womanDoctor,
            timeRange: '15:00 - 18:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Emma T',
            avatarUrl: womanDoctor,
            message: 'Ontslag procedures gestart',
            timeAgo: '16 min geleden',
          },
        ],
      },
    },
    {
      time: '15:30',
      shift: {
        id: '22-11',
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
    {
      time: '17:00',
      shift: {
        id: '22-12',
        title: 'Evening Shift',
        timeRange: '17:00 - 21:00',
        userName: 'Tom W.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'orange',
        description: 'Avond dienst',
        service: {
          time: 'Avond 17:00-21:00',
          room: 'Behandelkamer 2',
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
            message: 'Avond dienst gestart',
            timeAgo: '7 min geleden',
          },
        ],
      },
    },
    {
      time: '19:00',
      shift: {
        id: '22-13',
        title: 'Late Evening Shift',
        timeRange: '19:00 - 23:00',
        userName: 'David L.',
        userRole: 'Beschikbaar',
        avatarUrl: whiteDoctor,
        variant: 'blue',
        description: 'Late avond dienst',
        service: {
          time: 'Avond 19:00-23:00',
          room: 'Spoedafdeling',
        },
        team: [
          {
            id: '1',
            name: 'David L., John D.',
            avatarUrl: whiteDoctor,
            timeRange: '19:00 - 23:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'David L',
            avatarUrl: whiteDoctor,
            message: 'Spoedzorg stand-by',
            timeAgo: '9 min geleden',
          },
        ],
      },
    },
    {
      time: '20:00',
      shift: {
        id: '22-14',
        title: 'Evening Rounds',
        timeRange: '20:00 - 22:00',
        userName: 'Chris H.',
        userRole: 'Beschikbaar',
        avatarUrl: asianDoctor,
        variant: 'orange',
        description: 'Avond rondes',
        service: {
          time: 'Avond 20:00-22:00',
          room: 'Verpleegafdeling',
        },
        team: [
          {
            id: '1',
            name: 'Chris H., Mike R.',
            avatarUrl: asianDoctor,
            timeRange: '20:00 - 22:00',
            variant: 'orange',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Chris H',
            avatarUrl: asianDoctor,
            message: 'Avond rondes gestart',
            timeAgo: '6 min geleden',
          },
        ],
      },
    },
    {
      time: '21:00',
      shift: {
        id: '22-15',
        title: 'Night Shift',
        timeRange: '21:00 - 06:00',
        userName: 'Anna P.',
        userRole: 'Beschikbaar',
        avatarUrl: womanDoctor,
        variant: 'blue',
        description: 'Nacht dienst',
        service: {
          time: 'Nacht 21:00-6:00',
          room: 'Bewakingsruimte',
        },
        team: [
          {
            id: '1',
            name: 'Anna P., Emma T.',
            avatarUrl: womanDoctor,
            timeRange: '21:00 - 06:00',
            variant: 'blue',
          },
        ],
        notices: [
          {
            id: '1',
            userName: 'Anna P',
            avatarUrl: womanDoctor,
            message: 'Nachtdienst gestart',
            timeAgo: '5 min geleden',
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

export type Publication = {
  id: string;
  imageUrl: ImageSourcePropType;
  tags: string[];
  title: string;
  description: string;
  author: {
    name: string;
    avatarUrl?: ImageSourcePropType;
  };
  date: string;
  readTime: number;
};

export const mockPublications: Publication[] = [
  {
    id: '1',
    imageUrl: firstAid,
    tags: ['Covid', 'Vaccine'],
    title: 'Vaccine hesitancy trends',
    description:
      'How do you build stroke risk tools that are both clinically powerful and user-friendly for everyday care?',
    author: {
      name: 'Elijah Oyindamola',
      avatarUrl: youngDoctor,
    },
    date: '20 Jan 2022',
    readTime: 3,
  },
  {
    id: '2',
    imageUrl: firstAid,
    tags: ['Covid', 'Vaccine'],
    title: 'Vaccine hesitancy trends',
    description:
      'How do you build stroke risk tools that are both clinically powerful and user-friendly for everyday care?',
    author: {
      name: 'Elijah Oyindamola',
      avatarUrl: youngDoctor,
    },
    date: '20 Jan 2022',
    readTime: 3,
  },
];
