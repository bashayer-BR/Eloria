import { useState } from 'react';
import '../styles/navbar.css'
import Myicon from './myicon';
import { Link } from 'react-router-dom';
const Navber = ()=>{
    const [showUserList, setShowUserList] = useState(false);
    return (
        <>
        <nav className=" navbar navbar-expand-lg  ">
            <div className="container mx-5 ">
                <Myicon />
                <Link className="navbar-brand" to="/"> Eloria </Link>
                <Link className="lang" to="/">En <i class="fa-solid fa-angle-down"></i></Link>
                
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarText">
                <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                    <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                    </li>
                    <li className="nav-item">
                    <Link className="nav-link" to="/">Proudect</Link>
                    </li>
                    <li className="nav-item">
                    <Link className="nav-link" to="/">About</Link>
                    </li>
                    <li className="nav-item">
                    <Link className="nav-link" to="/">Contact</Link>
                    </li>
                </ul>
               <ul className="navbar-nav  mb-2 mb-lg-0 position-relative ">
                    <li className="nav-item  ">
                        <i className="fa-solid fa-user nav-link nav-buttons" 
                        onClick={()=>{console.log(',,,,,,,,,,,,,,,,,,h');
                            setShowUserList(!showUserList);
                            console.log(showUserList);
                        }}></i>
                        {showUserList && (
                            <div className='position-absolute user-option'>
                                <ul className='list-unstyled'>
                                    <li className='p-2'>
                                        <Link to="/login" >Login</Link>
                                    </li>
                                    <li className='p-2'>
                                        <Link to="/signup">Signup</Link>
                                    </li>
                                   
                                </ul>
                            </div>
                        )}

                    </li>
                    <li className="nav-item">
                    <Link className="nav-link nav-buttons" to="/login"><i class="fa-solid fa-cart-shopping"></i></Link>
                    </li>
                    <li className="nav-item">
                    <Link className="nav-link nav-buttons" to="/"><i class="fa-solid fa-headset"></i></Link>
                    </li>
                    
                </ul>
               
                </div>
            </div>
            
        </nav>
        </>
    );
}
export default Navber