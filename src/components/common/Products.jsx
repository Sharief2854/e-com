import React, { useEffect } from 'react'
import axios from 'axios'
function Products() {
    const[products, setProducts] = React.useState([]);
    const[loading, setLoading] = React.useState(false);

    async function getData(){
        setLoading(true);
        try {
            const response = await axios.get('https://fakestoreapi.com/products');
            console.log(response.data);
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
        finally{
            setLoading(false);
        }
    }

    const productComponents = products.map((product) => {
        return(
            <div className="col-md-3 mb-4" key={product.id}>
                <div className="card h-100">

                    <img
                        src={product.image}
                        className="p-5"
                        alt={product.title}
                        height="250"
                    />

                    <div className="card-body">
                        <h5 className="card-title">{product.title}</h5>

                        {/* <p className="card-text">
                            {product.description}
                        </p> */}

                        <h6>Category: {product.category}</h6>

                        <h5 className="text-success">
                            <i className="fa-solid fa-indian-rupee-sign me-1"></i>
                            {product.price}
                        </h5>

                        <p>
                            Rating: {product.rating.rate} 
                            <i className="fa-solid fa-star text-warning me-2"></i>
                        </p>

                        <p>
                            Reviews: {product.rating.count}
                        </p>

                        <button className="btn btn-primary">
                            Add To Cart
                        </button>
                    </div>

                </div>
            </div>
        )
    })


    useEffect(() => {  
        getData();
    }, [])

    if(loading){
        return <h1>Loading...</h1>
    }
  return (
    <div>
        <h1>Products</h1>
        <div className="row">
            {productComponents}
        </div>
    </div>
  )
}

export default Products