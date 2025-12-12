import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Link } from 'expo-router';
// import { styled } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';
import { calculateCyclePredictions, getPhaseDescription } from '../utils/cycleCalculator';
import { getUserProfile } from '../utils/storage';
import { useState, useEffect } from 'react';

// Mock data (Normally comes from AsyncStorage/Firestore)
const MOCK_USER_SETTINGS = {
    lastPeriodDate: "2025-12-01", // Assume decent date
    cycleLength: 28,
    periodLength: 5
};

export default function Home() {
    const [userProfile, setUserProfile] = useState<any>(null);
    const [prediction, setPrediction] = useState<any>(null);

    useEffect(() => {
        const loadData = async () => {
            const profile = await getUserProfile();
            if (profile) {
                setUserProfile(profile);
                const pred = calculateCyclePredictions(
                    new Date(profile.lastPeriodStart),
                    profile.cycleDuration,
                    profile.periodDuration
                );
                setPrediction(pred);
            } else {
                const pred = calculateCyclePredictions(
                    new Date(MOCK_USER_SETTINGS.lastPeriodDate),
                    MOCK_USER_SETTINGS.cycleLength,
                    MOCK_USER_SETTINGS.periodLength
                );
                setPrediction(pred);
            }
        };
        loadData();
    }, []);

    if (!prediction) return null;

    const currentPhase = getPhaseDescription(28 - prediction.daysUntilPeriod, 28); // Rough calc for demo

    return (
        <SafeAreaView className="flex-1 bg-background">
            <ScrollView contentContainerStyle={{ padding: 20 }}>

                {/* Header */}
                <View className="flex-row justify-between items-center mb-8">
                    <View>
                        <Text className="text-text text-lg">Merhaba,</Text>
                        <Text className="text-2xl font-bold text-accent">{userProfile?.name || 'Kullanıcı'}</Text>
                    </View>
                    <Link href="/profile" asChild>
                        <TouchableOpacity className="bg-white p-2 rounded-full shadow-sm">
                            <Text className="text-2xl">👤</Text>
                        </TouchableOpacity>
                    </Link>
                </View>

                {/* Cycle Card */}
                <View className="items-center justify-center mb-8">
                    <View className="w-64 h-64 rounded-full border-8 border-white items-center justify-center bg-secondary shadow-lg">
                        <Text className="text-xl text-text mb-2">Regline</Text>
                        <Text className="text-6xl font-bold text-accent mb-2">{prediction.daysUntilPeriod}</Text>
                        <Text className="text-xl text-text">Gün Kaldı</Text>
                    </View>
                    <View className="absolute bottom-0 bg-white px-6 py-2 rounded-full shadow-md">
                        <Text className="text-accent font-semibold">{currentPhase}</Text>
                    </View>
                </View>

                {/* Quick Stats */}
                <View className="flex-row justify-between mb-8">
                    <View className="bg-white p-4 rounded-xl flex-1 mr-3 shadow-sm items-center">
                        <Text className="text-2xl mb-2">💧</Text>
                        <Text className="text-gray-500 text-xs">Sonraki Regl</Text>
                        <Text className="font-bold text-text mt-1">
                            {prediction.nextPeriodStart.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}
                        </Text>
                    </View>
                    <View className="bg-white p-4 rounded-xl flex-1 ml-3 shadow-sm items-center">
                        <Text className="text-2xl mb-2">🥚</Text>
                        <Text className="text-gray-500 text-xs">Tahmini Yum.</Text>
                        <Text className="font-bold text-text mt-1">
                            {prediction.ovulationDate.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}
                        </Text>
                    </View>
                </View>

                <Link href="/calendar" asChild>
                    <TouchableOpacity className="bg-white p-4 rounded-xl flex-row items-center justify-between mb-6 shadow-sm">
                        <View className="flex-row items-center">
                            <Text className="text-2xl mr-4">📅</Text>
                            <Text className="text-lg font-semibold text-text">Takvim Görünümü</Text>
                        </View>
                        <Text className="text-gray-400">→</Text>
                    </TouchableOpacity>
                </Link>

                {/* Actions */}
                <Text className="text-xl font-bold text-text mb-4">Bugün</Text>
                <Link href="/symptoms" asChild>
                    <TouchableOpacity className="bg-primary p-4 rounded-xl flex-row items-center justify-between mb-4 shadow-md">
                        <View className="flex-row items-center">
                            <View className="bg-white/20 p-2 rounded-lg mr-4">
                                <Text className="text-2xl">📝</Text>
                            </View>
                            <View>
                                <Text className="text-white font-bold text-lg">Semptom Ekle</Text>
                                <Text className="text-white/80">Nasıl hissediyorsun?</Text>
                            </View>
                        </View>
                        <Text className="text-white text-2xl">→</Text>
                    </TouchableOpacity>
                </Link>
                <Link href="/onboarding" asChild>
                    <TouchableOpacity className="mt-4 items-center">
                        <Text className="text-gray-400 text-sm underline">Onboarding'i Tekrar Başlat (Dev)</Text>
                    </TouchableOpacity>
                </Link>

                {/* Medical Disclaimer */}
                <Text className="text-gray-400 text-xs text-center mt-8 mb-4">
                    Bu uygulama tıbbi tavsiye vermez. Bilgilendirme amaçlıdır.
                </Text>

            </ScrollView>
        </SafeAreaView>
    );
}
