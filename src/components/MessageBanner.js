import { Animated, StyleSheet, Text } from 'react-native';
import GlassPanel from './GlassPanel';

export default function MessageBanner({ message, opacity, translateY }) {
  if (!message) return null;

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY }],
      }}
    >
      <GlassPanel style={styles.messageBox} intensity={35}>
        <Text style={styles.messageText}>{message}</Text>
      </GlassPanel>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  messageBox: {
    marginBottom: 20,
  },
  messageText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '500',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
});
