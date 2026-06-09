import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';

export default function NewDayButton({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.newDayButton,
        pressed && styles.newDayButtonPressed,
      ]}
    >
      <BlurView intensity={20} tint="light" style={StyleSheet.absoluteFillObject} />
      <View style={styles.newDayOverlay} />
      <Text style={styles.newDayButtonText}>Новый день</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  newDayButton: {
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  newDayOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  newDayButtonPressed: {
    opacity: 0.75,
  },
  newDayButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    position: 'relative',
    zIndex: 1,
  },
});
