export type OnboardingStep = 'welcome' | 'legal' | 'cycle_setup' | 'notifications';

export const ONBOARDING_SLIDES = [
    {
        id: 1,
        title: "Döngünü Tanı",
        description: "Vücudunun ritmini keşfet, sağlığını yakından takip et.",
        image: "calendar"
    },
    {
        id: 2,
        title: "Semptomlarını İzle",
        description: "Ağrı, ruh hali ve enerjini kaydederek desenleri gör.",
        image: "activity"
    },
    {
        id: 3,
        title: "Gizliliğin Önceliğimiz",
        description: "Verilerin sadece senin kontrolünde. Güvenli ve şifreli.",
        image: "lock"
    }
];
