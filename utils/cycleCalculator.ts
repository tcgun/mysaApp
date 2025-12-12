import { addDays, differenceInDays, format, parseISO, isValid } from 'date-fns';

export interface CyclePrediction {
    nextPeriodStart: Date;
    nextPeriodEnd: Date;
    ovulationDate: Date;
    fertileWindowStart: Date;
    fertileWindowEnd: Date;
    daysUntilPeriod: number;
}

/**
 * Calculates cycle predictions based on the last period date and cycle lengths.
 * 
 * @param lastPeriodStartDate The start date of the last period
 * @param cycleLength Average cycle length (default 28)
 * @param periodLength Average period length (default 5)
 */
export const calculateCyclePredictions = (
    lastPeriodStartDate: Date | string,
    cycleLength: number = 28,
    periodLength: number = 5
): CyclePrediction => {
    const startDate = typeof lastPeriodStartDate === 'string'
        ? parseISO(lastPeriodStartDate)
        : lastPeriodStartDate;

    if (!isValid(startDate)) {
        throw new Error("Invalid start date provided");
    }

    // Next Period
    const nextPeriodStart = addDays(startDate, cycleLength);
    const nextPeriodEnd = addDays(nextPeriodStart, periodLength);

    // Ovulation (Typically 14 days before the NEXT period)
    const ovulationDate = addDays(nextPeriodStart, -14);

    // Fertile Window (5 days before ovulation + ovulation day)
    const fertileWindowStart = addDays(ovulationDate, -5);
    const fertileWindowEnd = ovulationDate;

    // Days until
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time for accurate day calc
    const nextPeriodStartReset = new Date(nextPeriodStart);
    nextPeriodStartReset.setHours(0, 0, 0, 0);

    const daysUntilPeriod = differenceInDays(nextPeriodStartReset, today);

    return {
        nextPeriodStart,
        nextPeriodEnd,
        ovulationDate,
        fertileWindowStart,
        fertileWindowEnd,
        daysUntilPeriod
    };
};

export const getPhaseDescription = (dayOfCycle: number, cycleLength: number): string => {
    if (dayOfCycle >= 1 && dayOfCycle <= 5) return "Menstruasyon (Regl)";
    if (dayOfCycle > 5 && dayOfCycle < cycleLength - 14 - 5) return "Foliküler Faz";
    if (dayOfCycle >= cycleLength - 14 - 5 && dayOfCycle <= cycleLength - 14) return "Doğurganlık Penceresi";
    return "Luteal Faz";
};
