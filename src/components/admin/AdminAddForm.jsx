import axios from 'axios';
import React from 'react'

function AdminAddForm() {
    const[productData, setProductData] = React.useState({
        title: "",
        Description: "",
        About_item: "",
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

        if(productData.title.trim() === "" || productData.Description.trim() === "" || productData.About_item.trim() === "" || productData.quantity <= 0 || productData.price <= 0 || productData.category.trim() === "" || !file){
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
        formData.append('title', productData.title);
        formData.append('Description', productData.Description);
        formData.append('About_item', productData.About_item);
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
            let response = await axios.post('https://ecomflask.duckdns.org/api/admin/add-item', formData, {   
                withCredentials: true,
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
            // console.log(response.data);
            alert("Item added successfully!");

        } catch (error) {
            // console.error("Error adding item:", error.response.data.message );
            alert("Error adding item: " + error.response.data.message);
        } 
        finally {
            setLoading(false);
            setProductData({
                title: "",
                Description: "",
                About_item: "",
                quantity: 0,
                price: 0,
                category: "",
            });
            setFile(null);
        }
    }

  return (
    <div>
        <h1 className='text-center mb-3'>Add New Product</h1>
        <form className='w-50 mx-auto mt-3' onSubmit={handleSubmit}>
            <div className="mb-3">
                <label htmlFor="title" className="form-label">Product Title</label>
                <input type="text" className="form-control" id="title" name="title" value={productData.title} onChange={handleChange}/>
            </div>
            <div className="mb-3">
                <label htmlFor="Description" className="form-label">Description</label>
                <textarea className="form-control" id="Description" name="Description" rows="3" value={productData.Description} onChange={handleChange}></textarea>
            </div>
            <div className="mb-3">
                <label htmlFor="About_item" className="form-label">About Item</label>
                <textarea className="form-control" id="About_item" name="About_item" rows="3" value={productData.About_item} onChange={handleChange}></textarea>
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
            {/* file must be less than 1mb */}
            <div className="mb-3">
                <label htmlFor="file" className="form-label">Product Image</label>
                <input type="file" className="form-control" id="file" name="file" onChange={(e) => setFile(e.target.files[0])}/>
                <p className="form-text text-muted">
                    Note: Please upload an image file (JPEG, PNG) less than 1MB in size.
                </p>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Adding Product...' : 'Add Product'}
            </button>

        </form>


    </div>
  )
}

export default AdminAddForm