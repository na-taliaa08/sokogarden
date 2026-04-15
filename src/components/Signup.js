import { Link } from "react-router-dom"; // it is used for navigation   
import { useState } from "react";  // it is used for state management
import axios from "axios"; // it is used to access the API 

const Signup = () => {
    // Initialize the variables
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState("");

    // an arrow function to submit user data
    const submit = async (e) => {
        e.preventDefault() // prevent default JS actions e.g submit

        // update the state of the app to be
        setLoading("Please wait as we upload your data");
        

        try {
            // let the user enter their details
            // update the user details using the hooks
            // create an object called Formdata()
            const data = new FormData();
            data.append('username', username);
            data.append('email', email);
            data.append('passwd', password);
            data.append('phone', phone);

            console.log({username, email, password, phone});

            // post the data to the API
            // create an object to store the API details
            const response = await axios.post("https://natalia08.alwaysdata.net/api/signup", data,
                
             );

            // set the state to be loading
            setLoading("Loading")
            setSuccess(response.data.message)

            // clear the input fields
            setUsername("");
            setEmail("")
            setPassword("");
            setPhone("");
            
        } catch(error) {
            setLoading(""); // update the loading hook to be empty
            setError(error.message);
            
        }
        
    }

    return (
        <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow p-4" id="signup">
                <h1>Sign Up</h1>
                <form onSubmit={submit}>

                    {loading}
                    {error}
                    {success}

                    <input type="text" className = "form-control" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter Username" required/>

                    <br />

                    <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email.." required/>

                    <br />

                    <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password.." required/>

                    <br/>

                    <input type="text" className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter phone number.." required/>

                    <br />

                    <button type="submit" className="btn btn-primary" id="signupButton">
                        Sign up
                    </button>

                </form>

                 <p> Already have an account ? </p> <Link to='/signin'>Sign In</Link>
            </div>
        </div>
    )
}

export default Signup;