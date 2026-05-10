import Benefites from "../component/benefites";
import Catogries from "../component/catogries";
import Footer from "../component/footer";
import HeroSection from "../component/Hero";
import Navber from "../component/nav";
import Newsletter from "../component/newsletter";
import Popular from "../component/popular";
import Special from "../component/speical";
import Testmonial from "../component/tesmonial";

const MainPage = ()=>{
    return (
        <>
        <Navber />
        <HeroSection />
        <Catogries />
        <Popular />
        <Special />
        <Benefites />
        <Testmonial />
        <Newsletter />
        <Footer />
        </>
    );
}
 export default MainPage;