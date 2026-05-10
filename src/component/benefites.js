
import '../styles/benfites.css'
import Mytitle from './title';
const Benefites = ()=>{
    return (
        <>
            <div className="benifitess mb-5">
                <div className="container p-3">
                    <Mytitle text={"What Makes Us Special"} />
                      <div className='benifites-items d-flex justify-content-around my-5'>
                        <div className='be-item text-center'>
                            <i class="fa-solid fa-gem icon fs-3"></i>
                            <h6>Premium Quality Materials</h6>
                            <p className='text-muted'>Every item is crafted with care to provide comfort and elegance in every detail.</p>
                        </div>
                        <div className='be-item text-center'>
                            <i class="fa-solid fa-truck fs-3"></i>
                            <h6>Fast & Reliable Shipping</h6>
                            <p className='text-muted'>Your orders are delivered quickly with secure packaging to ensure product safety.</p>
                        </div>
                        <div className='be-item text-center'>
                            <i class="fa-solid fa-heart fs-3"></i>
                            <h6>Exclusive Designs You’ll Love</h6>
                             <p className='text-muted'>Elegant and limited collections that reflect your unique style and turn heads.</p>
                        </div>
                       </div>             
                </div>
            </div>
        </>
    );
}
export default Benefites