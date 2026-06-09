import { DAILY_TASK_COUNT } from '../constants/config';

export function getRandomTasks(pool, count = DAILY_TASK_COUNT) {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((task) => ({
    ...task,
    completed: false,
  }));
}
