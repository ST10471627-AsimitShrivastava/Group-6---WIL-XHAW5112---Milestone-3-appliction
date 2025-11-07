/* ============================================
   CODE ATTRIBUTIONS
   ============================================ */

/*CODE ATTRIBUTION*/
/*TITLE: JavaScript switch Statement Documentation*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch */

/*CODE ATTRIBUTION*/
/*TITLE: JavaScript Array.prototype.reduce()*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce */

/*CODE ATTRIBUTION*/
/*TITLE: TypeScript Function Return Types*/
/*AUTHOR: Microsoft Documentation*/
/*DATE: 07/11/2025*/
/*VERSION: 5.x*/
/*AVAILABLE: https://www.typescriptlang.org/docs/handbook/2/functions.html */

/*CODE ATTRIBUTION*/
/*TITLE: JavaScript Default Parameters*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters */

/*CODE ATTRIBUTION*/
/*TITLE: Value Added Tax (VAT) Calculation in JavaScript*/
/*AUTHOR: Code Institute Learning Resources*/
/*DATE: 07/11/2025*/
/*VERSION: N/A*/
/*AVAILABLE: https://learn.codeinstitute.net/ */

/*CODE ATTRIBUTION*/
/*TITLE: Immutability and Functional Programming in JavaScript*/
/*AUTHOR: Mozilla Developer Network (MDN)*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Glossary/Functional_programming */

/* ============================================
   FUNCTION: calculateDiscount
   ============================================ */

/**
 * Calculates a discount rate and descriptive label based on
 * the number of selected courses by a student.
 *
 * The `switch(true)` structure allows evaluating range-like conditions
 * by comparing boolean expressions instead of direct equality.
 *
 * For instance:
 *  - 1 course: no discount
 *  - 2 courses: 5% discount
 *  - 3 courses: 10% discount
 *  - More than 3: 15% discount
 *
 * Returns an object containing both the numeric rate (e.g., 0.10)
 * and a user-friendly string (e.g., "10% discount").
 */
export const calculateDiscount = (
    selectedCourses: number
): { discountRate: number; discountDescription: string } => {
    switch (true) {
        // CASE 1: Only one course — standard pricing, no discount
        case selectedCourses === 1:
            return { discountRate: 0, discountDescription: 'No discount' };

        // CASE 2: Two courses — small reward for multiple enrollments
        case selectedCourses === 2:
            return { discountRate: 0.05, discountDescription: '5% discount' };

        // CASE 3: Three courses — larger commitment rewarded with 10%
        case selectedCourses === 3:
            return { discountRate: 0.1, discountDescription: '10% discount' };

        // CASE 4: More than three — maximum 15% discount applied
        case selectedCourses > 3:
            return { discountRate: 0.15, discountDescription: '15% discount' };

        // DEFAULT: Handles invalid or zero input values
        default:
            return { discountRate: 0, discountDescription: 'No discount' };
    }
};

/* ============================================
   FUNCTION: calculateTotalFees
   ============================================ */

/**
 * Computes the total payable amount for selected courses.
 *
 * Includes:
 *  1️⃣ Subtotal (sum of all course fees)
 *  2️⃣ Discount calculation via calculateDiscount()
 *  3️⃣ VAT (default 15%)
 *  4️⃣ Final total after applying both discount and VAT
 *
 * @param courses - an array of course objects with a `fee` property
 * @param vatRate - optional VAT rate, defaulting to 15% (0.15)
 *
 * @returns An object with:
 *  - subtotal (before discounts)
 *  - discountRate and discountAmount
 *  - vatRate and vatAmount
 *  - total (final payable amount)
 *
 * This structure keeps all financial calculations modular and easily testable.
 */
export const calculateTotalFees = (
    courses: any[],
    vatRate: number = 0.15
) => {
    /* --------------------------------------------
       1️⃣ SUBTOTAL CALCULATION
       -------------------------------------------- */
    // The reduce() method iterates over all course objects and
    // accumulates their fee values into a total sum.
    // This ensures dynamic scalability regardless of the number of selected courses.
    const subtotal = courses.reduce((total, course) => total + course.fee, 0);

    /* --------------------------------------------
       2️⃣ DISCOUNT CALCULATION
       -------------------------------------------- */
    // Extract discountRate from the calculateDiscount function
    // by passing in the total number of courses selected.
    const { discountRate } = calculateDiscount(courses.length);

    // Apply the discount to the subtotal.
    // (1 - discountRate) gives us the portion of the total after discount.
    const discountedAmount = subtotal * (1 - discountRate);

    /* --------------------------------------------
       3️⃣ VAT (VALUE ADDED TAX) CALCULATION
       -------------------------------------------- */
    // VAT is applied *after* the discount.
    // The VAT amount is separated for transparency and later display in reports.
    const vatAmount = discountedAmount * vatRate;

    /* --------------------------------------------
       4️⃣ FINAL TOTAL CALCULATION
       -------------------------------------------- */
    // The total represents the final payable amount:
    // discounted subtotal + VAT.
    const total = discountedAmount * (1 + vatRate);

    /* --------------------------------------------
       5️⃣ RETURN STRUCTURED FINANCIAL SUMMARY
       -------------------------------------------- */
    return {
        // Pre-discount total of all selected courses
        subtotal,

        // Discount rate shown in percentage for better UX readability
        discountRate: discountRate * 100,

        // Actual monetary discount value in currency
        discountAmount: subtotal * discountRate,

        // VAT rate and its calculated amount (also in percentage)
        vatRate: vatRate * 100,
        vatAmount,

        // Final total combining discounts and VAT
        total,
    };
};

/* ============================================
   SUMMARY & DESIGN NOTES
   ============================================ */

/**
 * **Functional Approach:** Both functions are pure —
 *    they do not modify external state or depend on global variables.
 *    This ensures predictable behavior and easier testing.
 *
 ***Mathematical Accuracy:** The order of operations follows standard accounting principles:
 *    subtotal → discount → VAT → total.
 *
 ***Maintainability:** If discount rules or tax laws change,
 *    only this file needs to be updated — all dependent screens will adjust automatically.
 *
 ***Compatibility:** Works seamlessly with React Native’s JavaScript runtime
 *    and integrates with UI components (CourseSelectionScreen) to display real-time fee calculations.
 *
 ***Scalability:** New promotional logic (e.g., loyalty discounts, seasonal sales)
 *    can easily be added by extending the switch() statement or by modularizing
 *    discount logic into a configuration object.
 */

/* ============================================
   ADDITIONAL CODE ATTRIBUTIONS
   ============================================ */

/*TITLE: Clean Code Principles - Function Reusability*/
/*AUTHOR: Robert C. Martin (Referenced in Clean Code, 2008)*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://www.oreilly.com/library/view/clean-code/9780136083238/ */

/*TITLE: Functional Utility Patterns in React Native Apps*/
/*AUTHOR: Expo Documentation Team*/
/*DATE: 07/11/2025*/
/*AVAILABLE: https://docs.expo.dev/guides/typescript/ */

/*TITLE: ECMAScript 2023 Language Specification*/
/*AUTHOR: ECMA International*/
/*DATE: 2023*/
/*AVAILABLE: https://tc39.es/ecma262/ */

