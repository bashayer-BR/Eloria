
import '../styles/special.css'
import Mytitle from './title';
const Special =()=>{
    return(
        <>
        <div className="special mt-5 mb-5 ">
            
            <div className="container text-center">
                <Mytitle text={'Don’t Miss Out!'} />
                <div className='row text-center d-flex align-items-stretch'>
                    <div className='col-md-6 p-1'>
                        <div className='special-item'>
                            <div className='special-img'>
                                <img src="/images/fashion_back.avif" className="img-fluid fixed-size rounded" />
                            </div>
                            <div className='special-info text-start'>
                               <h6>
                                Elegant Bridesmaid Dress – Designed to make every moment shine, this dress combines soft elegance with a flattering silhouette. Crafted from delicate chiffon and detailed with gentle pleats, it flows gracefully with every step. Perfect 
                                for weddings, evening events, or any occasion where you want to look effortlessly beautiful.
                               </h6>
                               <div className='rating'>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                               </div>
                               <p className='price'> 729.95</p>
                            </div>
                        </div>
                    </div>
                    <div className='col-md-6 right-side'>
                        <div className='special-items row my-2 '>
                             <div className='special-items-img col-md-4'>
                                 <img src="/images/fashion_back.avif" className="img-fluid fixed-size rounded" />
                             </div> 
                             <div className='special-items-info text-start col-md-8'>
                                qwertyuikl;kjghjfjf
                                <br/>
                                asdfghjkl;
                             </div> 
                        </div>
                        <div className='special-items row my-2 '>
                             <div className='special-items-img col-md-4'>
                                 <img src="/images/fashion_back.avif" className="img-fluid fixed-size rounded" />
                             </div> 
                             <div className='special-items-info text-start col-md-8'>
                                qwertyuikl;kjghjfjf
                                <br/>
                                asdfghjkl;
                             </div> 
                        </div>
                        <div className='special-items row my-2 '>
                             <div className='special-items-img col-md-4'>
                                 <img src="/images/fashion_back.avif" className="img-fluid fixed-size rounded" />
                             </div> 
                             <div className='special-items-info text-start col-md-8'>
                                qwertyuikl;kjghjfjf
                                <br/>
                                asdfghjkl;
                             </div> 
                        </div>
                        <div className='special-items row my-2 '>
                             <div className='special-items-img col-md-4'>
                                 <img src="/images/fashion_back.avif" className="img-fluid fixed-size rounded" />
                             </div> 
                             <div className='special-items-info text-start col-md-8 '>
                                qwertyuikl;kjghjfjf
                                <br/>
                                asdfghjkl;
                             </div> 
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        </>
    );
}
export default Special