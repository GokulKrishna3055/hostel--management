import React, { useState } from 'react';
import { login } from './Authentication';
import { toast, ToastContainer } from 'react-toastify';
import { Link } from 'react-router-dom'

const UserLogin = () => {
    const [logged,setLogged] = useState(false)
    const [userName, setUserName] = useState('');
    const [passWord, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState('');

    const validate = () => {
        const newErrors = {};
        if (!userName) newErrors.userName = 'Username is required';
        if (!passWord) newErrors.passWord = 'Password is required';
        else if (passWord.length < 8) newErrors.passWord = 'Password must contain at least 8 characters';
        else if (!/[a-z]/.test(passWord)) newErrors.passWord = 'Password must contain at least one lowercase letter';
        else if (!/[A-Z]/.test(passWord)) newErrors.passWord = 'Password must contain at least one uppercase letter';
        else if (!/[~!@#$%^&*()_+-]/.test(passWord)) newErrors.passWord = 'Password must contain at least one special character';
        return newErrors;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
      
        const validationErrors = validate();
      
        if (Object.keys(validationErrors).length === 0) {
          try {
            const token = await login(userName, passWord);
            console.log('Login Successful!, token:', token); // Make sure the token is logged here
            setSuccess('Login Successful');
            setErrors({});
            setUserName('');
            setPassword('');
            window.location.href = '/user-interface';
            toast.success('LOGIN SUCCESSFUL', {
              position: 'top-right',
            });
            setLogged(true);
          } catch (error) {
            console.error('Login error:', error);
            setErrors({ general: 'Login Failed' });
            setSuccess('');
          }
        } else {
          setErrors(validationErrors);
          setSuccess('');
        }
      };
      

    return (
        <div>
            <form className='Form' onSubmit={handleSubmit}>
            <h1>Login after you registered</h1>
                <div className="mb-3">
                
                    <label className="form-label">Username</label>
                    <input
                        type="text"
                        className="form-control"
                        name='userName'
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                    />
                    {errors.userName && <div className="text-danger">{errors.userName}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                        type='password'
                        className="form-control"
                        name='passWord'
                        value={passWord}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {errors.passWord && <div className="text-danger">{errors.passWord}</div>}
                </div>

                <div className='button'>
                    <button type='submit' className="btn btn-success">Submit</button>
                </div>

                {errors.general && <div className="text-danger">{errors.general}</div>}
                {success && <div className="text-success">{success}</div>}
                <h3>If you didn't register Please click below</h3>
            <Link to='/user-register'><button type='button' className="btn btn-secondary">REGISTER</button></Link>
            </form>
            
            <ToastContainer/>
        </div>
    );
};

export default UserLogin;