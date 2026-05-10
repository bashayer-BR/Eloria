import Mytitle from "./title";
import '../styles/tesmonial.css'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";

const Testmonial = ()=> {
    const comment = [
        {
            comment:"My experience is a complete success, from customer service, wide range of products, clean store, purchasing experience, the newsletter. Thank you.",
            name:"Leona Paul"
        },
        {
            comment:"My experience is a complete success, from customer service, wide range of products, clean store, purchasing experience, the newsletter. Thank you.",
            name:"Leona Paul"
        }
    ];
    return (
        <div className="testmon my-5">
            <div className="container">
                <Mytitle text={"Testimonials"} />
                <p className="text-center sub-title">Over 15,000 happy customers.</p>
                <Swiper
                    slidesPerView={1}          // يظهر شريحة واحدة فقط
                    spaceBetween={20}          // المسافة بين الشرائح
                    autoplay={true}
                    scrollbar={{ draggable: true, hide: false }}
                    modules={[Scrollbar,Autoplay]}
                    className="mySwiper"
                >
                    {comment.map((comm, index) => (
                        <SwiperSlide key={index}>
                            <div className="test-item d-flex justify-content-center text-center">
                                <div className="test-img">
                                    <img src="/images/fashion_back.avif" className="img-fluid rounded w-75" />
                                </div>
                                <div className="test-info text-start">
                                    <p className="fs-4">"{comm.comment}"</p>
                                    <h4>{comm.name}</h4>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <a href="#" className="see-all-link position-absolute">
                    See all review →
                </a>
            </div>
        </div>
    );
}

export default Testmonial;
