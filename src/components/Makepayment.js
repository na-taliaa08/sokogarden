import { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const Makepayment = () => {
    // extract the location of the receied request
    const {product} = useLocation().state || {};

    // create a hook to hold phone number
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");

    // create a submit function 
    const submit = async (e) => {
        e.preventDefault(); // prevents default actions

        // update the state using the setMessage()
        setMessage("Please wait as we proccess!");

        // create an object of the FormData()
        const data = new FormData();
        data.append("phone", phone);
        data.append("amount", product.product_cost);

        // post the data to the API
        const response = await axios.post("https://natalia08.alwaysdata.net/api/mpesa_payment", data);

        setMessage("Please complete payment on your phone");

    }

    return (
        <div className="container card col-md-5">
            <h1 className="text-success">LIPA NA MPESA</h1>
            <p>Product Name: {product.product_name}</p>
            <p>Product Cost: {product.product_cost}</p>

            <form onSubmit={submit}>
                {message} <br />
                <input 
                    type="text"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
                <br /> <br />

                <button className="btn btn-success">Make Payment</button>
            </form>
        </div>
    );
};

export default Makepayment;