import {
  pgTable,
  uuid,
  text,
  varchar,
  timestamp,
  integer,
  boolean,
  jsonb,
} from 'drizzle-orm/pg-core'

export const users = pgTable('users', {
  id: uuid('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  displayName: text('display_name'),
  plan: varchar('plan', { length: 20 }).default('free'),
  targetExamDate: timestamp('target_exam_date'),
  dailyGoalMinutes: integer('daily_goal_minutes').default(15),
  streak: integer('streak').default(0),
  lastActivityDate: timestamp('last_activity_date'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
})

export const vocab = pgTable('vocab', {
  id: uuid('id').primaryKey().defaultRandom(),
  german: text('german').notNull(),
  english: text('english').notNull(),
  category: varchar('category', { length: 50 }),
  partOfSpeech: varchar('part_of_speech', { length: 30 }),
  exampleSentence: text('example_sentence'),
  frequencyScore: integer('frequency_score').default(0),
  createdAt: timestamp('created_at').defaultNow(),
})

export const userVocabProgress = pgTable('user_vocab_progress', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  vocabId: uuid('vocab_id')
    .notNull()
    .references(() => vocab.id, { onDelete: 'cascade' }),
  easeFactor: integer('ease_factor').default(250),
  interval: integer('interval').default(1),
  repetitions: integer('repetitions').default(0),
  nextReviewDate: timestamp('next_review_date').defaultNow(),
  lastReviewDate: timestamp('last_review_date'),
  status: varchar('status', { length: 20 }).default('new'),
  createdAt: timestamp('created_at').defaultNow(),
})

export const examSessions = pgTable('exam_sessions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  exerciseType: varchar('exercise_type', { length: 30 }).notNull(),
  score: integer('score'),
  timeTakenSeconds: integer('time_taken_seconds'),
  durationMinutes: integer('duration_minutes'),
  createdAt: timestamp('created_at').defaultNow(),
})

export const writingSubmissions = pgTable('writing_submissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  prompt: text('prompt').notNull(),
  userText: text('user_text').notNull(),
  grammarScore: integer('grammar_score'),
  taskScore: integer('task_score'),
  registerScore: integer('register_score'),
  overallScore: integer('overall_score'),
  status: varchar('status', { length: 20 }).default('pending'),
  feedback: jsonb('feedback'),
  correctedText: text('corrected_text'),
  wordCount: integer('word_count'),
  processingTimeMs: integer('processing_time_ms'),
  createdAt: timestamp('created_at').defaultNow(),
  completedAt: timestamp('completed_at'),
})

export const speakingSubmissions = pgTable('speaking_submissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  audioUrl: text('audio_url'),
  transcript: text('transcript'),
  grammarScore: integer('grammar_score'),
  taskScore: integer('task_score'),
  pronunciationScore: integer('pronunciation_score'),
  overallScore: integer('overall_score'),
  status: varchar('status', { length: 20 }).default('pending'),
  feedback: jsonb('feedback'),
  durationSeconds: integer('duration_seconds'),
  createdAt: timestamp('created_at').defaultNow(),
  completedAt: timestamp('completed_at'),
})

export const chatMessages = pgTable('chat_messages', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  topic: varchar('topic', { length: 100 }),
  role: varchar('role', { length: 20 }).notNull(),
  content: text('content').notNull(),
  tokenCount: integer('token_count'),
  createdAt: timestamp('created_at').defaultNow(),
})

export const writingPrompts = pgTable('writing_prompts', {
  id: uuid('id').primaryKey().defaultRandom(),
  prompt: text('prompt').notNull(),
  promptType: varchar('prompt_type', { length: 50 }),
  difficulty: varchar('difficulty', { length: 20 }).default('B1'),
  minWords: integer('min_words').default(80),
  maxWords: integer('max_words').default(300),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
})

export const listeningExercises = pgTable('listening_exercises', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title').notNull(),
  audioUrl: text('audio_url'),
  transcript: text('transcript'),
  questions: jsonb('questions'),
  answerKey: jsonb('answer_key'),
  durationSeconds: integer('duration_seconds'),
  difficulty: varchar('difficulty', { length: 20 }).default('B1'),
  createdAt: timestamp('created_at').defaultNow(),
})

export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
export type Vocab = typeof vocab.$inferSelect
export type UserVocabProgress = typeof userVocabProgress.$inferSelect
export type ExamSession = typeof examSessions.$inferSelect
export type WritingSubmission = typeof writingSubmissions.$inferSelect
export type SpeakingSubmission = typeof speakingSubmissions.$inferSelect
export type ChatMessage = typeof chatMessages.$inferSelect
export type WritingPrompt = typeof writingPrompts.$inferSelect
export type ListeningExercise = typeof listeningExercises.$inferSelect