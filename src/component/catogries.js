import { useState } from 'react';
import '../styles/cat.css'
import Button from './button';
const Catogries = ()=>{
      const categories = [
      // 👕 Men’s Categories
    "Men’s T-Shirts",
    "Men’s Shirts",
    "Men’s Pants",
    "Men’s Jeans",
    "Men’s Shorts",
    "Men’s Jackets",
    "Men’s Coats",
    "Men’s Suits",
    "Men’s Hoodies",
    "Men’s Sweatshirts",
    "Men’s Shoes",
    "Men’s Accessories",
    "Men’s Belts",
    "Men’s Watches",
    "Men’s Underwear",

    // 👗 Women’s Categories
    "Women’s Dresses",
    "Women’s Blouses",
    "Women’s Tops",
    "Women’s Skirts",
    "Women’s Pants",
    "Women’s Jeans",
    "Women’s Jumpsuits",
    "Women’s Jackets",
    "Women’s Coats",
    "Women’s Cardigans",
    "Women’s Lingerie",
    "Women’s Pajamas",
    "Women’s Shoes",
    "Women’s Bags",
    "Women’s Jewelry",
    "Women’s Accessories",

    // 👧 Kids & Baby
    "Boys’ Clothing",
    "Girls’ Clothing",
    "Baby Boys’ Clothing",
    "Baby Girls’ Clothing",
    "Kids’ Shoes",
    "Baby Accessories",

    // 🧘‍♀️ Sportswear
    "Activewear",
    "Yoga Pants",
    "Sports Bras",
    "Running Shorts",
    "Training Tops",
    "Gym Hoodies",
    "Tracksuits",

    // 🧥 Outerwear
    "Winter Jackets",
    "Raincoats",
    "Vests",
    "Denim Jackets",
    "Bomber Jackets",

    // 🧣 Accessories
    "Hats",
    "Scarves",
    "Gloves",
    "Socks",
    "Ties",
    "Belts",
    "Sunglasses",

    // 👞 Footwear
    "Sneakers",
    "Boots",
    "Heels",
    "Sandals",
    "Flats",
    "Loafers",
  ];

  const categoriesImages ={
    "Men’s T-Shirts":['/images/T-Shirt-1.webp','/images/T-Shirt-2.webp','/images/T-Shirt-3.webp','/images/T-Shirt-4.webp','/images/T-Shirt-5.webp','/images/T-Shirt-6.webp'],
    "Men’s Shirts":["/images/Shirt-1.webp","/images/Shirt-2.webp","/images/Shirt-3.webp","/images/Shirt-4.webp","/images/Shirt-5.webp","/images/Shirt-6.webp"],
    "Men’s Pants":["/images/Pants-1.webp","/images/Pants-2.webp","/images/Pants-3.webp","/images/Pants-4.webp","/images/Pants-5.webp","/images/Pants-6.webp"],
    "Men’s Jeans":["/images/Jeans-1.webp","/images/Jeans-2.webp","/images/Jeans-3.webp","/images/Jeans-4.webp","/images/Jeans-5.webp","/images/Jeans-6.webp"]
}
// 
   const [searchText, setSearchText] = useState("");
   const [selectedCategory, setSelectedCategory] = useState(null);
//    
   const filteredCategories  = categories.filter(cat=>cat.toLowerCase().includes(searchText))

    const imagesToShow = selectedCategory 
    ? categoriesImages[selectedCategory] || ['/images/fashion_back.avif'] 
    :categoriesImages['Men’s T-Shirts'] ;
    return (
        <>
            <div className="cat my-5 animate__animated animate__slideInLeft">
                <div className="container text-center">
                    <h2>Explore by category</h2>
                    <div className="row d-flex align-items-stretch">
                        <div className="col-md-4">
                            <div className="sidebar position-relative h-100 p-3">
                                <div className="search-box position-relative">
                                    <input type="text" className='w-100 p-1 px-4 rounded' id="searchInput" placeholder=" Search" value={searchText} onChange={(e) => setSearchText(e.target.value)}/>
                                    <i className="fa-solid fa-magnifying-glass position-absolute top-50 start-0 translate-middle-y ms-2 "></i>
                                </div>

                                <div className="category-list text-start mb-3" id="categoryList">
                                     {filteredCategories.map((cat, index) => (
                                        <div key={index} 
                                        className={`category-item py-2 ${selectedCategory === cat ? 'active' : ''}`}
                                            onClick={()=> setSelectedCategory(cat)}
                                            style={{cursor:'pointer'}}
                                        >
                                            {cat}
                                        </div>
                                     ))}
                                </div>

                                <Button 
                                text={"All Categories →"}
                                onClick={()=>{}}
                                className='btn btn-all position-absolute bottom-0 start-50 translate-middle-x mt-1'
                                />
                            </div>
                        </div>
                        <div className="col-md-8  items" >
                            <div className="row  mx-auto h-100 p-3 ">
                                {imagesToShow.map((img, idx)=>(
                                    <div key={idx} className="col-md-6 my-2 item">
                                        <img src={img} className="img-fluid fixed-size rounded" />
                                    </div>
                                ))}
                               
                            </div>
                        </div>
                        
                    </div>
                </div>
            </div>
        </>
    );
}
export default Catogries