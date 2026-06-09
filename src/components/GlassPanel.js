import { Platform, StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';

export default function GlassPanel({ children, style, intensity = 30 }) {
  return (
    <View style={[styles.glassPanel, style]}>
      <BlurView
        intensity={intensity}
        tint="dark"
        style={StyleSheet.absoluteFillObject}
        experimentalBlurMethod={Platform.OS === 'android' ? 'dimezisBlurView' : undefined}
      />
      <View style={styles.glassOverlay} />
      <View style={styles.glassBorder} />
      <View style={styles.glassContent}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  glassPanel: {
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  glassOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  glassBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  glassContent: {
    padding: 18,
    position: 'relative',
    zIndex: 1,
  },
});
