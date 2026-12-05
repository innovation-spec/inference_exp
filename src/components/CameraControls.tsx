import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';

type Props = { facing: 'front' | 'back'; onFlip: () => void };

export function CameraControls({ facing, onFlip }: Props) {
  return <View style={styles.row}>
    <Pressable accessibilityRole="button" hitSlop={8} style={({ pressed }) => [styles.button, pressed && styles.pressed]} onPress={onFlip}><Text style={styles.buttonText}>↻ {facing}</Text></Pressable>
  </View>;
}
const styles = StyleSheet.create({ row: { zIndex: 20, elevation: 20, position: 'absolute', bottom: 24, left: 8, right: 8, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6 }, button: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 16, backgroundColor: 'rgba(0,0,0,0.72)' }, active: { backgroundColor: '#166534' }, pressed: { opacity: 0.65, transform: [{ scale: 0.96 }] }, buttonText: { color: '#fff', fontSize: 12, fontWeight: '600' } });
