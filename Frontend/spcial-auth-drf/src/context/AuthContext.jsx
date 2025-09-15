// src/context/AuthContext.jsx
import { createContext, useState, useContext, useEffect } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if a token exists and fetch user data on initial load
        const token = localStorage.getItem('access_token');
        if (token) {
            axiosClient.get('/api/auth/user/')
                .then(response => {
                    setUser(response.data);
                })
                .catch(() => {
                    // Token is invalid
                    localStorage.removeItem('access_token');
                })
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (email, password) => {
        const response = await axiosClient.post('/api/auth/login/', { email, password });
        localStorage.setItem('access_token', response.data.access_token);
        // Assuming your user endpoint returns user details
        const userResponse = await axiosClient.get('/api/auth/user/');
        setUser(userResponse.data);
    };

    const register = async (email, password) => {
        await axiosClient.post('/api/auth/registration/', { email, password });
        // After registration, log them in automatically
        await login(email, password);
    };

    const logout = () => {
        // We don't need to call a logout endpoint if using JWT, just clear local state
        localStorage.removeItem('access_token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);