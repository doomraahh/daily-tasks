import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import GlassPanel from './GlassPanel';

export default function TaskCard({ task, onComplete, disabled }) {
  const scale = useRef(new Animated.Value(1)).current;
  const checkScale = useRef(new Animated.Value(task.completed ? 1 : 0)).current;
  const opacity = useRef(new Animated.Value(task.completed ? 0.5 : 1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(checkScale, {
        toValue: task.completed ? 1 : 0,
        friction: 5,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: task.completed ? 0.5 : 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [task.completed, checkScale, opacity]);

  const handlePressIn = () => {
    if (disabled) return;
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ opacity, transform: [{ scale }] }}>
      <GlassPanel>
        <View style={styles.taskInfo}>
          <Text style={[styles.taskTitle, task.completed && styles.taskTitleDone]}>
            {task.title}
          </Text>
          <View style={styles.rewardBadge}>
            <Text style={styles.rewardText}>+{task.reward}</Text>
          </View>
        </View>

        <Pressable
          onPress={() => onComplete(task.id)}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={disabled}
          style={({ pressed }) => [
            styles.taskButton,
            task.completed && styles.taskButtonDone,
            pressed && !disabled && styles.taskButtonPressed,
          ]}
        >
          <Text
            style={[
              styles.taskButtonText,
              task.completed && styles.taskButtonTextDone,
            ]}
          >
            {task.completed ? 'Выполнено' : 'Выполнить'}
          </Text>
          {task.completed && (
            <Animated.Text
              style={[styles.checkMark, { transform: [{ scale: checkScale }] }]}
            >
              ✓
            </Animated.Text>
          )}
        </Pressable>
      </GlassPanel>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  taskInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  taskTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '400',
    color: '#ffffff',
    lineHeight: 22,
  },
  taskTitleDone: {
    textDecorationLine: 'line-through',
    color: 'rgba(255, 255, 255, 0.35)',
  },
  rewardBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  rewardText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  taskButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  taskButtonPressed: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  taskButtonDone: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  taskButtonText: {
    color: '#000000',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  taskButtonTextDone: {
    color: '#ffffff',
  },
  checkMark: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
