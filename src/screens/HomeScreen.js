import { useCallback, useRef, useState } from 'react';
import { Animated, Easing, SafeAreaView, ScrollView, StyleSheet, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import tasksPool from '../../data/tasks.json';
import Background from '../components/Background';
import MessageBanner from '../components/MessageBanner';
import NewDayButton from '../components/NewDayButton';
import PointsCard from '../components/PointsCard';
import TasksList from '../components/TasksList';
import { getRandomTasks } from '../utils/getRandomTasks';

export default function HomeScreen() {
  const [points, setPoints] = useState(0);
  const [tasks, setTasks] = useState(() => getRandomTasks(tasksPool));
  const [message, setMessage] = useState('');
  const [dayKey, setDayKey] = useState(0);

  const pointsScale = useRef(new Animated.Value(1)).current;
  const messageOpacity = useRef(new Animated.Value(0)).current;
  const messageTranslateY = useRef(new Animated.Value(12)).current;
  const headerFade = useRef(new Animated.Value(1)).current;
  const listFade = useRef(new Animated.Value(1)).current;

  const animatePoints = useCallback(() => {
    pointsScale.setValue(1);
    Animated.sequence([
      Animated.spring(pointsScale, {
        toValue: 1.2,
        friction: 3,
        useNativeDriver: true,
      }),
      Animated.spring(pointsScale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, [pointsScale]);

  const showMessage = useCallback(
    (text) => {
      setMessage(text);
      messageOpacity.setValue(0);
      messageTranslateY.setValue(12);
      Animated.parallel([
        Animated.timing(messageOpacity, {
          toValue: 1,
          duration: 350,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.spring(messageTranslateY, {
          toValue: 0,
          friction: 6,
          useNativeDriver: true,
        }),
      ]).start();
    },
    [messageOpacity, messageTranslateY],
  );

  const hideMessage = useCallback(() => {
    Animated.timing(messageOpacity, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setMessage(''));
  }, [messageOpacity]);

  const completeTask = (taskId) => {
    const task = tasks.find((item) => item.id === taskId);
    if (!task || task.completed) return;

    setTasks((prev) =>
      prev.map((item) =>
        item.id === taskId ? { ...item, completed: true } : item,
      ),
    );
    setPoints((prev) => prev + task.reward);
    animatePoints();
    showMessage(`Задание выполнено! +${task.reward} очков`);
  };

  const startNewDay = () => {
    Animated.parallel([
      Animated.timing(headerFade, {
        toValue: 0.3,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(listFade, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setPoints(0);
      setTasks(getRandomTasks(tasksPool));
      setDayKey((prev) => prev + 1);
      hideMessage();
      pointsScale.setValue(1);

      headerFade.setValue(0.3);
      listFade.setValue(0);

      Animated.parallel([
        Animated.timing(headerFade, {
          toValue: 1,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(listFade, {
          toValue: 1,
          duration: 450,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  return (
    <Background>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={{ opacity: headerFade }}>
            <Text style={styles.appTitle}>Daily Tasks</Text>
            <Text style={styles.subtitle}>Ежедневные задания</Text>
            <PointsCard points={points} pointsScale={pointsScale} />
          </Animated.View>

          <MessageBanner
            message={message}
            opacity={messageOpacity}
            translateY={messageTranslateY}
          />

          <TasksList
            tasks={tasks}
            dayKey={dayKey}
            onComplete={completeTask}
            opacity={listFade}
          />

          <NewDayButton onPress={startNewDay} />
        </ScrollView>
      </SafeAreaView>
    </Background>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  appTitle: {
    fontSize: 34,
    fontWeight: '200',
    color: '#ffffff',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.45)',
    marginTop: 6,
    marginBottom: 28,
    letterSpacing: 0.8,
  },
});
