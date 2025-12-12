import { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ONBOARDING_SLIDES, OnboardingStep } from './_constants';
import { SafeAreaView } from 'react-native-safe-area-context';
import { saveUserProfile } from '../../utils/storage';
import { UserProfile } from '../../types';

export default function OnboardingScreen() {
    const router = useRouter();
    const [step, setStep] = useState<OnboardingStep>('welcome');
    const [slideIndex, setSlideIndex] = useState(0);

    // Legal States
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [privacyAccepted, setPrivacyAccepted] = useState(false);

    // Cycle States
    const [lastPeriodDate, setLastPeriodDate] = useState(new Date());
    const [cycleLength, setCycleLength] = useState(28);
    const [periodLength, setPeriodLength] = useState(5);

    const handleNext = async () => {
        if (step === 'welcome') {
            if (slideIndex < ONBOARDING_SLIDES.length - 1) {
                setSlideIndex(slideIndex + 1);
            } else {
                setStep('legal');
            }
        } else if (step === 'legal') {
            if (termsAccepted && privacyAccepted) {
                setStep('cycle_setup');
            } else {
                Alert.alert("Onay Gerekli", "Devam etmek için yasal metinleri onaylamalısın.");
            }
        } else if (step === 'cycle_setup') {
            setStep('notifications');
        } else if (step === 'notifications') {
            const profile: UserProfile = {
                name: "Kullanıcı", // Default name for now
                cycleDuration: cycleLength,
                periodDuration: periodLength,
                lastPeriodStart: lastPeriodDate.toISOString()
            };

            const success = await saveUserProfile(profile);
            if (success) {
                console.log("Onboarding completed & saved", profile);
                router.replace('/');
            } else {
                Alert.alert("Hata", "Veriler kaydedilirken bir sorun oluştu.");
            }
        }
    };

    const renderWelcome = () => (
        <View className="flex-1 items-center justify-center p-6">
            <View className="h-64 w-64 bg-secondary rounded-full items-center justify-center mb-8">
                <Text className="text-4xl">🌸</Text>
            </View>
            <Text className="text-2xl font-bold text-accent mb-4 text-center">
                {ONBOARDING_SLIDES[slideIndex].title}
            </Text>
            <Text className="text-lg text-text text-center mb-8">
                {ONBOARDING_SLIDES[slideIndex].description}
            </Text>
        </View>
    );

    const renderLegal = () => (
        <View className="flex-1 p-6 justify-center">
            <Text className="text-2xl font-bold text-accent mb-6">Yasal Onaylar</Text>
            <Text className="text-text mb-8">
                Uygulamayı kullanmaya başlamadan önce aşağıdaki metinleri okuyup onaylamalısın.
                Bu uygulama tıbbi teşhis koymaz, sadece bilgilendirme amaçlıdır.
            </Text>

            <TouchableOpacity
                className="flex-row items-center mb-4 p-4 bg-white rounded-xl shadow-sm"
                onPress={() => setTermsAccepted(!termsAccepted)}
            >
                <View className={`w-6 h-6 rounded border-2 border-accent mr-3 ${termsAccepted ? 'bg-accent' : 'bg-transparent'}`} />
                <Text className="flex-1 text-text">Kullanım Koşullarını okudum ve kabul ediyorum.</Text>
            </TouchableOpacity>

            <TouchableOpacity
                className="flex-row items-center mb-4 p-4 bg-white rounded-xl shadow-sm"
                onPress={() => setPrivacyAccepted(!privacyAccepted)}
            >
                <View className={`w-6 h-6 rounded border-2 border-accent mr-3 ${privacyAccepted ? 'bg-accent' : 'bg-transparent'}`} />
                <Text className="flex-1 text-text">Kişisel verilerimin işlenmesine ilişkin Aydınlatma Metnini okudum.</Text>
            </TouchableOpacity>
        </View>
    );

    const renderCycleSetup = () => (
        <View className="flex-1 p-6 justify-center">
            <Text className="text-2xl font-bold text-accent mb-6">Döngü Kurulumu</Text>

            <View className="mb-6">
                <Text className="text-lg text-text mb-2">Döngün genellikle kaç gün sürer?</Text>
                <View className="flex-row items-center justify-between bg-white p-4 rounded-xl">
                    <TouchableOpacity onPress={() => setCycleLength(Math.max(21, cycleLength - 1))}>
                        <Text className="text-2xl text-accent">-</Text>
                    </TouchableOpacity>
                    <Text className="text-xl font-bold text-text">{cycleLength} Gün</Text>
                    <TouchableOpacity onPress={() => setCycleLength(Math.min(45, cycleLength + 1))}>
                        <Text className="text-2xl text-accent">+</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View className="mb-6">
                <Text className="text-lg text-text mb-2">Reglin kaç gün sürer?</Text>
                <View className="flex-row items-center justify-between bg-white p-4 rounded-xl">
                    <TouchableOpacity onPress={() => setPeriodLength(Math.max(2, periodLength - 1))}>
                        <Text className="text-2xl text-accent">-</Text>
                    </TouchableOpacity>
                    <Text className="text-xl font-bold text-text">{periodLength} Gün</Text>
                    <TouchableOpacity onPress={() => setPeriodLength(Math.min(10, periodLength + 1))}>
                        <Text className="text-2xl text-accent">+</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    const renderNotifications = () => (
        <View className="flex-1 p-6 justify-center items-center">
            <View className="h-40 w-40 bg-secondary rounded-full items-center justify-center mb-8">
                <Text className="text-5xl">🔔</Text>
            </View>
            <Text className="text-2xl font-bold text-accent mb-4 text-center">Hatırlatmalar</Text>
            <Text className="text-text text-center mb-8">
                Regl dönemin yaklaşınca sana haber vermemizi ister misin? İçerik kilit ekranında gizli kalır.
            </Text>

            <TouchableOpacity
                className="bg-accent px-8 py-3 rounded-full mb-4 w-full"
                onPress={handleNext}
            >
                <Text className="text-white font-bold text-lg text-center">İzin Ver</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleNext}>
                <Text className="text-gray-500 text-lg">Şimdi Değil</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-background">
            {step === 'welcome' && renderWelcome()}
            {step === 'legal' && renderLegal()}
            {step === 'cycle_setup' && renderCycleSetup()}
            {step === 'notifications' && renderNotifications()}

            {step !== 'notifications' && (
                <View className="p-6">
                    <TouchableOpacity
                        className={`bg-primary py-4 rounded-xl items-center ${step === 'legal' && (!termsAccepted || !privacyAccepted) ? 'opacity-50' : ''}`}
                        onPress={handleNext}
                        disabled={step === 'legal' && (!termsAccepted || !privacyAccepted)}
                    >
                        <Text className="text-white font-bold text-lg">
                            {step === 'welcome' ? (slideIndex < ONBOARDING_SLIDES.length - 1 ? 'İlerle' : 'Başla') : 'Devam Et'}
                        </Text>
                    </TouchableOpacity>
                </View>
            )}
        </SafeAreaView>
    );
}
