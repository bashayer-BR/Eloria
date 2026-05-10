import "../styles/login-up.css"
import Button from "../component/button";
import MyInput from "../component/input";
import Navber from "../component/nav";
import Mytitle from "../component/title";


const Login=()=>{
    return (
        <>
            <div className="login ">
                 <Navber />
                <div className=" container d-flex justify-content-center align-items-center vh-75">
                   <div className="row text-center d-flex my-auto w-100 ">
                    <div className="col-md-6">
                        <img src="/images/fashion_back.avif"  className="img-fluid vh-100"/>
                    </div>
                    <div className="col-md-6 fields d-flex flex-column justify-content-center align-items-center">
                        <Mytitle text="Login" />
                        <h3>Discover fashion that fits your style.</h3>
                        <p>Log in to access your favorite items, track your orders, and enjoy a seamless shopping experience</p>
                        
                        <MyInput text="Username" />
                        <MyInput type="password" text="Password" />
                        <Button 
                                text={"Log in"}
                                onClick={()=>{}}
                                className='btn btn-all  mt-1'
                                />
                                <p className="mt-3 text-center">
                                     Don't have an account?
                                    <a href="/signup" className="text-primary ms-1">You can create one here</a>
                                </p>

                    </div>
                   </div>
                </div>
            </div>
        </>
    );
}
export default Login