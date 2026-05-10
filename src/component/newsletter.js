import '../styles/newsletter.css'
import Button from './button';
const Newsletter = ()=>{
    return(
        <>
            <div className="news">
                <div className="d-flex">
                    <img src='images/fashion_back.avif' className=' h-25  '/>
                    <div className='news-info text-center pt-5'>
                        <h1>Join Our <br/> Newsletter</h1>
                        <p className='p-3'>Receive exclusive deals, discounts and many offers.</p>
                        <input type='text' className='w-50 m-3 p-1' placeholder='Enter Your Email' />
                       <Button 
                                text={"All Categories →"}
                                onClick={()=>{}}
                                className={'btn btn-all d-block mx-auto mt-2'}
                                />
                    </div>
                </div>
            </div>
        </>
    );
}
export default Newsletter