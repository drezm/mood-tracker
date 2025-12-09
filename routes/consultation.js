const express = require('express');
const router = express.Router();

// Этот файл содержит ТОЛЬКО серверные API маршруты
// Весь клиентский код с document.getElementById должен быть в index.html

// Объект с шаблонами вопросов для консультирования
const consultationTemplates = {
  stress: [
    {
      question: '🌙 Что сейчас вызывает у тебя больше всего стресса?',
      follow_up_question: 'Как это влияет на твою повседневную жизнь?',
      description: 'Управление стрессом'
    }
  ],
  relationships: [
    {
      question: '💕 Как дела с твоими близкими отношениями?',
      follow_up_question: 'Что бы ты хотел улучшить в этих отношениях?',
      description: 'Отношения'
    }
  ],
  career: [
    {
      question: '💼 Как ты себя чувствуешь на работе/учебе?',
      follow_up_question: 'Каковы твои карьерные планы на ближайший год?',
      description: 'Карьера'
    }
  ],
  anxiety: [
    {
      question: '😰 Что вызывает у тебя тревогу в последнее время?',
      follow_up_question: 'Как ты обычно справляешься с тревогой?',
      description: 'Тревога'
    }
  ],
  goals: [
    {
      question: '🎯 Какая у тебя главная цель на этот период?',
      follow_up_question: 'Какие шаги ты уже предпринимаешь для ее достижения?',
      description: 'Цели'
    }
  ],
  selfworth: [
    {
      question: '✨ Как ты оцениваешь свою ценность как человека?',
      follow_up_question: 'Что бы ты хотел изменить в себе?',
      description: 'Самооценка'
    }
  ],
  emotions: [
    {
      question: '🎭 Какие эмоции ты переживаешь сегодня?',
      follow_up_question: 'Откуда они возникают, по твоему мнению?',
      description: 'Эмоции'
    }
  ],
  past: [
    {
      question: '📖 Есть ли в твоем прошлом события, которые тебя беспокоят?',
      follow_up_question: 'Как ты пытался справиться с этим?',
      description: 'Прошлое'
    }
  ],
  hope: [
    {
      question: '🌟 На что ты больше всего надеешься?',
      follow_up_question: 'Как ты себя чувствуешь относительно будущего?',
      description: 'Надежда'
    }
  ],
  communication: [
    {
      question: '💬 Как дела с твоей коммуникацией с окружающими?',
      follow_up_question: 'Какие трудности ты испытываешь в общении?',
      description: 'Коммуникация'
    }
  ]
};

// GET - получить шаблоны для категории
router.get('/templates/:categoryId', (req, res) => {
  const { categoryId } = req.params;
  const templates = consultationTemplates[categoryId] || [];
  res.json(templates);
});

// POST - сохранить сессию консультирования (требует авторизации)
router.post('/session', (req, res) => {
  try {
    // Здесь должна быть логика сохранения в БД
    const { topic, initial_question, therapist_question, user_response, insights } = req.body;
    
    // Валидация
    if (!topic || !user_response) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // TODO: сохранить в базу данных
    // const session = await db.consultationSessions.create({
    //   user_id: req.user.id,
    //   topic,
    //   initial_question,
    //   therapist_question,
    //   user_response,
    //   insights,
    //   created_at: new Date()
    // });

    res.json({ success: true, message: 'Сессия сохранена' });
  } catch (error) {
    console.error('Error saving consultation session:', error);
    res.status(500).json({ error: 'Failed to save session' });
  }
});

// GET - получить историю сессий (требует авторизации)
router.get('/sessions', (req, res) => {
  try {
    // TODO: получить из базы данных
    // const sessions = await db.consultationSessions.findMany({
    //   where: { user_id: req.user.id },
    //   orderBy: { created_at: 'desc' }
    // });

    // Пока возвращаем пустой массив
    res.json([]);
  } catch (error) {
    console.error('Error fetching consultation sessions:', error);
    res.status(500).json({ error: 'Failed to fetch sessions' });
  }
});

module.exports = router;