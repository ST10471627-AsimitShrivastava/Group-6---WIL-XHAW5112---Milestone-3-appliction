export interface Course {
    id: number;
    name: string;
    type: 'six-month' | 'six-week';
    fee: number;
    purpose: string;
    content: string[];
    duration: string;
    imageUrl: string;
}

export const sixMonthCourses: Course[] = [
    {
        id: 1,
        name: 'First Aid',
        type: 'six-month',
        fee: 1500,
        purpose: 'To provide first aid awareness and basic life support',
        content: [
            'Wounds and bleeding',
            'Burns and fractures',
            'Emergency scene management',
            'Cardio-Pulmonary Resuscitation (CPR)',
            'Respiratory distress'
        ],
        duration: '12 weeks',
        imageUrl: 'https://example.com/first-aid.jpg'
    },
    // Add other six-month courses similarly
];

export const sixWeekCourses: Course[] = [
    {
        id: 1,
        name: 'Child Minding',
        type: 'six-week',
        fee: 750,
        purpose: 'To provide basic child and baby care',
        content: [
            'Birth to six-month old baby needs',
            'Seven-month to one year old needs',
            'Toddler needs',
            'Educational toys'
        ],
        duration: '6 weeks',
        imageUrl: 'https://example.com/child-minding.jpg'
    },
    // Add other six-week courses similarly
];