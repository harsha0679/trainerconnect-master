import {
  pgTable,
  uuid,
  text,
  varchar,
  timestamp,
  pgEnum,
  boolean,
  integer,
  jsonb,
  date,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const roleEnum = pgEnum('user_role', ['trainer', 'recruiter']);
export const statusEnum = pgEnum('user_status', ['onboarding', 'active']);
export const trainingModeEnum = pgEnum('training_mode', ['online', 'offline', 'both']);
export const availabilityEnum = pgEnum('availability', ['available', 'booked', 'on_request']);
export const profileStatusEnum = pgEnum('profile_status', ['draft', 'in_progress', 'live', 'hidden']);
export const orgTypeEnum = pgEnum('org_type', ['corporate', 'institute', 'agency', 'startup', 'other']);
export const positionStatusEnum = pgEnum('position_status', ['open', 'shortlisting', 'closed']);
export const applicationStatusEnum = pgEnum('application_status', ['applied', 'shortlisted', 'selected', 'rejected']);
export const notificationTypeEnum = pgEnum('notification_type', ['new_application', 'status_change', 'message', 'position_match', 'recruiter_update']);

// Users Table (Auth)
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: text('password_hash'), // For credentials provider
  name: varchar('name', { length: 255 }),
  phone: varchar('phone', { length: 50 }),
  city: varchar('city', { length: 100 }),
  role: roleEnum('role'),
  avatarUrl: text('avatar_url'),
  status: statusEnum('status').default('onboarding').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Trainer Profiles
export const trainerProfiles = pgTable('trainer_profiles', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  summary: text('summary'),
  trainingMode: trainingModeEnum('training_mode'),
  languages: jsonb('languages'),
  experienceYears: integer('experience_years'),
  dayRateMin: integer('day_rate_min'),
  dayRateMax: integer('day_rate_max'),
  availability: availabilityEnum('availability').default('available'),
  profileStatus: profileStatusEnum('profile_status').default('draft').notNull(),
  slug: varchar('slug', { length: 255 }).unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Trainer Skills
export const trainerSkills = pgTable('trainer_skills', {
  id: uuid('id').defaultRandom().primaryKey(),
  trainerId: uuid('trainer_id').notNull().references(() => trainerProfiles.id, { onDelete: 'cascade' }),
  skill: varchar('skill', { length: 100 }).notNull(),
});

// Work History
export const workHistory = pgTable('work_history', {
  id: uuid('id').defaultRandom().primaryKey(),
  trainerId: uuid('trainer_id').notNull().references(() => trainerProfiles.id, { onDelete: 'cascade' }),
  organization: varchar('organization', { length: 255 }).notNull(),
  role: varchar('role', { length: 255 }).notNull(),
  description: text('description'),
  startDate: date('start_date'),
  endDate: date('end_date'),
});

// Certifications
export const certifications = pgTable('certifications', {
  id: uuid('id').defaultRandom().primaryKey(),
  trainerId: uuid('trainer_id').notNull().references(() => trainerProfiles.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 255 }).notNull(),
  issuer: varchar('issuer', { length: 255 }).notNull(),
  fileUrl: text('file_url'),
  issuedDate: date('issued_date'),
});

// Recruiter Profiles
export const recruiterProfiles = pgTable('recruiter_profiles', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  orgName: varchar('org_name', { length: 255 }).notNull(),
  orgType: orgTypeEnum('org_type'),
  bio: text('bio'),
  website: text('website'),
  verified: boolean('verified').default(false).notNull(),
  slug: varchar('slug', { length: 255 }).unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Positions (Job Postings)
export const positions = pgTable('positions', {
  id: uuid('id').defaultRandom().primaryKey(),
  recruiterId: uuid('recruiter_id').notNull().references(() => recruiterProfiles.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 255 }).notNull(),
  topic: varchar('topic', { length: 255 }),
  city: varchar('city', { length: 100 }),
  mode: trainingModeEnum('mode'),
  startDate: date('start_date'),
  duration: varchar('duration', { length: 100 }),
  targetAudience: varchar('target_audience', { length: 255 }),
  budgetMin: integer('budget_min'),
  budgetMax: integer('budget_max'),
  tfaProvided: boolean('tfa_provided').default(false),
  curriculumUrl: text('curriculum_url'),
  recruiterNote: text('recruiter_note'),
  status: positionStatusEnum('status').default('open').notNull(),
  slug: varchar('slug', { length: 255 }).unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Applications
export const applications = pgTable('applications', {
  id: uuid('id').defaultRandom().primaryKey(),
  positionId: uuid('position_id').notNull().references(() => positions.id, { onDelete: 'cascade' }),
  trainerId: uuid('trainer_id').notNull().references(() => trainerProfiles.id, { onDelete: 'cascade' }),
  coverNote: text('cover_note'),
  status: applicationStatusEnum('status').default('applied').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Messages
export const messages = pgTable('messages', {
  id: uuid('id').defaultRandom().primaryKey(),
  senderId: uuid('sender_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  receiverId: uuid('receiver_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  threadId: uuid('thread_id').notNull(),
  content: text('content').notNull(),
  isRead: boolean('is_read').default(false).notNull(),
  linkedPositionId: uuid('linked_position_id').references(() => positions.id, { onDelete: 'set null' }),
  sentAt: timestamp('sent_at').defaultNow().notNull(),
});

// Notifications
export const notifications = pgTable('notifications', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  type: notificationTypeEnum('type').notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  body: text('body'),
  actionUrl: text('action_url'),
  isRead: boolean('is_read').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Saved Positions
export const savedPositions = pgTable('saved_positions', {
  id: uuid('id').defaultRandom().primaryKey(),
  trainerId: uuid('trainer_id').notNull().references(() => trainerProfiles.id, { onDelete: 'cascade' }),
  positionId: uuid('position_id').notNull().references(() => positions.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  trainerProfile: one(trainerProfiles),
  recruiterProfile: one(recruiterProfiles),
  sentMessages: many(messages, { relationName: 'sender' }),
  receivedMessages: many(messages, { relationName: 'receiver' }),
  notifications: many(notifications),
}));

export const trainerProfilesRelations = relations(trainerProfiles, ({ one, many }) => ({
  user: one(users, {
    fields: [trainerProfiles.userId],
    references: [users.id],
  }),
  skills: many(trainerSkills),
  workHistory: many(workHistory),
  certifications: many(certifications),
  applications: many(applications),
  savedPositions: many(savedPositions),
}));

export const recruiterProfilesRelations = relations(recruiterProfiles, ({ one, many }) => ({
  user: one(users, {
    fields: [recruiterProfiles.userId],
    references: [users.id],
  }),
  positions: many(positions),
}));

export const positionsRelations = relations(positions, ({ one, many }) => ({
  recruiter: one(recruiterProfiles, {
    fields: [positions.recruiterId],
    references: [recruiterProfiles.id],
  }),
  applications: many(applications),
  savedBy: many(savedPositions),
}));

export const applicationsRelations = relations(applications, ({ one }) => ({
  position: one(positions, {
    fields: [applications.positionId],
    references: [positions.id],
  }),
  trainer: one(trainerProfiles, {
    fields: [applications.trainerId],
    references: [trainerProfiles.id],
  }),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  sender: one(users, {
    fields: [messages.senderId],
    references: [users.id],
    relationName: 'sender'
  }),
  receiver: one(users, {
    fields: [messages.receiverId],
    references: [users.id],
    relationName: 'receiver'
  }),
  linkedPosition: one(positions, {
    fields: [messages.linkedPositionId],
    references: [positions.id],
  })
}));
