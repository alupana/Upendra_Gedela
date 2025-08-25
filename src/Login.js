import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import auth from "./firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth"

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();

    const signIn = e => {
        e.preventDefault();

        signInWithEmailAndPassword(auth, email, password)
            .then(auth => {
                navigate("/");
            })
            .catch(error => alert(error.message))
    }

    const register = e => {
        e.preventDefault();
        createUserWithEmailAndPassword(auth, email, password)
            .then(auth => {
                if (auth) {
                    navigate("/");
                }
            })
            .catch(error => alert(error.message))
    }

    return (

        <div className="login">
            <Link to="/" style={{ textDecoration: "none" }}>
                <div className="login_logo">
                    <LocalGroceryStoreIcon className="login_logoImage" />
                    <h2 className="login_logoTitle">eSHOP</h2>
                </div>
            </Link>

            <div className="login_container">
                <h1>Sign-in</h1>

                <form>
                    <h4>Email</h4>
                    <input type="text" value={email} placeholder="email" className="my-3 border border-2 rounded" onChange={event => setEmail(event.target.value)}></input>

                    <h4>Password</h4>
                    <input type="password" value={password} placeholder="Password" onChange={event => setPassword(event.target.value)} className="border border-2 rounded"></input>

                    <button type="Submit" className="login_signInButton" onClick={signIn}>Sign In</button>
                </form>

                <button className="login_registerButton" onClick={register} >Create your eSHOP Account</button>
            </div>
        </div>


    );
}
export default Login;