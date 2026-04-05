import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import AdminPanel from '../components/AdminPanel';

const AdminLoginPage = () => {
  const { token } = useSelector((state) => state.auth);

  if (token) {
    return <AdminPanel />;
  }

  return <LoginForm />;
};

export default AdminLoginPage;