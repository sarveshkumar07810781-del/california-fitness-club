export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  imageUrl?: string;
  imageAlt: string;
  isFeaturedCard?: boolean;
}

export interface ProgramItem {
  id: string;
  index: string;
  title: string;
  duration: string;
  description: string;
  focusLabel: string;
  goalValue: FitnessGoalOption;
  imageUrl: string;
  imageAlt: string;
}

export type FitnessGoalOption =
  | 'Weight Loss'
  | 'Muscle Gain'
  | 'Swimming & Fitness'
  | 'Personal Training'
  | 'General Gym Access';

export type PreferredTimeOption =
  | 'Morning'
  | 'Afternoon'
  | 'Evening / Late Night';

export const CLUB_INFO = {
  name: 'California Fitness Club',
  shortLocation: 'Al Nahda, Dubai',
  address:
    '13th Floor, Mohammed Noor Talib Building, 7A Street (Behind NMC Specialty Hospital), Al Nahda 2, Dubai, UAE',
  hours: 'Open Daily · Closes 12:00 AM',
  phoneDisplay: '+971 56 454 4111',
  phoneHref: 'tel:+971564544111',
  whatsappNumber: '971564544111',
  whatsappBaseUrl: 'https://wa.me/971564544111',
  heroImage: '/src/assets/images/hero_gym_pool_1797857969364.jpg',
};

