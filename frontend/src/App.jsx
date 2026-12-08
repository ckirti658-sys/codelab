import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Practice from "./pages/Practice.jsx";
import Editor from "./pages/Editor.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import MyCourses from "./pages/MyCourses.jsx";
import Submissions from "./pages/Submissions.jsx";
import InstructorDashboard from "./pages/instructor/InstructorDashboard.jsx";
import InstructorCourses from "./pages/instructor/InstructorCourses.jsx";
import CourseEditor from "./pages/instructor/CourseEditor.jsx";
import InstructorQuestions from "./pages/instructor/InstructorQuestions.jsx";
import QuestionEditor from "./pages/instructor/QuestionEditor.jsx";
import Performance from "./pages/instructor/Performance.jsx";
import Contact from "./pages/Contact.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import AdminCourses from "./pages/admin/AdminCourses.jsx";
import AdminQuestions from "./pages/admin/AdminQuestions.jsx";
import AdminSubmissions from "./pages/admin/AdminSubmissions.jsx";
import AdminReports from "./pages/admin/AdminReports.jsx";
import AdminAnnouncements from "./pages/admin/AdminAnnouncements.jsx";
import AdminFeedback from "./pages/admin/AdminFeedback.jsx";
import AdminSettings from "./pages/admin/AdminSettings.jsx";
import Contests from "./pages/Contests.jsx";
import ContestDetail from "./pages/ContestDetail.jsx";
import Leaderboard from "./pages/Leaderboard.jsx";
import Assignments from "./pages/Assignments.jsx";
import ManageContests from "./pages/ManageContests.jsx";
import InstructorAssignments from "./pages/instructor/InstructorAssignments.jsx";
import AdminAssignments from "./pages/admin/AdminAssignments.jsx";
import Profile from "./pages/Profile.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import VerifyEmail from "./pages/VerifyEmail.jsx";
import About from "./pages/About.jsx";
import Admin from "./pages/Admin.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  const { pathname } = useLocation();
  const bare = pathname.startsWith("/editor");
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/my-courses" element={<ProtectedRoute roles={["student"]}><MyCourses /></ProtectedRoute>} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/editor/:id" element={<ProtectedRoute><Editor /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/submissions" element={<ProtectedRoute><Submissions /></ProtectedRoute>} />
          <Route path="/instructor" element={<ProtectedRoute roles={["instructor"]}><InstructorDashboard /></ProtectedRoute>} />
          <Route path="/instructor/courses" element={<ProtectedRoute roles={["instructor"]}><InstructorCourses /></ProtectedRoute>} />
          <Route path="/instructor/courses/:id" element={<ProtectedRoute roles={["instructor"]}><CourseEditor /></ProtectedRoute>} />
          <Route path="/instructor/questions" element={<ProtectedRoute roles={["instructor"]}><InstructorQuestions /></ProtectedRoute>} />
          <Route path="/instructor/questions/:id" element={<ProtectedRoute roles={["instructor"]}><QuestionEditor /></ProtectedRoute>} />
          <Route path="/instructor/performance" element={<ProtectedRoute roles={["instructor"]}><Performance /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute roles={["admin"]}><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin/courses" element={<ProtectedRoute roles={["admin"]}><AdminCourses /></ProtectedRoute>} />
          <Route path="/admin/questions" element={<ProtectedRoute roles={["admin"]}><AdminQuestions /></ProtectedRoute>} />
          <Route path="/admin/submissions" element={<ProtectedRoute roles={["admin"]}><AdminSubmissions /></ProtectedRoute>} />
          <Route path="/admin/reports" element={<ProtectedRoute roles={["admin"]}><AdminReports /></ProtectedRoute>} />
          <Route path="/admin/announcements" element={<ProtectedRoute roles={["admin"]}><AdminAnnouncements /></ProtectedRoute>} />
          <Route path="/admin/feedback" element={<ProtectedRoute roles={["admin"]}><AdminFeedback /></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute roles={["admin"]}><AdminSettings /></ProtectedRoute>} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contests" element={<Contests />} />
          <Route path="/contests/:id" element={<ContestDetail />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/assignments" element={<ProtectedRoute roles={["student"]}><Assignments /></ProtectedRoute>} />
          <Route path="/manage/contests" element={<ProtectedRoute roles={["instructor", "admin"]}><ManageContests /></ProtectedRoute>} />
          <Route path="/instructor/assignments" element={<ProtectedRoute roles={["instructor"]}><InstructorAssignments /></ProtectedRoute>} />
          <Route path="/admin/assignments" element={<ProtectedRoute roles={["admin"]}><AdminAssignments /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><Admin /></ProtectedRoute>} />
        </Routes>
      </main>
      {!bare && <Footer />}
    </div>
  );
}
