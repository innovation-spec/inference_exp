import React, { useEffect, useState } from 'react';
import { AppState, Button, StyleSheet, Text, View } from 'react-native';
import { useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import { CameraControls } from './src/components/CameraControls';
import { CameraPreview } from './src/components/CameraPreview';

export default function App() {
  const [facing, setFacing] = useState<'front' | 'back'>('front');
  const [appState, setAppState] = useState(AppState.currentState);
  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice(facing);
  const active = appState === 'active';

  useEffect(() => {
    const subscription = AppState.addEventListener('change', setAppState);
    return () => subscription.remove();
  }, []);

  if (!hasPermission) return <View style={styles.center}><Text style={styles.text}>Camera permission is required.</Text><Button title="Enable camera" onPress={requestPermission} /></View>;
  if (!device) return <View style={styles.center}><Text style={styles.text}>No {facing} camera available.</Text></View>;

  return <View style={styles.container}>
    <CameraPreview device={device} active={active} />
    <Text style={styles.header}>Camera preview · MediaPipe integration pending</Text>
    <CameraControls facing={facing} onFlip={() => setFacing((current) => current === 'front' ? 'back' : 'front')} />
  </View>;
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#000' }, center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16, backgroundColor: '#111' }, text: { color: '#fff' }, header: { position: 'absolute', top: 16, alignSelf: 'center', color: '#fff', backgroundColor: 'rgba(0,0,0,0.65)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, fontWeight: '700' } });
