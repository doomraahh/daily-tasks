import { Animated, StyleSheet, Text } from 'react-native';
import TaskCard from './TaskCard';

export default function TasksList({ tasks, dayKey, onComplete, opacity }) {
  return (
    <Animated.View style={[styles.tasksList, { opacity }]}>
      <Text style={styles.sectionTitle}>Задания на сегодня</Text>
      {tasks.map((task) => (
        <TaskCard
          key={`${dayKey}-${task.id}`}
          task={task}
          onComplete={onComplete}
          disabled={task.completed}
        />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.55)',
    marginBottom: 14,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  tasksList: {
    gap: 14,
    marginBottom: 28,
  },
});
