import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { PlusCircle, Users, BookOpen } from 'lucide-react';

const Dashboard = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="mt-2 text-gray-600">Welcome to the administration panel. Manage auth_users and teachers.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center hover:shadow-md transition">
                    <div className="p-3 bg-brand-100 text-brand-600 rounded-full mb-4">
                        <Users className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Auth Users</h3>
                    <p className="text-gray-500 text-sm mb-6 flex-grow">View and manage all registered authentication users.</p>
                    <Link to="/users" className="w-full py-2 px-4 border border-brand-200 text-brand-600 font-medium rounded-lg hover:bg-brand-50 transition">
                        View Users
                    </Link>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center hover:shadow-md transition">
                    <div className="p-3 bg-indigo-100 text-indigo-600 rounded-full mb-4">
                        <BookOpen className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Teachers</h3>
                    <p className="text-gray-500 text-sm mb-6 flex-grow">View the list of all teachers associated with universities.</p>
                    <Link to="/teachers" className="w-full py-2 px-4 border border-indigo-200 text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition">
                        View Teachers
                    </Link>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center hover:shadow-md transition">
                    <div className="p-3 bg-green-100 text-green-600 rounded-full mb-4">
                        <PlusCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Add Teacher</h3>
                    <p className="text-gray-500 text-sm mb-6 flex-grow">Create a new auth user and a teacher record simultaneously.</p>
                    <Link to="/create-teacher" className="w-full py-2 px-4 border border-green-200 text-green-600 font-medium rounded-lg hover:bg-green-50 transition">
                        Insert Record
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
