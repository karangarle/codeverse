import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate, useParams } from "react-router-dom";
import ProtectedRoute from "./protected-route";
import { useDashboardContext } from "@/pages/dashboard/dashboard-context";

const LandingPage = lazy(() => import("@/pages/landing/landing"));
const LoginPage = lazy(() => import("@/pages/login/login"));
const RegisterPage = lazy(() => import("@/pages/register/register"));
const DashboardLayout = lazy(() => import("@/pages/dashboard/dashboard"));

const OverviewModule = lazy(() => import("@/pages/dashboard/modules/overview"));
const CoursesModule = lazy(() => import("@/pages/dashboard/modules/courses"));
const RevisionsModule = lazy(() => import("@/pages/dashboard/modules/revisions"));
const InterviewsModule = lazy(() => import("@/pages/dashboard/modules/interviews"));
const QuizModule = lazy(() => import("@/pages/dashboard/modules/quiz"));
const PlaygroundModule = lazy(() => import("@/pages/dashboard/modules/playground"));
const GitModule = lazy(() => import("@/pages/dashboard/modules/git"));
const MernSetupModule = lazy(() => import("@/pages/dashboard/modules/mern-setup"));
const DeploymentModule = lazy(() => import("@/pages/dashboard/modules/deployment"));
const PdfsModule = lazy(() => import("@/pages/dashboard/modules/pdfs"));
const YoutubeModule = lazy(() => import("@/pages/dashboard/modules/youtube"));
const ResumeModule = lazy(() => import("@/pages/dashboard/modules/resume"));
const AdminModule = lazy(() => import("@/pages/dashboard/modules/admin"));
const NotFoundPage = lazy(() => import("@/pages/not-found/not-found"));

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#09090b]">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500/30 border-t-indigo-500" />
  </div>
);

const CoursesRoute = () => {
  const { searchTarget } = useDashboardContext();
  return <CoursesModule searchTarget={searchTarget} />;
};

const RevisionsRoute = () => {
  const { searchTarget } = useDashboardContext();
  return <RevisionsModule initialSearch={searchTarget?.kind === "revision" ? searchTarget.title : undefined} />;
};

const InterviewsRoute = () => {
  const { topicId } = useParams();
  const { searchTarget } = useDashboardContext();
  return (
    <InterviewsModule
      initialTopicId={topicId}
      initialSearch={searchTarget?.kind === "interview" ? searchTarget.title : undefined}
    />
  );
};

const GitRoute = () => {
  const { searchTarget } = useDashboardContext();
  return <GitModule initialSearch={searchTarget?.kind === "git-command" ? searchTarget.title : undefined} />;
};

const PdfsRoute = () => {
  const { searchTarget } = useDashboardContext();
  return <PdfsModule initialSearch={searchTarget?.kind === "pdf" ? searchTarget.title : undefined} />;
};

const YoutubeRoute = () => {
  const { searchTarget } = useDashboardContext();
  return (
    <YoutubeModule
      activeVideoId={searchTarget?.kind === "video" ? searchTarget.id : undefined}
      initialSearch={searchTarget?.kind === "video" ? searchTarget.title : undefined}
    />
  );
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<PageLoader />}>
        <LandingPage />
      </Suspense>
    ),
  },
  {
    path: "/login",
    element: (
      <Suspense fallback={<PageLoader />}>
        <LoginPage />
      </Suspense>
    ),
  },
  {
    path: "/register",
    element: (
      <Suspense fallback={<PageLoader />}>
        <RegisterPage />
      </Suspense>
    ),
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: (
          <Suspense fallback={<PageLoader />}>
            <DashboardLayout />
          </Suspense>
        ),
        children: [
          { index: true, element: <OverviewModule /> },
          { path: "courses", element: <CoursesRoute /> },
          { path: "revisions", element: <RevisionsRoute /> },
          { path: "interviews", element: <InterviewsRoute /> },
          { path: "interviews/:topicId", element: <InterviewsRoute /> },
          { path: "quiz", element: <QuizModule /> },
          { path: "playground", element: <PlaygroundModule /> },
          { path: "git", element: <GitRoute /> },
          { path: "mern-setup", element: <MernSetupModule /> },
          { path: "deployment", element: <DeploymentModule /> },
          { path: "pdfs", element: <PdfsRoute /> },
          { path: "youtube", element: <YoutubeRoute /> },
          { path: "resume", element: <ResumeModule /> },
          { path: "admin", element: <AdminModule /> },
        ],
      },
    ],
  },
  { path: "/interviews", element: <Navigate to="/dashboard/interviews" replace /> },
  {
    path: "*",
    element: (
      <Suspense fallback={<PageLoader />}>
        <NotFoundPage />
      </Suspense>
    ),
  },
]);
