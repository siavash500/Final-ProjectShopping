import React from 'react';
import {useNavigate} from "react-router-dom";
import { useState } from 'react';
import "../css/login/register.css";


export default function Register() {

  const [formData , setFormData] = useState ({
    name : '',
    email : '',
    password : ''
  });

    const handleChange = (e) => {
        const {name , value} = e.target;
        setFormData({
          ...formData ,
          [name]:value
        });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      const response = await fetch('http://localhost:8000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)  // ارسال داده‌ها به صورت JSON
        });

        const data = await response.json();
        if (response.ok) {
          alert('User registered successfully!');
        } else {
          alert('Error: ' + data.message);
        }
    }

  return (
    <div className='asli'>
      <div className='continer' >
          <form method='post' onSubmit={handleSubmit}>
            

            <label htmlFor="name">Name</label>
              <input type="text" 
                name='name'
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label htmlFor="email">Email</label>
              <input type="text" 
                name='email'
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="password">Password</label>
              <input type="text" 
                name='password'
                value={formData.password}
                onChange={handleChange}
                required
              />

            <button type='submit'>Register</button>

          </form>
          <button type="button">
            <a href="/login">login</a>
          </button>

      </div>
    </div>
  )
}
