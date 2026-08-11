import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(e){
        e.preventDefault();
        setLoading(true);
        if(email.trim() === "" || password.trim() === ""){
            alert("Please fill in all fields.");
            setLoading(false);
            return;
        }

        let data={
            email,
            password
        }
        try{
            // let response=await axios.post('https://ecomflask.duckdns.org/api/admin/login', data,{withCredentials: true});
            // alert("Login successful!");
            // console.log(response.data);   
            localStorage.setItem("isLoggedin",true)
            navigate('/admin/dashboard');
        }
        catch(error){
            alert(error.response.data.message);
        }
        finally{
            setLoading(false);
        }
    }
  return (
    <div>
        <h1 className='text-center mb-3'>Login Page</h1>
        {/* login page */}
        <form className='w-50 mx-auto' onSubmit={handleSubmit}>
            <div className="mb-3">
                <label htmlFor="email" className="form-label">Email address</label>
                <input type="email" className="form-control" id="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}/>
            </div>
            <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input type="password" className="form-control" id="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            </div>
            <p>
                Don't have an account? <Link to="/register">Register here</Link>
            </p>
            <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
            </button>
        </form>
    </div>
  )
}

export default LoginPage