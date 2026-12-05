import React from 'react';
import { StyleSheet } from 'react-native';
import { Camera } from 'react-native-vision-camera';
import type { CameraDevice } from 'react-native-vision-camera';
export function CameraPreview({ device, active }: { device: CameraDevice; active: boolean }) {
  return <Camera style={[StyleSheet.absoluteFill, styles.camera]} device={device} isActive={active} orientationSource="interface" resizeMode="cover" implementationMode="compatible" />;
}
const styles = StyleSheet.create({ camera: { zIndex: 0, elevation: 0 } });
