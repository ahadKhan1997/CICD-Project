import React, { useState } from 'react';
// import './LoginForm.css';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Set up state for error handling
  const [error, setError] = useState('');

  const handleSubmit = (event: any) => {
    event.preventDefault();
    // Validate inputs and process submission
    console.log('Login:', { email, password });
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Sign In</h2>
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Log In</button>
      </form>
    </div>
  );
};
export default LoginForm;
