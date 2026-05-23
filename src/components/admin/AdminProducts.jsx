import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';


function AdminProducts() { 
    const[products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function fetchProducts(){
        setLoading(true);
        try{
            let response = await axios.get('https://ecomflask.duckdns.org/api/admin/items', { withCredentials: true });
            console.log(response.data);
            setProducts(response.data.products);
        }
        catch(error){
            alert("Error fetching products: " + error.response.data.message);
        }
        finally{
            setLoading(false);
        }
    }

    async function handleDelete(itemid){
        const confirmed = confirm("Are you sure you want to delete this item?");
        if (!confirmed) {
            return;
        }
       try{
        let response=await axios.delete(`https://ecomflask.duckdns.org/api/admin/delete-item/${itemid}`, {withCredentials: true});
        alert(response.data.message);
        // fetchProducts();
        // instead of fetching all products again, we can remove the deleted product from the state
        setProducts(products.filter(product => product.itemid !== itemid));
       }
       catch(error){
        alert("Error deleting item: " + error.response.data.message);
       }
    }

   
   
    let result=products.map((item,index) => {
        return (
            <tr key={index}>
                {/* <td>{item.itemid}</td> */}
                <td><img src={item.image} alt={item.itemname} width="100" /></td>
                <td>{item.itemname}</td>
                <td>{item.item_desc}</td>
                <td>{item.item_about}</td>
                <td>Rs. {item.price}</td>
                <td>{item.quantity}</td>
                <td>{item.category}</td>
                <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.itemid)}>
                        Delete
                    </button>
                    {/* add state also  */}

                    <button className="btn btn-primary btn-sm ms-2" onClick={() => navigate(`/admin/dashboard/edit/${item.itemid}`)}>
                        Edit
                    </button>
                </td>
            </tr>
        )
    })


    useEffect(() => {
        fetchProducts();
    }, []);

    if(loading){
        return <h1 className='text-center'>Loading...</h1>
    }

  return (
    <div>
        <h1 className='text-center'>Products</h1>

        <table className="table table-bordered w-75 mx-auto">
            <thead>
                  <tr>
                      {/* <th>Item ID</th> */}
                      <th>Image</th>
                      <th>Item Name</th>
                      <th>Description</th>
                      <th>About Item</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Category</th>
                  </tr>
            </thead>
            <tbody>
                {result}
            </tbody>
        </table>

    </div>
  )
}

export default AdminProducts