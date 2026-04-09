import React from 'react';
import { View, Text, Button, PermissionsAndroid, Alert } from 'react-native';

const App = () => {

  // Konstanta permission (sesuai yang kamu minta)
  const CAMERA = 'android.permission.CAMERA';

  // Fungsi untuk meminta izin
  const requestPermission = async () => {
    try {
      // Request permission ke sistem Android (akan muncul popup)
      const granted = await PermissionsAndroid.request(
        CAMERA,
        {
          title: "Izin Kamera",
          message: "Aplikasi membutuhkan akses kamera",
          buttonPositive: "OK",
        }
      );

      // Mengecek hasil dari user
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        Alert.alert("Berhasil", "Izin diberikan oleh sistem ✅");
      } else {
        Alert.alert("Gagal", "Izin ditolak oleh user ❌");
      }
    } catch (err) {
      console.warn(err);
    }
  };

  return (
    <View style={{ marginTop: 50, alignItems: 'center' }}>
      
      {/* Judul aplikasi */}
      <Text style={{ marginBottom: 20 }}>
        Permission Android (Kamera)
      </Text>

      {/* Tombol untuk memicu permission */}
      <Button
        title="Minta Izin Kamera"
        onPress={requestPermission}
      />
    </View>
  );
};

export default App;