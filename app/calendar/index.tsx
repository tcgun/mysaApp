import { View, Text, TouchableOpacity } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
// import { styled } from 'nativewind'; // v4 uses classes directly
import { useState, useEffect } from 'react';
import SymptomModal from '../../components/SymptomModal';
import { getAllLogs } from '../../utils/storage';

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
    const [modalVisible, setModalVisible] = useState(false);
    const [markedDates, setMarkedDates] = useState<any>({});
    const [logs, setLogs] = useState<any>({});

    useEffect(() => {
        loadLogs();
    }, []);

    const loadLogs = async () => {
        const allLogs = await getAllLogs();
        setLogs(allLogs);

        const newMarkedDates: any = {};
        Object.values(allLogs).forEach((log: any) => {
            let dotColor = 'blue';
            if (log.isPeriodStart) {
                newMarkedDates[log.date] = { startingDay: true, color: '#FF8FAB', textColor: 'white' };
            } else if (log.symptoms.length > 0) {
                newMarkedDates[log.date] = { marked: true, dotColor: 'orange' };
            }
        });
        setMarkedDates(newMarkedDates);
    };

    const handleDayPress = (day: any) => {
        setSelectedDate(day.dateString);
        setModalVisible(true);
    };

    const selectedLog = logs[selectedDate];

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
                    onDayPress={handleDayPress}
                    markedDates={{
                        ...markedDates,
                        [selectedDate]: { ...markedDates[selectedDate], selected: true, selectedDotColor: 'orange' }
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
                    {selectedDate ? `${selectedDate}` : 'Bir tarih seçin'}
                </Text>

                {selectedLog ? (
                    <View className="bg-white p-4 rounded-xl shadow-sm">
                        {selectedLog.isPeriodStart && (
                            <Text className="text-accent font-bold mb-2">🩸 Regl Başlangıcı</Text>
                        )}
                        {selectedLog.flowLevel && (
                            <Text className="text-text mb-1">Akıntı: {selectedLog.flowLevel}</Text>
                        )}
                        {selectedLog.symptoms.length > 0 && (
                            <Text className="text-text mb-1">Semptomlar: {selectedLog.symptoms.join(', ')}</Text>
                        )}
                        {selectedLog.note && (
                            <Text className="text-gray-500 italic mt-2">"{selectedLog.note}"</Text>
                        )}
                    </View>
                ) : (
                    <Text className="text-gray-400">Bu tarih için kayıt yok.</Text>
                )}
            </View>

            {selectedDate !== '' && (
                <SymptomModal
                    visible={modalVisible}
                    onClose={() => setModalVisible(false)}
                    date={new Date(selectedDate)}
                    onSave={loadLogs}
                />
            )}
        </SafeAreaView>
    );
}
