import React, { useState } from 'react';
import "../css/login/register.css";

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // گرفتن مقدار کوکی
  function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
  }

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // 1️⃣ گرفتن CSRF Cookie
      await fetch('http://localhost:8000/sanctum/csrf-cookie', {
        method: 'GET',
        credentials: 'include',
      });

      // گرفتن XSRF-TOKEN از کوکی
      const csrfToken = getCookie('XSRF-TOKEN');

      // 2️⃣ ارسال درخواست Login
      const res = await fetch('http://localhost:8000/login', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'X-XSRF-TOKEN': csrfToken
        },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Login response:", data);

      if (res.ok) {
        alert('Login successful!');
      } else {
        alert('Login failed!');
      }

      // 3️⃣ گرفتن اطلاعات کاربر
      const userRes = await fetch('http://localhost:8000/user', {
        credentials: 'include'
      });

      const userData = await userRes.json();
      console.log("User:", userData);

    } catch (err) {
      console.error(err);
      alert('An error occurred');
    }
  };

  return (
    <>
      <div className='asli'>
        <div className='continer'>
          <form method='post' onSubmit={handleLogin}>
            <label>Email</label><br />
            <input 
              type="email" 
              placeholder='email' 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
            />

            <label>Password</label><br />
            <input 
              type="password" 
              placeholder='password' 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
            />

            <button type='submit'>Login</button>
          </form>
        </div>
      </div>
    </>
  );
}