export const QUICK_STATS = [
  {
    value: '260+',
    label: '5-Star Reviews',
    detail: 'Trusted across Al Nahda',
  },
  {
    value: 'Indoor Pool',
    label: 'Temperature-Controlled',
    detail: 'Year-round lap & aqua access',
  },
  {
    value: '12:00 AM',
    label: 'Open Daily Until Midnight',
    detail: 'Train early morning or late night',
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'indoor-pool',
    title: 'Indoor Temperature-Controlled Swimming Pool',
    category: 'Aquatics',
    description:
      'Swim year-round in a pristine, climate-controlled indoor pool illuminated with calm architectural lighting—ideal for lap training, recovery, and low-impact conditioning.',
    highlights: ['Climate-controlled water', 'Clean lane layout'],
    imageUrl: '/src/assets/images/facility_indoor_pool_1797857968018.jpg',
    imageAlt: 'Indoor temperature-controlled swimming pool at California Fitness Club Dubai',
  },
  {
    id: 'strength-zone',
    title: 'Imported Strength & Free Weights Zone',
    category: 'Strength',
    description:
      'Dedicated resistance floor equipped with heavy-duty power racks, calibrated barbells, plate-loaded machines, and full rows of urethane dumbbells for serious strength progression.',
    highlights: ['Commercial imported rigs', 'Full dumbbell racks'],
    imageUrl: '/src/assets/images/facility_strength_zone_1797857970468.jpg',
    imageAlt: 'Imported strength machines and free weights zone with matte black racks',
  },
  {
    id: 'cardio-arena',
    title: 'Cardio & Functional Training Arena',
    category: 'Conditioning',
    description:
      'High-output treadmills, ellipticals, and rowing stations overlooking an open functional turf lane stocked with kettlebells, sleds, and battle ropes for metabolic training.',
    highlights: ['Functional turf track', 'Endurance stations'],
    imageUrl: '/src/assets/images/facility_cardio_arena_1797857971535.jpg',
    imageAlt: 'Modern cardio machines overlooking functional training turf arena',
  },
  {
    id: 'personal-trainers',
    title: 'Certified 1-on-1 Personal Trainers',
    category: 'Coaching',
    description:
      'Structured one-on-one coaching tailored to your biomechanics, schedule, and goals—from fat loss and mobility to hypertrophy, posture correction, and athletic conditioning.',
    highlights: ['Custom workout plans', 'Form & progress reviews'],
    imageUrl: '/src/assets/images/facility_personal_training_1797857972243.jpg',
    imageAlt: 'Certified personal trainer coaching proper barbell form inside the gym',
  },
  {
    id: 'sauna-lockers',
    title: 'Sauna, Locker & Shower Rooms',
    category: 'Recovery',
    description:
      'Wind down after every session in warm cedar saunas, rainfall shower suites, and spotless private locker rooms built to help you recover and head straight into your day.',
    highlights: ['Cedar wood sauna', 'Clean shower suites'],
    imageUrl: '/src/assets/images/facility_sauna_locker_1797857972959.jpg',
    imageAlt: 'Luxury cedar wood sauna, dark slate rainfall shower, and locker room',
  },
  {
    id: 'ladies-friendly',
    title: 'Ladies-Friendly Workout Environment',
    category: 'Comfort & Privacy',
    description:
      'A welcoming, respectful, and privacy-conscious training space designed for women of all fitness levels—complete with supportive coaching, comfortable zones, and clean facilities.',
    highlights: ['Privacy-conscious setting', 'Supportive coaching'],
    imageAlt: 'Ladies-friendly welcoming fitness club environment',
    isFeaturedCard: true,
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'body-transformation',
    index: '01',
    title: 'Body Transformation & Weight Loss',
    duration: 'Guided Coaching · Flexible Schedule',
    description:
      'Results-driven fat loss training combining metabolic cardio, structured resistance circuits, and sustainable lifestyle habits guided by experienced coaches.',
    focusLabel: 'Inquire for Weight Loss',
    goalValue: 'Weight Loss',
    imageUrl: '/src/assets/images/facility_cardio_arena_1797857971535.jpg',
    imageAlt: 'Body transformation and weight loss training area',
  },
  {
    id: 'strength-hypertrophy',
    index: '02',
    title: 'Strength & Hypertrophy Training',
    duration: 'Progressive Overload · Free Weights',
    description:
      'Build lean muscle mass and raw functional strength with precision barbell mechanics, imported machine isolation work, and disciplined progression plans.',
    focusLabel: 'Inquire for Muscle Gain',
    goalValue: 'Muscle Gain',
    imageUrl: '/src/assets/images/facility_strength_zone_1797857970468.jpg',
    imageAlt: 'Strength and hypertrophy free weights floor',
  },
  {
    id: 'swimming-aqua',
    index: '03',
    title: 'Swimming & Aqua Fitness',
    duration: 'Indoor Pool · All Skill Levels',
    description:
      'Low-impact full-body cardiovascular endurance and joint-friendly conditioning inside our climate-controlled indoor swimming pool year-round.',
    focusLabel: 'Inquire for Swimming',
    goalValue: 'Swimming & Fitness',
    imageUrl: '/src/assets/images/facility_indoor_pool_1797857968018.jpg',
    imageAlt: 'Indoor swimming pool for aqua fitness and lap training',
  },
  {
    id: 'group-hiit',
    index: '04',
    title: 'Group HIIT & Conditioning Classes',
    duration: 'High Energy · Coach-Led Sessions',
    description:
      'Fast-paced team workouts engineered to boost stamina, torch calories, and keep accountability high through dynamic interval and functional drills.',
    focusLabel: 'Inquire for Classes',
    goalValue: 'General Gym Access',
    imageUrl: '/src/assets/images/facility_personal_training_1797857972243.jpg',
    imageAlt: 'Coach-led high-intensity functional conditioning workout',
  },
];

export const FITNESS_GOALS: FitnessGoalOption[] = [
  'Weight Loss',
  'Muscle Gain',
  'Swimming & Fitness',
  'Personal Training',
  'General Gym Access',
];

export const PREFERRED_TIMES: PreferredTimeOption[] = [
  'Morning',
  'Afternoon',
  'Evening / Late Night',
];

export function buildWhatsAppInquiryUrl({
  name,
  phone,
  goal,
  time,
}: {
  name: string;
  phone: string;
  goal: string;
  time: string;
}): string {
  const message = `Hello California Fitness Club! I visited your website and would like to inquire:\n• Name: ${name}\n• Phone: ${phone}\n• Goal: ${goal}\n• Preferred Time: ${time}`;
  return `${CLUB_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildQuickWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ??
    'Hello California Fitness Club! I visited your website and would like to claim a 1-day free trial pass in Al Nahda, Dubai.';
  return `${CLUB_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
