/* ============================================
   CODE ATTRIBUTIONS
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: TypeScript Interfaces and Type Aliases*/
/*AUTHOR: Microsoft Documentation*/
/*DATE: 07/11/2025*/
/*VERSION: 5.x*/
/*AVAILABLE: https://www.typescriptlang.org/docs/handbook/interfaces.html */

/*CODE ATTRIBUTION*/
/*TITLE: Array Data Structure and Initialization*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array */

/*CODE ATTRIBUTION*/
/*TITLE: Exporting and Importing Modules in TypeScript*/
/*AUTHOR: Microsoft Documentation*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://www.typescriptlang.org/docs/handbook/modules.html */

/*CODE ATTRIBUTION*/
/*TITLE: JavaScript Object Literal Syntax*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer */

/*CODE ATTRIBUTION*/
/*TITLE: Defining Constant Variables with const*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const */

/*CODE ATTRIBUTION*/
/*TITLE: TypeScript Literal Union Types*/
/*AUTHOR: Microsoft Documentation*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types */

/*CODE ATTRIBUTION*/
/*TITLE: Exporting JSON-Compatible Data in React Native*/
/*AUTHOR: Expo Documentation Team*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://docs.expo.dev/guides/typescript/ */

/* ============================================
   DATA MODEL AND STRUCTURE
   ============================================ */

/**
 * The `Course` interface defines the **shape** (or blueprint)
 * for all course objects within this application.
 *
 * Interfaces in TypeScript act like contracts — they guarantee that
 * every object using them contains all the specified properties.
 * This ensures data consistency throughout your app, especially when
 * rendering course details across multiple screens (e.g., CourseDetailsScreen).
 */
export interface Course {
    /** Unique numeric ID to distinguish each course */
    id: number;

    /** Human-readable name of the course (e.g., "First Aid") */
    name: string;

    /**
     * The type of course defines whether it belongs
     * to the short (six-week) or long (six-month) category.
     * Using a union literal ('six-month' | 'six-week') restricts the value
     * to these exact strings, avoiding typos or invalid data.
     */
    type: 'six-month' | 'six-week';

    /** The fee associated with the course, stored as a number for easy calculations */
    fee: number;

    /** The purpose or goal statement for the course (helps explain learning outcomes) */
    purpose: string;

    /**
     * An array of key content topics or learning modules covered in this course.
     * Arrays are ideal here since multiple lessons are grouped under one course.
     */
    content: string[];

    /** Duration in weeks or months — stored as a string for flexible display */
    duration: string;

    /** Publicly accessible image URL for the course’s thumbnail or cover photo */
    imageUrl: string;
}

/* ============================================
   SIX-MONTH COURSES DATASET
   ============================================ */

/**
 * This array stores all available **six-month** courses.
 * Each entry follows the `Course` interface structure.
 *
 * Exporting the array allows multiple React Native screens
 * (like `SixMonthCoursesScreen.tsx`) to import and display
 * this information dynamically via FlatList components.
 *
 * The data is written in plain JavaScript objects, making it
 * compatible with both web and mobile environments.
 */
export const sixMonthCourses: Course[] = [
    {
        id: 1,
        name: 'First Aid',
        type: 'six-month',
        fee: 1500,
        purpose: 'To provide first aid awareness and basic life support',
        content: [
            // Each string represents a module or topic covered during training.
            'Wounds and bleeding',
            'Burns and fractures',
            'Emergency scene management',
            'Cardio-Pulmonary Resuscitation (CPR)',
            'Respiratory distress',
        ],
        duration: '12 weeks', // A clear indication of how long the course runs.
        imageUrl: 'https://example.com/first-aid.jpg', // Placeholder; replace with verified image.
    },

    /**
     * Additional six-month courses can be added below in the same structure:
     * Example:
     * {
     *   id: 2,
     *   name: 'Sewing',
     *   type: 'six-month',
     *   fee: 1500,
     *   purpose: 'To teach advanced garment alteration and design',
     *   content: ['Stitch types', 'Machine threading', 'Alterations', 'Custom tailoring'],
     *   duration: '12 weeks',
     *   imageUrl: 'https://example.com/sewing.jpg'
     * }
     */
];

/* ============================================
   SIX-WEEK COURSES DATASET
   ============================================ */

/**
 * This section defines shorter-duration courses that last **six weeks**.
 * These are practical, skill-based programs focusing on foundational competencies.
 *
 * Each course record has consistent fields and a similar object layout,
 * ensuring the UI components render uniformly across both data sets.
 */
export const sixWeekCourses: Course[] = [
    {
        id: 1,
        name: 'Child Minding',
        type: 'six-week',
        fee: 750,
        purpose: 'To provide basic child and baby care',
        content: [
            // The following array elements represent individual lessons or learning outcomes.
            'Birth to six-month old baby needs',
            'Seven-month to one year old needs',
            'Toddler needs',
            'Educational toys',
        ],
        duration: '6 weeks',
        imageUrl: 'https://example.com/child-minding.jpg', // Placeholder; can be replaced with Unsplash/Expo Asset URI.
    },

    /**
     * Example of adding another six-week course:
     * {
     *   id: 2,
     *   name: 'Cooking Basics',
     *   type: 'six-week',
     *   fee: 750,
     *   purpose: 'To introduce participants to safe and nutritious meal preparation',
     *   content: ['Food hygiene', 'Knife safety', 'Meal planning', 'Cooking fundamentals'],
     *   duration: '6 weeks',
     *   imageUrl: 'https://example.com/cooking.jpg'
     * }
     */
];

/* ============================================
   SUMMARY OF DESIGN DECISIONS
   ============================================ */

/**
 * 1. **Interface Enforcement:** Using TypeScript’s `interface` helps catch data errors at compile time,
 *    such as missing fields or incorrect types (e.g., a string where a number is expected).
 *
 * 2. **Const Export:** The `const` keyword ensures that the course arrays cannot be reassigned,
 *    making the data immutable — ideal for static educational content.
 *
 * 3. **Separation of Concerns:** This file is strictly for data management and type definitions.
 *    UI logic, rendering, and navigation are handled in separate screen components.
 *
 * 4. **Scalability:** New courses can be easily appended to these arrays without affecting the app’s logic.
 *
 * 5. **Reusability:** By exporting both the interface and arrays,
 *    multiple components across the project can import this file for consistent data handling.
 */

/* ============================================
   CODE ATTRIBUTION
   ============================================ */
/*TITLE: Best Practices for Data Separation in React Native Projects*/
/*AUTHOR: Expo & React Native Community*/
/*DATE: 07/11/2025*/
/*VERSION: N/A*/
/*AVAILABLE: https://docs.expo.dev/guides/structure/ */

/*TITLE: JavaScript Object Data Modeling and Immutability*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects */
