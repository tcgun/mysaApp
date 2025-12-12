# Mysa - Döngü Takip Uygulaması

## Nasıl Çalıştırılır?

Bu proje **Expo** ve **React Native** ile geliştirilmiştir. Çalıştırmak için şu adımları izleyin:

### 1. Ön Hazırlık
Bilgisayarınızda `Node.js` yüklü olmalıdır.

### 2. Bağımlılıkları Yükleyin
Terminalde proje klasörüne gidin ve şu komutu çalıştırın:
```bash
npm install
```

### 3. Uygulamayı Başlatın
Geliştirme sunucusunu başlatmak için:
```bash
npx expo start
```

### 4. Cihazda Görüntüleme
- **Telefonda:** App Store veya Google Play'den **Expo Go** uygulamasını indirin. Terminalde çıkan QR kodu telefonunuzun kamerasıyla taratın.
- **Emülatörde:**
    - Android için `a` tuşuna basın (Android Studio yüklü olmalı).
    - iOS için `i` tuşuna basın (Sadece Mac + Xcode yüklü ise).
    - Web tarayıcısında görmek için `w` tuşuna basın.

## Sorun Giderme
- `AsyncStorage` hatası alırsanız sunucuyu durdurup `npx expo start --clear` komutuyla önbelleği temizleyerek tekrar başlatın.
