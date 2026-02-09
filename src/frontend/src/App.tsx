import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import AppHeader from './components/layout/AppHeader';
import DashboardPage from './pages/DashboardPage';
import SyllabusTopicsPage from './pages/SyllabusTopicsPage';
import ResourcesPage from './pages/ResourcesPage';
import SavedResourcesPage from './pages/SavedResourcesPage';
import QuizzesPage from './pages/QuizzesPage';
import StudyPlanPage from './pages/StudyPlanPage';
import ProgressPage from './pages/ProgressPage';
import SchoolBooksPage from './pages/SchoolBooksPage';
import SchoolBookLessonsPage from './pages/SchoolBookLessonsPage';
import SchoolBookTopicReaderPage from './pages/SchoolBookTopicReaderPage';
import SchoolBookRagQuizPage from './pages/SchoolBookRagQuizPage';
import CurrentAffairsPage from './pages/CurrentAffairsPage';
import MockTestPage from './pages/MockTestPage';
import PreviousYearQuestionsPage from './pages/PreviousYearQuestionsPage';
import StudyPlanProgressPage from './pages/StudyPlanProgressPage';
import ProfileSetupDialog from './components/auth/ProfileSetupDialog';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './features/auth/useCurrentUserProfile';

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026. Built with ❤️ using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium"
          >
            caffeine.ai
          </a>
        </div>
      </footer>
      <ProfileSetupDialog />
      <Toaster />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: DashboardPage,
});

const syllabusRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/syllabus',
  component: SyllabusTopicsPage,
});

const resourcesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/resources',
  component: ResourcesPage,
});

const savedResourcesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/saved-resources',
  component: SavedResourcesPage,
});

const quizzesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/quizzes',
  component: QuizzesPage,
});

const studyPlanRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/study-plan',
  component: StudyPlanPage,
});

const progressRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/progress',
  component: ProgressPage,
});

const schoolBooksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/school-books',
  component: SchoolBooksPage,
});

const schoolBookLessonsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/school-books/$bookId',
  component: SchoolBookLessonsPage,
});

const schoolBookTopicReaderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/school-books/$bookId/$lessonId',
  component: SchoolBookTopicReaderPage,
});

const schoolBookRagQuizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/school-books/$bookId/$lessonId/quiz',
  component: SchoolBookRagQuizPage,
});

const currentAffairsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/current-affairs',
  component: CurrentAffairsPage,
});

const mockTestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/mock-test',
  component: MockTestPage,
});

const previousYearQuestionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/previous-year-questions',
  component: PreviousYearQuestionsPage,
});

const studyPlanProgressRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/study-plan-progress',
  component: StudyPlanProgressPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  syllabusRoute,
  resourcesRoute,
  savedResourcesRoute,
  quizzesRoute,
  studyPlanRoute,
  progressRoute,
  schoolBooksRoute,
  schoolBookLessonsRoute,
  schoolBookTopicReaderRoute,
  schoolBookRagQuizRoute,
  currentAffairsRoute,
  mockTestRoute,
  previousYearQuestionsRoute,
  studyPlanProgressRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
