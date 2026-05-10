import "../styles/login-up.css"
import Button from "../component/button";
import MyInput from "../component/input";
import Navber from "../component/nav";
import Mytitle from "../component/title";

const Signup = ()=>{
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
                        <Mytitle text="signup" />
                        <h3>Join Eloria and express your style.</h3>
                        <p>Create an account to save your favorites, track your orders, and enjoy a seamless shopping experience.</p>
                            <div className="row">
                                <div className="col-md-6">
                                    <MyInput text="First Name" />
                                </div>
                                <div className="col-md-6">
                                    <MyInput text="Last Name" />
                                </div>
                                <div className="col-md-12">
                                    <MyInput text="Email" />
                                </div>
                                <div className="col-md-6">
                                    <MyInput text="Phone Number" />
                                </div>
                                <div className="col-md-6">
                                    <MyInput type="date" text="Birth Day" />
                                </div>
                                <div className="col-md-6">
                                    <MyInput text="Username" />
                                </div>
                                <div className="col-md-6">
                                    <MyInput  text="Shipping Address" />
                                </div>
                                <div className="col-md-6">
                                    <MyInput type="password" text="Password" />
                                </div>
                                <div className="col-md-6">
                                    <MyInput type="password" text="Confirm Password" />
                                </div>
                                
                            </div>
                        
                        <Button 
                                text={"Log in"}
                                onClick={()=>{}}
                                className='btn btn-all  mt-1'
                                />
                                <p className="mt-3 text-center">
                                    Already have an account? 
                                    <a href="/login" className="text-primary ms-1">Log in here</a>
                                </p>

                    </div>
                   </div>
                </div>
            </div>
        </>
    );
}
export default Signup