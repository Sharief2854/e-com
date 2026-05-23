import axios from 'axios';
import React, { useEffect } from 'react'

function AdminProfile() {

    async function getData(){
       let response=await axios.get('https://ecomflask.duckdns.org/api/admin/me', {withCredentials: true})
       console.log(response.data);
    }
    useEffect(()=>{
        // getData()
    },[]);
  return (
    <div>
        <h1>Admin Profile</h1>
        

    </div>
  )
}

export default AdminProfile