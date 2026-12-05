import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { ObjectDetection } from '../types/objectDetection';

export function ObjectOverlay({ objects }: { objects: ObjectDetection[] }) {
  return <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.overlay]}>
    {objects.map((object, index) => (
      <View key={`${object.label}-${index}`} style={[styles.box, { left: object.box.x, top: object.box.y, width: object.box.width, height: object.box.height }]}>
        <Text style={styles.label}>{object.label} {(object.confidence * 100).toFixed(0)}%</Text>
      </View>
    ))}
  </View>;
}

const styles = StyleSheet.create({
  overlay: { zIndex: 10, elevation: 10 },
  box: { position: 'absolute', borderWidth: 2, borderColor: '#38bdf8', borderRadius: 4 },
  label: { position: 'absolute', bottom: '100%', left: -2, color: '#fff', backgroundColor: '#0369a1', paddingHorizontal: 5, paddingVertical: 2, fontSize: 11, fontWeight: '700' },
});
