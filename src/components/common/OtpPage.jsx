import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function OtpPage() {
    const[otp, setOtp] = useState("");
    const[loading, setLoading] = useState(false);

    let navigate=useNavigate();
    async function handleSubmit(event) {
        event.preventDefault();
        setLoading(true);

        if(otp.trim() === ""){
            alert("Please enter the OTP.");
            setLoading(false);
            return;
        }

        let token=localStorage.getItem('otpToken');
        let data = {
            otp,
            token
        }
        try{
            await axios.post('https://ecomflask.duckdns.org/api/admin/verify-otp', data)
            alert("OTP verified successfully!");
            navigate("/login")

        }
        catch(error){
            alert(error.response.data.message);
        }
        finally{
            setLoading(false);
            setOtp("");
            localStorage.removeItem('otpToken');
        }
    }

  return (
    <div>
        {/* otp form */}
        <form className="w-50 mx-auto" onSubmit={handleSubmit}>
            <div className="mb-3">
                <label htmlFor="otp" className="form-label">Enter OTP</label>
                <input type="text" className="form-control" id="otp" placeholder="Enter the OTP sent to your email" value={otp} onChange={(e) => setOtp(e.target.value)}/>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Verifying OTP...' : 'Verify OTP'}
            </button>
        </form>
    </div>
  )
}

export default OtpPage