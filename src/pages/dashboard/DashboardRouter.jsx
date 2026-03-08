import { useAuth } from '../../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import StudentDashboard from './StudentDashboard';
import TeacherDashboard from './TeacherDashboard';
import SchoolDashboard from './SchoolDashboard';
import AdminPanel from './AdminPanel';

export default function DashboardRouter() {
  const { currentUser, userRole } = useAuth();

  if (!currentUser) return <Navigate to="/login" replace />;

  const dashboards = {
    student: StudentDashboard,
    teacher: TeacherDashboard,
    school: SchoolDashboard,
    admin: AdminPanel,
  };

  const DashboardComponent = dashboards[userRole] || StudentDashboard;

  return <DashboardComponent />;
}
