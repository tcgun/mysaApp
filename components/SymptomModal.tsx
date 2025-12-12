import { View, Text, TouchableOpacity, Modal, ScrollView, TextInput, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { Symptom, SymptomCategory, DayLog } from '../types';
import { saveDayLog, getDayLog } from '../utils/storage';

interface SymptomModalProps {
    visible: boolean;
    onClose: () => void;
    date: Date;
    onSave?: () => void;
}

const SYMPTOMS_LIST: Symptom[] = [
    { id: 'happy', name: 'Mutlu', category: 'mood' },
    { id: 'sad', name: 'Üzgün', category: 'mood' },
    { id: 'anxious', name: 'Endişeli', category: 'mood' },
    { id: 'energetic', name: 'Enerjik', category: 'mood' },
    { id: 'tired', name: 'Yorgun', category: 'physical' },
    { id: 'headache', name: 'Baş Ağrısı', category: 'physical' },
    { id: 'cramps', name: 'Kramp', category: 'physical' },
    { id: 'bloating', name: 'Şişkinlik', category: 'physical' },
    { id: 'acne', name: 'Sivilce', category: 'physical' },
];

export default function SymptomModal({ visible, onClose, date, onSave }: SymptomModalProps) {
    const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
    const [flowLevel, setFlowLevel] = useState<DayLog['flowLevel']>(null);
    const [note, setNote] = useState('');
    const [isPeriodStart, setIsPeriodStart] = useState(false);

    useEffect(() => {
        if (visible) {
            loadDayLog();
        }
    }, [visible, date]);

    const loadDayLog = async () => {
        const dateStr = date.toISOString().split('T')[0];
        const log = await getDayLog(dateStr);
        if (log) {
            setSelectedSymptoms(log.symptoms || []);
            setFlowLevel(log.flowLevel);
            setNote(log.note || '');
            setIsPeriodStart(!!log.isPeriodStart);
        } else {
            setSelectedSymptoms([]);
            setFlowLevel(null);
            setNote('');
            setIsPeriodStart(false);
        }
    };

    const toggleSymptom = (id: string) => {
        if (selectedSymptoms.includes(id)) {
            setSelectedSymptoms(prev => prev.filter(s => s !== id));
        } else {
            setSelectedSymptoms(prev => [...prev, id]);
        }
    };

    const handleSave = async () => {
        const dateStr = date.toISOString().split('T')[0];
        const log: DayLog = {
            date: dateStr,
            symptoms: selectedSymptoms,
            flowLevel,
            isPeriodStart,
            note
        };

        const success = await saveDayLog(log);
        if (success) {
            Alert.alert("Başarılı", "Günlük kaydın başarıyla eklendi.");
            if (onSave) onSave();
            onClose();
        } else {
            Alert.alert("Hata", "Kayıt sırasında bir hata oluştu.");
        }
    };

    const renderSymptomCategory = (category: SymptomCategory, title: string) => (
        <View className="mb-4">
            <Text className="text-lg font-bold text-text mb-2">{title}</Text>
            <View className="flex-row flex-wrap">
                {SYMPTOMS_LIST.filter(s => s.category === category).map(symptom => (
                    <TouchableOpacity
                        key={symptom.id}
                        onPress={() => toggleSymptom(symptom.id)}
                        className={`mr-2 mb-2 px-4 py-2 rounded-full border ${selectedSymptoms.includes(symptom.id) ? 'bg-accent border-accent' : 'bg-white border-gray-200'}`}
                    >
                        <Text className={`${selectedSymptoms.includes(symptom.id) ? 'text-white' : 'text-gray-600'}`}>{symptom.name}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View className="flex-1 justify-end bg-black/50">
                <View className="bg-background rounded-t-3xl h-[85%] p-6">
                    <View className="flex-row justify-between items-center mb-6">
                        <Text className="text-2xl font-bold text-text">
                            {date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}
                        </Text>
                        <TouchableOpacity onPress={onClose}>
                            <Text className="text-gray-500 text-lg">Kapat</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {/* Flow Section */}
                        <View className="mb-6">
                            <Text className="text-lg font-bold text-text mb-2">Akıntı Durumu</Text>
                            <View className="flex-row justify-between">
                                {['light', 'medium', 'heavy', 'spotting'].map((level) => (
                                    <TouchableOpacity
                                        key={level}
                                        onPress={() => setFlowLevel(flowLevel === level ? null : level as any)}
                                        className={`items-center justify-center w-16 h-16 rounded-full border-2 ${flowLevel === level ? 'bg-primary border-primary' : 'bg-white border-gray-200'}`}
                                    >
                                        <Text className={`text-2xl ${flowLevel === level ? 'text-white' : ''}`}>
                                            {level === 'light' ? '💧' : level === 'medium' ? '🩸' : level === 'heavy' ? '🌊' : '🩹'}
                                        </Text>
                                        <Text className={`text-xs mt-1 ${flowLevel === level ? 'text-white' : 'text-gray-500'}`}>
                                            {level === 'light' ? 'Hafif' : level === 'medium' ? 'Orta' : level === 'heavy' ? 'Yoğun' : 'Leke'}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Period Start Toggle */}
                        <TouchableOpacity
                            className={`flex-row items-center justify-between p-4 rounded-xl mb-6 ${isPeriodStart ? 'bg-secondary' : 'bg-white'}`}
                            onPress={() => setIsPeriodStart(!isPeriodStart)}
                        >
                            <Text className="text-lg font-semibold text-text">Regl Başlangıcı mı?</Text>
                            <View className={`w-6 h-6 rounded-full border-2 ${isPeriodStart ? 'bg-accent border-accent' : 'border-gray-300'}`} />
                        </TouchableOpacity>

                        {renderSymptomCategory('mood', 'Ruh Hali')}
                        {renderSymptomCategory('physical', 'Fiziksel Belirtiler')}

                        {/* Note Section */}
                        <View className="mb-20">
                            <Text className="text-lg font-bold text-text mb-2">Not Ekle</Text>
                            <TextInput
                                className="bg-white p-4 rounded-xl text-text h-24"
                                multiline
                                placeholder="Bugün nasıl hissediyorsun?"
                                value={note}
                                onChangeText={setNote}
                                textAlignVertical="top"
                            />
                        </View>
                    </ScrollView>

                    {/* Save Button */}
                    <View className="absolute bottom-8 left-6 right-6">
                        <TouchableOpacity
                            className="bg-accent py-4 rounded-xl items-center shadow-lg"
                            onPress={handleSave}
                        >
                            <Text className="text-white font-bold text-lg">Kaydet</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}
