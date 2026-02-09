import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BookContent {
    subjects: Array<Subject>;
    classLevel: string;
}
export type Time = bigint;
export interface ScoreEntry {
    id: bigint;
    totalQuestions: bigint;
    correctAnswers: bigint;
    questions: Array<Question>;
}
export interface Lesson {
    name: string;
    topics: Array<LessonTopic>;
}
export interface Item {
    id: bigint;
    topic: Topic;
    score: bigint;
}
export type Topic = string;
export interface StudyPlanEntry {
    id: bigint;
    status: TopicStatus;
    topic: Topic;
    date: Time;
    notes: string;
}
export interface Question {
    question: string;
    correctAnswerIndex: bigint;
    options: Array<string>;
}
export interface LessonTopic {
    title: string;
    content: string;
}
export interface Subject {
    name: string;
    lessons: Array<Lesson>;
}
export interface UserProfile {
    name: string;
    email?: string;
}
export enum TopicStatus {
    notStarted = "notStarted",
    completed = "completed",
    inProgress = "inProgress"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addBookmark(resource: string): Promise<void>;
    addPlanEntry(date: Time, topic: string, notes: string): Promise<bigint>;
    addQuizAttempt(questions: Array<Question>, correctAnswers: bigint): Promise<void>;
    addScore(score: bigint): Promise<void>;
    askAI(_contextText: string): Promise<string>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createQuiz(topic: Topic, score: bigint): Promise<bigint>;
    deletePlanEntry(id: bigint): Promise<void>;
    getBookmarkedResources(): Promise<Array<string>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getLessonTopics(bookId: string, lessonId: string): Promise<Array<LessonTopic>>;
    getProgressMetrics(): Promise<{
        totalTopics: bigint;
        completedTopicsCount: bigint;
        planCompletionRate: number;
        recentQuizScores: Array<bigint>;
    }>;
    getQuizHistory(): Promise<Array<ScoreEntry>>;
    getQuizzes(): Promise<Array<Item>>;
    getResources(): Promise<Array<string>>;
    getSavedResources(): Promise<Array<string>>;
    getScoreHistory(): Promise<Array<bigint>>;
    getTopicContent(bookId: string, lessonId: string, topicId: string): Promise<LessonTopic>;
    getTopicStatus(topic: Topic): Promise<{
        status: TopicStatus;
    }>;
    getTopics(): Promise<Array<string>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getUserStudyPlan(): Promise<Array<StudyPlanEntry>>;
    isCallerAdmin(): Promise<boolean>;
    markTopicCompleted(_bookId: string, _lessonId: string, topicId: string): Promise<void>;
    removeBookmark(resource: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveResource(resource: string): Promise<void>;
    storeSavedResource(resource: string): Promise<void>;
    updatePlanEntry(id: bigint, updatedEntry: StudyPlanEntry): Promise<void>;
    updateTopicStatus(topic: Topic, status: TopicStatus): Promise<void>;
    uploadBookContent(bookId: string, content: BookContent): Promise<void>;
    uploadExtractedTopics(bookId: string, lessonId: string, topics: Array<LessonTopic>): Promise<void>;
}
