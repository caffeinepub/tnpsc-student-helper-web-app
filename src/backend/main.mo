import List "mo:core/List";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Float "mo:core/Float";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import Migration "migration";

(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
    email : ?Text;
  };

  // Types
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

  module Quiz {
    public type Item = {
      id : Nat;
      topic : Topic;
      score : Nat;
    };

    public func compare(a : Item, b : Item) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  // School-book content types
  public type LessonTopic = {
    title : Text;
    content : Text;
  };
  public type Lesson = {
    name : Text;
    topics : [LessonTopic];
  };
  public type Subject = {
    name : Text;
    lessons : [Lesson];
  };
  public type BookContent = {
    classLevel : Text;
    subjects : [Subject];
  };

  // State variables
  var nextId = 0;
  var quizHistoryId = Map.empty<Principal, Nat>();
  var studyPlanId = Map.empty<Principal, Nat>();

  let userProfiles = Map.empty<Principal, UserProfile>();
  let quizzes = Map.empty<Topic, Quiz.Item>();
  let bookmarkedResources = Map.empty<Text, Set.Set<Principal>>();
  let savedResources = Map.empty<Principal, Set.Set<Text>>();
  let scores = Map.empty<Principal, Set.Set<Nat>>();
  let quizHistories = Map.empty<Principal, Map.Map<Nat, ScoreEntry>>();
  let resourceBookmarks = Map.empty<Principal, Set.Set<Text>>();
  let resourceCache = Map.empty<Principal, Set.Set<Text>>();
  let topicStatuses = Map.empty<Principal, Map.Map<Topic, TopicStatus>>();
  let studyPlans = Map.empty<Principal, Map.Map<Nat, StudyPlanEntry>>();
  let schoolBooksContent = Map.empty<Text, BookContent>();

  func getNextId() : Nat {
    let current = nextId;
    nextId += 1;
    current;
  };

  // User Profile APIs
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Syllabus/Topics APIs
  public query func getTopics() : async [Text] {
    // Public access - no authorization needed
    ["History", "Geography", "Economics", "Science", "Polity", "Current Affairs"];
  };

  public query ({ caller }) func getTopicStatus(topic : Topic) : async { status : TopicStatus } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view topic status");
    };
    {
      status = switch (topicStatuses.get(caller)) {
        case (null) { #notStarted };
        case (?userStatusMap) {
          switch (userStatusMap.get(topic)) {
            case (?status) { status };
            case (null) { #notStarted };
          };
        };
      };
    };
  };

  public shared ({ caller }) func updateTopicStatus(topic : Topic, status : TopicStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update topic status");
    };
    let userStatusMap = switch (topicStatuses.get(caller)) {
      case (null) { Map.empty<Topic, TopicStatus>() };
      case (?map) { map };
    };
    userStatusMap.add(topic, status);
    topicStatuses.add(caller, userStatusMap);
  };

  // Resources APIs
  public query func getResources() : async [Text] {
    // Public access - no authorization needed
    ["TNPSC Official Materials", "Tamil Nadu History Guide", "Geography Atlas", "Economics Handbook"];
  };

  public query ({ caller }) func getBookmarkedResources() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view bookmarked resources");
    };
    switch (resourceBookmarks.get(caller)) {
      case (null) { [] };
      case (?set) { set.toArray() };
    };
  };

  public shared ({ caller }) func addBookmark(resource : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can bookmark resources");
    };
    let bookmarks = switch (resourceBookmarks.get(caller)) {
      case (null) { Set.empty<Text>() };
      case (?existing) { existing };
    };
    if (bookmarks.contains(resource)) {
      Runtime.trap("Resource already bookmarked");
    };
    bookmarks.add(resource);
    resourceBookmarks.add(caller, bookmarks);
  };

  public shared ({ caller }) func removeBookmark(resource : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can remove bookmarks");
    };
    switch (resourceBookmarks.get(caller)) {
      case (null) { Runtime.trap("No bookmarks found") };
      case (?bookmarks) {
        bookmarks.remove(resource);
        resourceBookmarks.add(caller, bookmarks);
      };
    };
  };

  public shared ({ caller }) func saveResource(resource : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save resources");
    };
    let resourceSet = switch (resourceCache.get(caller)) {
      case (null) { Set.empty<Text>() };
      case (?existing) { existing };
    };
    resourceSet.add(resource);
    resourceCache.add(caller, resourceSet);
  };

  // Quizzes APIs
  public query func getQuizzes() : async [Quiz.Item] {
    // Public access - no authorization needed
    quizzes.values().toArray().sort();
  };

  public shared ({ caller }) func createQuiz(topic : Topic, score : Nat) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create quizzes");
    };
    let newId = getNextId();
    let quiz : Quiz.Item = { id = newId; topic; score };
    quizzes.add(topic, quiz);
    newId;
  };

  // Saved Resources APIs
  public query ({ caller }) func getSavedResources() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view saved resources");
    };
    switch (savedResources.get(caller)) {
      case (null) { [] };
      case (?resources) { resources.toArray() };
    };
  };

  public shared ({ caller }) func storeSavedResource(resource : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save resources");
    };
    let resources = switch (savedResources.get(caller)) {
      case (null) { Set.empty<Text>() };
      case (?existing) { existing };
    };
    resources.add(resource);
    savedResources.add(caller, resources);
  };

  // Score APIs
  public shared ({ caller }) func addScore(score : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add scores");
    };
    let userScores = switch (scores.get(caller)) {
      case (null) { Set.empty<Nat>() };
      case (?existing) { existing };
    };
    userScores.add(score);
    scores.add(caller, userScores);
  };

  public query ({ caller }) func getScoreHistory() : async [Nat] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view score history");
    };
    switch (scores.get(caller)) {
      case (null) { [] };
      case (?userScores) { userScores.toArray() };
    };
  };

  public query ({ caller }) func getQuizHistory() : async [ScoreEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view quiz history");
    };
    switch (quizHistories.get(caller)) {
      case (null) { [] };
      case (?userHistory) {
        userHistory.values().toArray();
      };
    };
  };

  public shared ({ caller }) func addQuizAttempt(questions : [Question], correctAnswers : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add quiz attempts");
    };
    let id = switch (quizHistoryId.get(caller)) {
      case (null) { 0 };
      case (?id) { id };
    };
    let attempt = {
      id;
      questions;
      correctAnswers;
      totalQuestions = questions.size();
    };
    let userHistory = switch (quizHistories.get(caller)) {
      case (null) { Map.empty<Nat, ScoreEntry>() };
      case (?existing) { existing };
    };
    userHistory.add(id, attempt);
    quizHistories.add(caller, userHistory);
    quizHistoryId.add(caller, id + 1);
  };

  // Study Plan APIs
  public query ({ caller }) func getUserStudyPlan() : async [StudyPlanEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view study plans");
    };
    switch (studyPlans.get(caller)) {
      case (null) { [] };
      case (?userEntries) {
        userEntries.values().toArray();
      };
    };
  };

  public shared ({ caller }) func addPlanEntry(date : Time.Time, topic : Text, notes : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add study plan entries");
    };
    let newId = switch (studyPlanId.get(caller)) {
      case (null) { 0 };
      case (?id) { id };
    };
    let entry : StudyPlanEntry = {
      id = newId;
      date;
      topic;
      notes;
      status = #notStarted;
    };
    let userPlans = switch (studyPlans.get(caller)) {
      case (null) { Map.empty<Nat, StudyPlanEntry>() };
      case (?existing) { existing };
    };
    userPlans.add(newId, entry);
    studyPlans.add(caller, userPlans);
    studyPlanId.add(caller, newId + 1);
    newId;
  };

  public shared ({ caller }) func updatePlanEntry(id : Nat, updatedEntry : StudyPlanEntry) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update study plan entries");
    };
    switch (studyPlans.get(caller)) {
      case (null) { Runtime.trap("No study plans found for caller") };
      case (?userPlans) {
        if (userPlans.get(id) == null) {
          Runtime.trap("Study plan entry not found");
        };
        userPlans.add(id, updatedEntry);
        studyPlans.add(caller, userPlans);
      };
    };
  };

  public shared ({ caller }) func deletePlanEntry(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete study plan entries");
    };
    switch (studyPlans.get(caller)) {
      case (null) { Runtime.trap("No study plans found for caller") };
      case (?userPlans) {
        userPlans.remove(id);
        studyPlans.add(caller, userPlans);
      };
    };
  };

  // Progress Metrics APIs
  public query ({ caller }) func getProgressMetrics() : async {
    completedTopicsCount : Nat;
    totalTopics : Nat;
    planCompletionRate : Float;
    recentQuizScores : [Nat];
  } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view progress metrics");
    };

    let completedCount = switch (topicStatuses.get(caller)) {
      case (null) { 0 };
      case (?statusMap) {
        var count = 0;
        statusMap.values().forEach(func(status) {
          if (status == #completed) {
            count += 1;
          };
        });
        count;
      };
    };

    let totalTopics = 6; // Based on getTopics()

    let planCompletion = switch (studyPlans.get(caller)) {
      case (null) { 0.0 };
      case (?plans) {
        var completed = 0;
        var total = 0;
        plans.values().forEach(func(entry) {
          total += 1;
          if (entry.status == #completed) {
            completed += 1;
          };
        });
        if (total == 0) { 0.0 } else {
          completed.toFloat() / total.toFloat();
        };
      };
    };

    let recentScores = switch (scores.get(caller)) {
      case (null) { [] };
      case (?userScores) {
        let arr = userScores.toArray();
        let len = arr.size();
        if (len <= 5) { arr } else {
          Array.tabulate(5, func(i) { arr[len - 5 + i] });
        };
      };
    };

    {
      completedTopicsCount = completedCount;
      totalTopics = totalTopics;
      planCompletionRate = planCompletion;
      recentQuizScores = recentScores;
    };
  };

  type TopicProgress = {
    lastViewedTopic : Text;
    completedTopics : [Text];
  };

  // New school-books-specific (backend-only) functions

  // Store/replace persistent school-book content (admin-only)
  public shared ({ caller }) func uploadBookContent(bookId : Text, content : BookContent) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can upload/update book content");
    };
    schoolBooksContent.add(bookId, content);
  };

  public query func getLessonTopics(bookId : Text, lessonId : Text) : async [LessonTopic] {
    switch (schoolBooksContent.get(bookId)) {
      case (null) { Runtime.trap("Book not found") };
      case (?content) {
        for (subject in content.subjects.values()) {
          for (lesson in subject.lessons.values()) {
            if (lesson.name == lessonId) {
              return lesson.topics;
            };
          };
        };
        Runtime.trap("Lesson not found");
      };
    };
  };

  public query ({ caller }) func getTopicContent(
    bookId : Text,
    lessonId : Text,
    topicId : Text
  ) : async LessonTopic {
    switch (schoolBooksContent.get(bookId)) {
      case (null) { Runtime.trap("Book not found") };
      case (?content) {
        for (subject in content.subjects.values()) {
          for (lesson in subject.lessons.values()) {
            if (lesson.name == lessonId) {
              for (topic in lesson.topics.values()) {
                if (topic.title == topicId) {
                  return topic;
                };
              };
              Runtime.trap("Topic not found");
            };
          };
        };
        Runtime.trap("Lesson not found");
      };
    };
  };

  public shared ({ caller }) func markTopicCompleted(
    _bookId : Text,
    _lessonId : Text,
    topicId : Text,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update topic status");
    };
    let userStatusMap = switch (topicStatuses.get(caller)) {
      case (null) { Map.empty<Topic, TopicStatus>() };
      case (?map) { map };
    };
    userStatusMap.add(topicId, #completed);
    topicStatuses.add(caller, userStatusMap);
  };

  public shared ({ caller }) func uploadExtractedTopics(
    bookId : Text,
    lessonId : Text,
    topics : [LessonTopic],
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can upload extracted topics");
    };
    switch (schoolBooksContent.get(bookId)) {
      case (null) { Runtime.trap("Book not found") };
      case (?content) {
        for (subject in content.subjects.values()) {
          var found = false;
          let updatedLessons = subject.lessons.map(
            func(lesson) {
              if (lesson.name == lessonId) {
                found := true;
                { lesson with topics };
              } else {
                lesson;
              };
            }
          );
          if (found) {
            let updatedSubjects = content.subjects.map(
              func(s) {
                if (s.name == subject.name) {
                  { subject with lessons = updatedLessons };
                } else {
                  s;
                };
              }
            );
            schoolBooksContent.add(bookId, { content with subjects = updatedSubjects });
            return;
          };
        };
      };
    };
    Runtime.trap("Lesson not found");
  };

  // Ask AI (stub)
  public shared ({ caller }) func askAI(_contextText : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can use 'Ask AI'");
    };
    "This is a placeholder AI response. (AI features coming soon!)";
  };
};
