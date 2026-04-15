import { useState, useEffect } from "react"; // for state management
import axios from "axios"; // used for API access
import { Link, useNavigate } from "react-router-dom"; // used to link other components

const Getproduct = () => {

    //initialize the hooks
    const [products, setProducts] = useState([]); // empty array
    const [loading, setLoading] = useState(""); // loading message to show loading state
    const [error, setError] = useState(""); // error message to show when an error occurs

    // create an object of useNavigate()
    const navigate = useNavigate();

    // specify the location of the images
    const img_url = "https://natalia08.alwaysdata.net/static/images/";

    // function to help fetch the data
    const getProducts = async () => {
        // set the state to be loading
        setLoading("Please wait, we are retrieving the products...");

        // try - catch to help assist managing the process
        try {
            const response = await axios.get("https://natalia08.alwaysdata.net/api/get_product_details");

            setProducts(response.data); 
            setLoading(""); 

        } catch(error) {
            setLoading("");
            setError("There is an error!");
        }
    }

    
    // useEffect to help trigger the process of product fetching once the component has fully loaded
    useEffect(() => {
        // call the function responsible for fetching the products
        getProducts();
    }, [])
    return (
        <div className="row m-2" id="getproducts">
            <h1 className="mt-5">Available Products</h1>

            {/* bind the variables */}
            {loading && <p>{loading}</p>}
            {error && <p className="text-danger">{error}</p>}

            {/* map the products and display them */}
            {products.map((product) => (
                // create a ui for each product to be displayed on
                <div className="col-md-3 justify-content-center mb-4"
                key={product.id}>
                    {/* {card to help display the products} */}
                    <div className="card shadow card-margin"  >
                        {/* product image */}
                        <img 
                            className="product_img mt-4 w-100"
                            
                            height={200}
                            src={img_url + product.product_photo}
                            alt={product.product_name}
                        />

                    </div>
                    <div className="card-body">
                        <h5 className="mt-2" id="productname">{product.product_name}</h5>
                        <p className="text-muted ">{product.product_description}</p>
                        <b id="productcost">{product.product_cost} KES</b> <br/>


                        {/* button */}
                        <button className="btn mt-2 w-100" id="purchasebtn"
                        onClick={() => navigate('/makepayment', {state :  {product}})}>
                            Purchase Now
                        </button>
                    </div>
                

                </div>
            ))}


        </div>
    )
}

export default Getproduct;