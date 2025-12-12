import { View, Text, TouchableOpacity } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
// import { styled } from 'nativewind'; // v4 uses classes directly
import { useState } from 'react';

// Configure Turkish Locale
LocaleConfig.locales['tr'] = {
    monthNames: [
        'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
        'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ],
    monthNamesShort: ['Oca.', 'Şub.', 'Mar.', 'Nis.', 'May.', 'Haz.', 'Tem.', 'Ağu.', 'Eyl.', 'Eki.', 'Kas.', 'Ara.'],
    dayNames: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'],
    dayNamesShort: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
    today: "Bugün"
};
LocaleConfig.defaultLocale = 'tr';

export default function CalendarScreen() {
    const router = useRouter();
    const [selectedDate, setSelectedDate] = useState('');

    // Mock markers
    const markedDates = {
        '2025-12-01': { startingDay: true, color: '#FF8FAB', textColor: 'white' },
        '2025-12-02': { color: '#FF8FAB', textColor: 'white' },
        '2025-12-03': { color: '#FF8FAB', textColor: 'white' },
        '2025-12-04': { color: '#FF8FAB', textColor: 'white' },
        '2025-12-05': { endingDay: true, color: '#FF8FAB', textColor: 'white' },
        '2025-12-15': { marked: true, dotColor: 'blue', activeOpacity: 0 }, // Ovulation
        '2025-12-29': { startingDay: true, color: '#FF8FAB', textColor: 'white' }, // Predicted
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="px-4 py-4 flex-row items-center border-b border-white/20">
                <TouchableOpacity onPress={() => router.back()} className="mr-4">
                    <Text className="text-2xl text-accent">←</Text>
                </TouchableOpacity>
                <Text className="text-2xl font-bold text-accent">Takvim</Text>
            </View>

            <View className="p-4 bg-white rounded-b-3xl shadow-sm">
                <Calendar
                    onDayPress={day => {
                        setSelectedDate(day.dateString);
                        // router.push({ pathname: '/symptoms', params: { date: day.dateString }});
                    }}
                    markedDates={{
                        ...markedDates,
                        [selectedDate]: { selected: true, disableTouchEvent: true, selectedDotColor: 'orange' }
                    }}
                    theme={{
                        backgroundColor: '#ffffff',
                        calendarBackground: '#ffffff',
                        textSectionTitleColor: '#b6c1cd',
                        selectedDayBackgroundColor: '#FF8FAB',
                        selectedDayTextColor: '#ffffff',
                        todayTextColor: '#FF8FAB',
                        dayTextColor: '#2d4150',
                        textDisabledColor: '#d9e1e8',
                        dotColor: '#00adf5',
                        selectedDotColor: '#ffffff',
                        arrowColor: '#FF8FAB',
                        monthTextColor: '#4A4A4A',
                        indicatorColor: 'blue',
                        textDayFontWeight: '300',
                        textMonthFontWeight: 'bold',
                        textDayHeaderFontWeight: '300',
                        textDayFontSize: 16,
                        textMonthFontSize: 16,
                        textDayHeaderFontSize: 16
                    }}
                    markingType={'period'}
                />
            </View>

            <View className="p-6">
                <Text className="text-lg font-bold text-text mb-4">
                    {selectedDate ? `${selectedDate} Seçildi` : 'Bir tarih seçin'}
                </Text>
                {/* Log summary would go here */}
                {selectedDate === '2025-12-01' && (
                    <View className="bg-white p-4 rounded-xl shadow-sm">
                        <Text className="text-accent font-bold">Regl Başlangıcı</Text>
                        <Text className="text-text mt-2">Ağrı: Orta</Text>
                        <Text className="text-text">Ruh Hali: Yorgun</Text>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
}
