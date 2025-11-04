export const calculateDiscount = (selectedCourses: number): { discountRate: number, discountDescription: string } => {
    switch (true) {
        case selectedCourses === 1:
            return { discountRate: 0, discountDescription: 'No discount' };
        case selectedCourses === 2:
            return { discountRate: 0.05, discountDescription: '5% discount' };
        case selectedCourses === 3:
            return { discountRate: 0.10, discountDescription: '10% discount' };
        case selectedCourses > 3:
            return { discountRate: 0.15, discountDescription: '15% discount' };
        default:
            return { discountRate: 0, discountDescription: 'No discount' };
    }
};

export const calculateTotalFees = (courses: any[], vatRate: number = 0.15) => {
    const subtotal = courses.reduce((total, course) => total + course.fee, 0);
    const { discountRate } = calculateDiscount(courses.length);
    const discountedAmount = subtotal * (1 - discountRate);
    const vatAmount = discountedAmount * vatRate;
    const total = discountedAmount * (1 + vatRate);

    return {
        subtotal,
        discountRate: discountRate * 100,
        discountAmount: subtotal * discountRate,
        vatRate: vatRate * 100,
        vatAmount,
        total
    };
};