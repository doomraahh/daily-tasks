Daily Tasks

Стек

- [Expo](https://expo.dev/) ~56
- [React Native](https://reactnative.dev/) 0.85
- [React](https://react.dev/) 19
- `expo-blur` — эффект стекла
- `expo-linear-gradient` — фоновый градиент

Структура проекта

```
task/
├── App.js                          # Точка входа
├── data/
│   └── tasks.json                  # Пул заданий (id, title, reward)
├── src/
│   ├── constants/
│   │   └── config.js               # Константы (кол-во заданий в день)
│   ├── utils/
│   │   └── getRandomTasks.js       # Выбор случайных заданий
│   ├── components/
│   │   ├── Background.js           # Градиентный фон и «орбы»
│   │   ├── GlassPanel.js           # Стеклянная панель (glassmorphism)
│   │   ├── PointsCard.js           # Блок с очками
│   │   ├── MessageBanner.js        # Сообщение о выполнении
│   │   ├── TaskCard.js             # Карточка одного задания
│   │   ├── TasksList.js            # Список заданий
│   │   └── NewDayButton.js         # Кнопка «Новый день»
│   └── screens/
│       └── HomeScreen.js           # Главный экран и логика приложения
├── assets/                         # Иконки и изображения
├── app.json                        # Конфигурация Expo
├── package.json
└── README.md
```

Требования

- [Node.js](https://nodejs.org/) 18 или новее
- npm (устанавливается вместе с Node.js)
- Для телефона: приложение [Expo Go](https://expo.dev/go) (Android / iOS)

Установка и запуск

2. Установите зависимости:

```bash
npm install
```

3. Запустите dev-сервер:

```bash
npm start
```

4. Откройте приложение одним из способов:

| Способ | Команда / действие |
|--------|-------------------|
| Телефон (Expo Go) | Отсканируйте QR-код в терминале |
| Android-эмулятор | `npm run android` или клавиша `a` |
| Браузер | `npm run web` или клавиша `w` |
| iOS (только macOS) | `npm run ios` или клавиша `i` |

> Телефон и компьютер должны быть в одной Wi‑Fi сети.


