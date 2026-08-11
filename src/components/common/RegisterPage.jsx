import axios from 'axios';
import React, { useState } from 'react'
import OtpPage from './OtpPage';
import { Link, useNavigate } from 'react-router-dom';


function RegisterPage() {
    const[username, setName] = useState("");
    const[useremail, setEmail] = useState("");
    const[useraddress, setAddress] = useState("");
    const[userpassword, setPassword] = useState("");
    const[confirmPassword, setConfirmPassword] = useState("");
    const[useragree, setAgree] = useState(false);
    const[loading, setLoading] = useState(false);
    const[showOtpPage, setShowOtpPage] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        setLoading(true);
        if(username.trim() === "" || useremail.trim() === "" || userpassword.trim() === "" || confirmPassword.trim() === ""){
            alert("Please fill in all fields.");
            setLoading(false);
            return;
        }
        if(userpassword !== confirmPassword){
            alert("Passwords do not match!");
            setLoading(false);
            return;
        }   
        let data = {
            username,
            useremail,
            userpassword,
            useraddress,
            useragree
        }
        console.log(data)
        try{
            let response = await axios.post('https://ecomflask.duckdns.org/api/admin/register', data);
            console.log(response);
            localStorage.setItem('otpToken', response.data.token);
            setShowOtpPage(true);
            alert("Registration successful! Please check your email for the OTP.");
            navigate('/register');
            
        }
        catch(error){
            alert(error.response.data.message);
            // console.error('Error registering user:', error.response.data);
        }
        finally{
            setLoading(false);
            setName("");
            setEmail("");
            setAddress("");
            setPassword("");
            setConfirmPassword("");
            setAgree(false);
        }
    }

  return (
    <div>
        <h1 className='text-center mb-3'>Register Page</h1>
       {
        showOtpPage ? (
            <OtpPage/>
        ) : (
            <form className="w-50 mx-auto" onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input type="text" className="form-control" id="name" placeholder="Enter your name" value={username} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" id="email" placeholder="Enter your email" value={useremail} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label htmlFor="address" className="form-label">Address</label>
                    <input type="text" className="form-control" id="address" placeholder="Enter your address" value={useraddress} onChange={(e) => setAddress(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type="password" className="form-control" id="password" placeholder="Enter your password" value={userpassword} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                    <input type="password" className="form-control" id="confirmPassword" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                </div>
                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" id="agree" required onChange={(e) => setAgree(e.target.checked)} />
                    <label className="form-check-label" htmlFor="agree">I agree to the terms and conditions</label>
                </div>
                <p>
                    Already have an account? <Link to="/login">Login here</Link>
                </p>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Registering...' : 'Register'}
                </button>
            </form>
        )
       }
    </div>
  )
}

export default RegisterPage