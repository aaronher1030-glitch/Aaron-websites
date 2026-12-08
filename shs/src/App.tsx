import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./auth";
import { SiteLayout } from "./components/SiteLayout";
import About from "./pages/About";
import Bank from "./pages/Bank";
import Drill from "./pages/Drill";
import GroupPage from "./pages/GroupPage";
import Groups from "./pages/Groups";
import Home from "./pages/Home";
import LessonPage from "./pages/LessonPage";
import Lessons from "./pages/Lessons";
import NotFound from "./pages/NotFound";
import Practice from "./pages/Practice";
import Progress from "./pages/Progress";
import QuestionPage from "./pages/QuestionPage";
import Results from "./pages/Results";
import SubjectPage from "./pages/SubjectPage";
import Subjects from "./pages/Subjects";
import { StoreProvider } from "./store";

export default function App() {
  return (
    <StoreProvider>
      <AuthProvider>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<Home />} />
            <Route path="subjects" element={<Subjects />} />
            <Route path="subjects/:subjectId" element={<SubjectPage />} />
            <Route path="lessons" element={<Lessons />} />
            <Route path="lessons/:lessonId" element={<LessonPage />} />
            <Route path="bank" element={<Bank />} />
            <Route path="q/:questionId" element={<QuestionPage />} />
            <Route path="practice" element={<Practice />} />
            <Route path="drill/:drillId" element={<Drill />} />
            <Route path="drill/:drillId/results" element={<Results />} />
            <Route path="progress" element={<Progress />} />
            <Route path="groups" element={<Groups />} />
            <Route path="groups/:groupId" element={<GroupPage />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </StoreProvider>
  );
}
