import axios from 'axios';
import React, { useEffect } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom';

function AdminEditForm() {
    const[productData, setProductData] = React.useState({
        itemname: "",
        item_desc: "",
        item_about: "",
        quantity: 0,
        price: 0,
        category: "",
    });
    const [file, setFile] = React.useState(null);
    const [loading, setLoading] = React.useState(false);

    const categories= [
        "home_appliences",
        "Grocery",
        "Fashion",
        "Electronics",
        "Sports",
        "toys"
    ];

    // get id and state from the location
    const { id } = useParams();
    const navigate=useNavigate();

    async function getData(){
        let response=await axios.get(`https://ecomflask.duckdns.org/api/admin/item/${id}`, {withCredentials: true})
        console.log(response.data);
        setProductData(response.data.product);
        setFile(response.data.product.image);
    }
    

    function handleChange(e){
        const {name,value} = e.target;
       
        setProductData(prevData => ({
            ...prevData,
            [name]: value
        }));
    }
    async function handleSubmit(e){
        e.preventDefault();
        setLoading(true);

        if(productData.itemname.trim() === "" || productData.item_desc.trim() === "" || productData.item_about.trim() === "" || productData.quantity <= 0 || productData.price <= 0 || productData.category.trim() === "" || !file){
            alert("Please fill in all fields and select a file.");
            setLoading(false);
            return;
        }
        // check the file size <1mb
        if(file.size > 1024 * 1024){
            alert("File size must be less than 1MB.");
            setLoading(false);
            return;
        }

        const formData = new FormData();//object 
        // console.log(productData);
        formData.append('title', productData.itemname);
        formData.append('Description', productData.item_desc);
        formData.append('About_item', productData.item_about);
        formData.append('quantity', productData.quantity);
        formData.append('price', productData.price);
        formData.append('category', productData.category);
        formData.append('file',file);


        

        // console.log(formData);
        // formdata object will not appear in the console
        // for (let pair of formData.entries()) {
        //     console.log(pair);
        // }
    
        try{
            let response = await axios.put(`https://ecomflask.duckdns.org/api/admin/update-item/${id}`, formData, {   
                withCredentials: true,
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
            // console.log(response.data);
            alert("Item Updated successfully!");
            navigate("/admin/dashboard/products");
            

        } catch (error) {
            // console.error("Error adding item:", error.response.data.message );
            alert("Error updating item: " + error.response.data.message);
        } 
        finally {
            setLoading(false);
            setProductData({
                itemname: "",
                item_desc: "",
                item_about: "",
                quantity: 0,
                price: 0,
                category: "",
            });
            setFile(null);
        }
    }


    useEffect(()=>{
        getData();
    },[]);
    


  return (
    <div>
        <h1 className='text-center mb-3'>Edit Product</h1>
        <form className='w-50 mx-auto mt-3' onSubmit={handleSubmit}>

            <div className='d-flex justify-content-between align-items-center'>
                <img src={productData.image} width="200" height="200" alt="" />
                {/* file must be less than 1mb */}
                <div className="mb-3">
                    <label htmlFor="file" className="form-label">Change Image</label>
                    <input type="file" className="form-control" id="file" name="file" onChange={(e) => setFile(e.target.files[0])} />
                    <p className="form-text text-muted">
                        Note: Please upload an image file (JPEG, PNG) less than 1MB in size.
                    </p> 
                </div>
            </div>

            <div className="mb-3">
                <label htmlFor="title" className="form-label">Product Title</label>
                <input type="text" className="form-control" id="title" name="itemname" value={productData.itemname} onChange={handleChange}/>
            </div>
            <div className="mb-3">
                <label htmlFor="Description" className="form-label">Description</label>
                <textarea className="form-control" id="Description" name="item_desc" rows="3" value={productData.item_desc} onChange={handleChange}></textarea>
            </div>
            <div className="mb-3">
                <label htmlFor="About_item" className="form-label">About Item</label>
                <textarea className="form-control" id="About_item" name="item_about" rows="3" value={productData.item_about} onChange={handleChange}></textarea>
            </div>
            <div className="mb-3">
                <label htmlFor="quantity" className="form-label">Quantity</label>
                <input type="number" className="form-control" id="quantity" name="quantity" value={productData.quantity} onChange={handleChange}/>
            </div>
            <div className="mb-3">
                <label htmlFor="price" className="form-label">Price</label>
                <input type="number" className="form-control" id="price" name="price" value={productData.price} onChange={handleChange}/>
            </div>
            <div className="mb-3">
                <label htmlFor="category" className="form-label">Category</label>
                <select className="form-control" id="category" name="category" value={productData.category} onChange={handleChange}>
                    <option value="">Select a category</option>
                    {categories.map((category, index) => (
                        <option key={index} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>
            
            <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Updating Product...' : 'Update Product'}
            </button>

        </form>


    </div>
  )
}

export default AdminEditForm