import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const { login, register } = useAuth();

    const handleAuth = async (e) => {
        e.preventDefault();
        try {
            if (isRegistering) {
                await register(email, password);
                alert("Account Created! You are now logged in.");
            } else {
                await login(email, password);
                alert("Logged in successfully!");
            }
        } catch (error) {
            alert(error.message); // This will show Firebase errors (e.g., "Wrong password")
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>{isRegistering ? 'Create Account' : 'Bellcorp Login'}</h2>
            <form onSubmit={handleAuth}>
                <div style={{ marginBottom: '10px' }}>
                    <label>Email:</label><br />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%' }} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Password:</label><br />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%' }} />
                </div>
                <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
                    {isRegistering ? 'Sign Up' : 'Login'}
                </button>
            </form>
            <p style={{ textAlign: 'center', marginTop: '10px' }}>
                {isRegistering ? 'Already have an account?' : 'Need an account?'}
                <button onClick={() => setIsRegistering(!isRegistering)} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}>
                    {isRegistering ? 'Login here' : 'Register here'}
                </button>
            </p>
        </div>
    );
};

export default Login;