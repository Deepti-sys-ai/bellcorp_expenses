import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './Login';
import Dashboard from './Dashboard';

const Home = () => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return user ? <Dashboard /> : <Login />;
};

function App() {
  return (
    <AuthProvider>
      <Home />
    </AuthProvider>
  );
}
export default App;