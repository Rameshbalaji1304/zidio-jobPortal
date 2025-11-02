import { BrowserRouter, Routes, Route ,Link } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import StudentList from "./pages/student/StudentList";
import AddStudent from "./pages/student/AddStudent";
import RecruiterList from "./pages/recruiter/RecruiterList";
import AddRecruiter from "./pages/recruiter/AddRecruiter";
import JobList from "./pages/job/JobList";
import PostJob from "./pages/job/PostJob";

import NotificationList from "./pages/notification/NotificationList";
import SendNotification from "./pages/notification/SendNotification";
import ChatPage from "./pages/messaging/ChatPage";
import ApplyPage from "./pages/application/ApplyPage";
import StudentApplications from "./pages/application/StudentApplications";
import RecruiterApplications from "./pages/application/RecruiterApplications";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import { ToastContainer } from "react-toastify";
import PrivateRoute from "./routes/PrivateRoute"




function App() {
  return (
    <>


       <AuthProvider>

         <BrowserRouter>
        <ToastContainer Position="top-right" />

    <nav className="p-4 bg-gray-900 text-white flex justify-between items-center">
        <h1 className="font-bold text-xl">Zidio</h1>
        <Link to="/notifications" className="hover:text-blue-400 transition" >
          Notifications
        </Link>
          <Link to="/jobs" className="hover:text-blue-300">Jobs</Link>
          <Link to="/jobs/new" className="hover:text-blue-300">Post Job</Link>
          <Link  to="/messages" className="hover:text-blue-300" >Messages</Link>
          <Link to="/apply">Apply</Link>
<Link to="/applications/student">My Applications</Link>
<Link to="/applications/recruiter">Applicants</Link>
      </nav>

      <Routes>

            <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <PrivateRoute>
                <AdminDashboard />
              </PrivateRoute>
            }
          />
          
        <Route path="/notifications" element={<NotificationList />} />
        <Route path="/messages" element={<ChatPage />} />
      
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/students/add" element={<AddStudent />} />

<Route path="/recruiters" element={<RecruiterList />} />
<Route path="/recruiters/add" element={<AddRecruiter />} />
<Route path="/jobs" element={<JobList />} />


<Route path="/notifications" element={<NotificationList />} />
<Route path="/notifications/send" element={<SendNotification />} />  

 <Route path="/jobs" element={<JobList />} />
        <Route path="/jobs/new" element={<PostJob />} />

        <Route path="/apply" element={<ApplyPage />} />
<Route path="/applications/student" element={<StudentApplications />} />
<Route path="/applications/recruiter" element={<RecruiterApplications />} />


      </Routes>
    </BrowserRouter>
       </AuthProvider>
    
    </>

  );
}

export default App;