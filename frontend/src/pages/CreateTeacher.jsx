import React, { useState } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';

const CreateTeacher = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        university_name: '',
        gender: 'Male',
        year_joined: new Date().getFullYear()
    });
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);
        try {
            await api.post('/teacher/create', formData);
            setSuccess('Teacher created successfully!');
            setTimeout(() => navigate('/teachers'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create teacher');
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Register a New Teacher</h2>
            
            {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6">{error}</div>}
            {success && <div className="bg-green-50 text-green-600 p-3 rounded-lg mb-6">{success}</div>}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <h3 className="text-lg font-medium border-b pb-2 mb-4">Auth User Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                            <input type="text" name="first_name" required onChange={handleChange} className="block w-full border-gray-300 border rounded-lg shadow-sm py-2 px-3 focus:ring-brand-500 focus:border-brand-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                            <input type="text" name="last_name" required onChange={handleChange} className="block w-full border-gray-300 border rounded-lg shadow-sm py-2 px-3 focus:ring-brand-500 focus:border-brand-500" />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input type="email" name="email" required onChange={handleChange} className="block w-full border-gray-300 border rounded-lg shadow-sm py-2 px-3 focus:ring-brand-500 focus:border-brand-500" />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input type="password" name="password" required onChange={handleChange} className="block w-full border-gray-300 border rounded-lg shadow-sm py-2 px-3 focus:ring-brand-500 focus:border-brand-500" />
                        </div>
                    </div>
                </div>

                <div className="pt-4">
                    <h3 className="text-lg font-medium border-b pb-2 mb-4">Teacher Professional Data</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">University Name</label>
                            <input type="text" name="university_name" required onChange={handleChange} className="block w-full border-gray-300 border rounded-lg shadow-sm py-2 px-3 focus:ring-brand-500 focus:border-brand-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                            <select name="gender" onChange={handleChange} value={formData.gender} className="block w-full border-gray-300 border rounded-lg shadow-sm py-2 px-3 focus:ring-brand-500 focus:border-brand-500">
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Year Joined</label>
                            <input type="number" name="year_joined" required value={formData.year_joined} onChange={handleChange} min="1900" max="2099" className="block w-full border-gray-300 border rounded-lg shadow-sm py-2 px-3 focus:ring-brand-500 focus:border-brand-500" />
                        </div>
                    </div>
                </div>

                <div className="pt-4">
                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition">
                        Create Record
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateTeacher;
