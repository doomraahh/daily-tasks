import { Animated, StyleSheet, Text } from 'react-native';
import GlassPanel from './GlassPanel';

export default function PointsCard({ points, pointsScale }) {
  return (
    <GlassPanel style={styles.pointsCard} intensity={40}>
      <Text style={styles.pointsLabel}>Очки</Text>
      <Animated.Text
        style={[styles.pointsValue, { transform: [{ scale: pointsScale }] }]}
      >
        {points}
      </Animated.Text>
    </GlassPanel>
  );
}

const styles = StyleSheet.create({
  pointsCard: {
    marginBottom: 20,
  },
  pointsLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    marginBottom: 8,
    textAlign: 'center',
  },
  pointsValue: {
    fontSize: 64,
    fontWeight: '100',
    color: '#ffffff',
    textAlign: 'center',
  },
});
