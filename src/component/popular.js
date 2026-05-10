
import { Swiper, SwiperSlide } from "swiper/react";
import {  Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";
import "../styles/popular.css";
import Button from "./button";
const Popular = () => {
  const colors = ["#8b5e3c", "#f5e8df", "#d9a066"];
  const totalSlides = 10; // أي عدد من العناصر

  // انشاء العناصر
  const slides = [
   { image:"/images/T-Shirt-1.webp",
    text:"Tshirt"
   },
   { image:"/images/Pants-2.webp",
    text:"Tshirt"
   },
   { image:"/images/Jeans-3.webp",
    text:"Tshirt"
   },

  ]
  // const slides = Array.from({ length: totalSlides }, (_, index) => ({
  //   // color: colors[index % colors.length],
  //   text: `العنصر ${index + 1}`,
  // }));

  return (
    <div className="popular mt-5">
      <div className="container ">
        <h1 className="text-center my-5">Popular Products</h1>
        <div className="popular-item mx-auto  d-flex align-items-stretch justify-content-center w-75">
                <Swiper
                slidesPerView={3}
                spaceBetween={30}
                scrollbar={{ draggable: true, hide: false }}
                modules={[Scrollbar]}
                >
                    {slides.map((item,index)=>(
                        <SwiperSlide key={index} >
                            <div className="item rounded   w-100 mt-3 position-relative" style={{ 
                            background:colors[index % colors.length]
                         }}>
                          <img src={item.image} className="img-fluid rounded" />
                               <h1 className="position-absolute bottom-0 start-0 bg-dark w-100" > {item.text}</h1>
                            </div>
                        </SwiperSlide>
                    ))}

                </Swiper>
        </div>
      
        <Button 
        text={" Explore All items  →"}
        onClick={()=>{}}
        className="btn btn-all mx-auto d-flex justify-content-center mt-3" />
      </div>
    </div>
  );
};

export default Popular;
