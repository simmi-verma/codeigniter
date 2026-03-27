import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UsersTable from './pages/UsersTable';
import TeachersTable from './pages/TeachersTable';
import CreateTeacher from './pages/CreateTeacher';
import { LogOut, LayoutDashboard, Users, BookOpen } from 'lucide-react';

const PrivateRoute = ({ children }) => {
    const { token, loading } = useContext(AuthContext);
    if (loading) return <div>Loading...</div>;
    return token ? children : <Navigate to="/login" />;
};

const Navigation = () => {
    const { token, logout } = useContext(AuthContext);
    if (!token) return null;

    return (
        <nav className="bg-white shadow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex space-x-8">
                        <Link to="/" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">
                            <LayoutDashboard className="w-4 h-4 mr-2"/>
                            Dashboard
                        </Link>
                        <Link to="/users" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">
                            <Users className="w-4 h-4 mr-2"/>
                            Users
                        </Link>
                        <Link to="/teachers" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">
                            <BookOpen className="w-4 h-4 mr-2"/>
                            Teachers
                        </Link>
                    </div>
                    <div className="flex items-center">
                        <button onClick={logout} className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-slate-800 hover:bg-slate-700">
                            <LogOut className="w-4 h-4 mr-2"/>
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <div className="min-h-screen bg-gray-50">
                    <Navigation />
                    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            
                            <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                            <Route path="/users" element={<PrivateRoute><UsersTable /></PrivateRoute>} />
                            <Route path="/teachers" element={<PrivateRoute><TeachersTable /></PrivateRoute>} />
                            <Route path="/create-teacher" element={<PrivateRoute><CreateTeacher /></PrivateRoute>} />
                        </Routes>
                    </div>
                </div>
            </Router>
        </AuthProvider>
    );
};

export default App;
