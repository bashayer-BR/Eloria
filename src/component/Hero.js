import '../styles/hero.css'
const HeroSection = ()=>{
    return (
        <>
        <div className="hero container-fluied  ">
            <div className='row  my-auto h-100'>

                <div className=' col-md-6 content text-center d-flex flex-column  justify-content-center h-100 animate__animated animate__backInLeft animate__delay-1s my-backInLeft'>
                    <h1 className='fs-1 fw-bold'>Elegance Starts Here</h1>
                    <p className='text-muted fs-2'>Find the perfect pieces to make every moment special</p>
                </div>
                <div className='col-md-5 con-img text-center d-flex flex-column  justify-content-center h-100 animate__animated animate__bounceInDown animate__delay-2s d-none d-md-flex d-lg-flex'>
                <img src='images/fashion_back.avif' className=' h-75 rounded-circle   '/>
                </div>
            </div>

        </div>
        </>
    );
}
export default HeroSection