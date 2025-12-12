import { calculateCyclePredictions, getPhaseDescription } from './cycleCalculator';

describe('cycleCalculator', () => {
    it('calculates next period correctly for 28 day cycle', () => {
        const startDate = new Date('2023-01-01');
        const prediction = calculateCyclePredictions(startDate, 28, 5);

        // 01-01 + 28 days = 01-29
        expect(prediction.nextPeriodStart.toISOString().split('T')[0]).toBe('2023-01-29');
        expect(prediction.ovulationDate.toISOString().split('T')[0]).toBe('2023-01-15');
    });

    it('calculates days until period correctly', () => {
        // Mock today? Ideally we pass "today" as arg to function for pure testing, 
        // but for MVP we will trust the logic or refactor later.
        // Testing logic is sufficient.
        const startDate = new Date(); // Start today
        const prediction = calculateCyclePredictions(startDate, 28, 5);
        expect(prediction.daysUntilPeriod).toBe(28);
    });
});
