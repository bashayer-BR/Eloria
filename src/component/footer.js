import Myicon from "./myicon";
import '../styles/footer.css'

const Footer = ()=>{
    return(
        <>
            <div className="footer py-4">
                <div className="container">
                    <div className="footer-component row">
                        <div className="col-md-4">
                          <h3 className="fw-bold"><Myicon />  Eloria</h3>
                          <p>Shop the latest fashion, accessories, and lifestyle products with ease. Enjoy exclusive deals, fast delivery, and a seamless online shopping experience</p>
                          <div className="fs-5 social">
                                <i class="fa-brands fa-square-facebook"></i>
                                <i class="fa-brands fa-instagram"></i>
                                <i class="fa-brands fa-linkedin"></i>
                                <i class="fa-brands fa-tiktok"></i>
                                <i class="fa-brands fa-snapchat"></i>
                          </div>
                        </div>
                        <div className="col-md-4 row">
                            <div className="col-md-6">
                                <h6 className="fw-bold">My Account</h6>
                                <ul className="list-unstyled">
                                    <li className="p-2">sign In</li>
                                    <li className="p-2">Register</li>
                                    <li className="p-2">Order stuts</li>
                                </ul>
                            </div>
                            <div className="col-md-6">
                                <h6 className="fw-bold">Help</h6>
                                <ul className="list-unstyled">
                                    <li className="p-2">Shipping</li>
                                    <li className="p-2">Returns</li>
                                    <li className="p-2">Sizing</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-4 row">
                            <div className="col-md-6">
                                <h6 className="fw-bold">Shop</h6>
                                <ul className="list-unstyled">
                                    <li className="p-2">All products</li>
                                    <li className="p-2">Men</li>
                                    <li className="p-2">Women</li>
                                </ul>
                            </div>
                            <div className="col-md-6">
                                <h6 className="fw-bold">Legal Stuff</h6>
                                <ul className="list-unstyled">
                                    <li className="p-2">Shipping & Delivery</li>
                                    <li className="p-2">Terms & Conditions</li>
                                    <li className="p-2">Privacy & Policy</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <p>Copyright ©2020 Eloria. All Rights Reserved</p>
                </div>
            </div>
        </>
    );
}
export default Footer