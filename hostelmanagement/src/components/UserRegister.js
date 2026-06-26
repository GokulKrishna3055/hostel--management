import React, { useEffect, useState } from 'react';
import { register } from './Authentication';
import { Link } from 'react-router-dom';

import { toast,ToastContainer } from 'react-toastify';
const UserRegister = () => {
    const [userName, setUserName] = useState('');
    const [passWord, setPassword] = useState('');
    const [errors, setError] = useState({});
    const [success, setSuccess] = useState('');
    

    

    const handleSubmit = async (event) => {
        event.preventDefault();

        const Validation = () => {
            const newErr = {};
            if (!userName) newErr.userName = 'USERNAME IS REQUIRED';
            if (!passWord) newErr.passWord = 'PASSWORD IS REQUIRED';
            else if (passWord.length < 8) newErr.passWord = 'PASSWORD MUST CONTAIN AT LEAST 8 CHARACTERS';
            else if (!/[a-z]/.test(passWord)) newErr.passWord = 'PASSWORD MUST CONTAIN AT LEAST ONE LOWERCASE CHARACTER';
            else if (!/[A-Z]/.test(passWord)) newErr.passWord = 'PASSWORD MUST CONTAIN AT LEAST ONE UPPERCASE CHARACTER';
            else if (!/[~!@#$%^&*()_+-]/.test(passWord)) newErr.passWord = 'PASSWORD MUST CONTAIN AT LEAST ONE SPECIAL CHARACTER';
            return newErr;
        };

        const validationEr = Validation();

        if (Object.keys(validationEr).length === 0) {
            try {
                await register(userName, passWord);
                setSuccess('Registration Successful! You can now Log in');
                setError({});
                setUserName('');
                setPassword('');
                 window.location.href='/user-login'
                 toast.success('REGISTRATION SUCCESSFUL',{
                    position:'top-right'
                 })
                 
                 
            } catch (err) {
                console.error('Registration Error:', err);
                
                if(err.message ==='already exist'){
                    setError({message:'USER ALREADY EXIST'})
                    setSuccess('');
                    return
                }
                setError({ general: 'An error occurred during registration' });
                setSuccess('');
            }
        } else {
            setError(validationEr);
        }
       
    };

    console.log('Errors:', errors);  
    console.log('Success:', success); 

    return (
        <div>
            <form className='Form' onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input type="text" className="form-control" name='userName' value={userName} onChange={(e) => setUserName(e.target.value)}/>
                </div>
                {errors.userName && <div className="text-danger">{errors.userName}</div>}
                

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type='password' className="form-control" name='passWord' value={passWord} onChange={(e) => setPassword(e.target.value)}/>
                </div>
                {errors.passWord && <div className="text-danger">{errors.passWord}</div>}
                <div className='button'>
                    <button type='submit' className="btn btn-success">SUBMIT</button>
                </div>
                {errors.message && <div className='text-danger mt-3'>{errors.message}</div>}
                {errors.general && <div className="text-danger mt-3">{errors.general}</div>}
                {success && <div className="text-success mt-3">{success}</div>}
                <h3>If You Already Registered click below</h3>
                <Link to='/user-login'><button type='button' className="btn btn-secondary">LOGIN</button></Link><br />

            </form>
            <ToastContainer/>
        </div>
    );
};

export default UserRegister;
