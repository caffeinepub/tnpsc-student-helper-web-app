import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Time "mo:core/Time";

module {
  // Types copied from previous version
  type Topic = Text;
  type TopicStatus = {
    #inProgress;
    #completed;
    #notStarted;
  };
  type Question = {
    question : Text;
    options : [Text];
    correctAnswerIndex : Nat;
  };
  type StudyPlanEntry = {
    id : Nat;
    date : Time.Time;
    topic : Topic;
    notes : Text;
    status : TopicStatus;
  };
  type ScoreEntry = {
    id : Nat;
    questions : [Question];
    correctAnswers : Nat;
    totalQuestions : Nat;
  };
  type QuizItem = {
    id : Nat;
    topic : Topic;
    score : Nat;
  };

  // New content types (default empty in migration)
  type LessonTopic = {
    title : Text;
    content : Text;
  };
  type Lesson = {
    name : Text;
    topics : [LessonTopic];
  };
  type Subject = {
    name : Text;
    lessons : [Lesson];
  };
  type BookContent = {
    classLevel : Text;
    subjects : [Subject];
  };

  type OldActor = {
    nextId : Nat;
    quizHistoryId : Map.Map<Principal, Nat>;
    studyPlanId : Map.Map<Principal, Nat>;
    userProfiles : Map.Map<Principal, { name : Text; email : ?Text }>;
    quizzes : Map.Map<Topic, QuizItem>;
    bookmarkedResources : Map.Map<Text, Set.Set<Principal>>;
    savedResources : Map.Map<Principal, Set.Set<Text>>;
    scores : Map.Map<Principal, Set.Set<Nat>>;
    quizHistories : Map.Map<Principal, Map.Map<Nat, ScoreEntry>>;
    resourceBookmarks : Map.Map<Principal, Set.Set<Text>>;
    resourceCache : Map.Map<Principal, Set.Set<Text>>;
    topicStatuses : Map.Map<Principal, Map.Map<Topic, TopicStatus>>;
    studyPlans : Map.Map<Principal, Map.Map<Nat, StudyPlanEntry>>;
  };

  type NewActor = {
    nextId : Nat;
    quizHistoryId : Map.Map<Principal, Nat>;
    studyPlanId : Map.Map<Principal, Nat>;
    userProfiles : Map.Map<Principal, { name : Text; email : ?Text }>;
    quizzes : Map.Map<Topic, QuizItem>;
    bookmarkedResources : Map.Map<Text, Set.Set<Principal>>;
    savedResources : Map.Map<Principal, Set.Set<Text>>;
    scores : Map.Map<Principal, Set.Set<Nat>>;
    quizHistories : Map.Map<Principal, Map.Map<Nat, ScoreEntry>>;
    resourceBookmarks : Map.Map<Principal, Set.Set<Text>>;
    resourceCache : Map.Map<Principal, Set.Set<Text>>;
    topicStatuses : Map.Map<Principal, Map.Map<Topic, TopicStatus>>;
    studyPlans : Map.Map<Principal, Map.Map<Nat, StudyPlanEntry>>;
    schoolBooksContent : Map.Map<Text, BookContent>;
  };

  public func run(old : OldActor) : NewActor {
    {
      nextId = old.nextId;
      quizHistoryId = old.quizHistoryId;
      studyPlanId = old.studyPlanId;
      userProfiles = old.userProfiles;
      quizzes = old.quizzes;
      bookmarkedResources = old.bookmarkedResources;
      savedResources = old.savedResources;
      scores = old.scores;
      quizHistories = old.quizHistories;
      resourceBookmarks = old.resourceBookmarks;
      resourceCache = old.resourceCache;
      topicStatuses = old.topicStatuses;
      studyPlans = old.studyPlans;
      schoolBooksContent = Map.empty<Text, BookContent>();
    };
  };
};
