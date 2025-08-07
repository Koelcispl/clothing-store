

import p1_img from '../assets/women1.webp'
import p2_img from '../assets/men1.webp'
import p3_img from '../assets/women2.webp'
import p4_img from '../assets/men2.webp'
import p5_img from '../assets/1.webp'
import p6_img from '../assets/2.webp'
import p7_img from '../assets/3.webp'
import p8_img from '../assets/4.webp'
import p9_img from '../assets/5.webp'
import p10_img from '../assets/6.webp'
import p11_img from '../assets/7.webp'
// import p12_img from '../assets/women6.webp'
// import p13_img from '../assets/men7.jfif'
// import p14_img from '../assets/8.webp'
// import p15_img from '../assets/men8.jpg'
// import p16_img from '../assets/women8.jfif'
// import p17_img from '../assets/p1.jpg'
// import p18_img from '../assets/p1.jpg'
// import p19_img from '../assets/p1.jpg'
// import p20_img from '../assets/p1.jpg'
import p21_img from '../assets/kid1.webp'
// import p22_img from '../assets/p1.jpg'
import p23_img from '../assets/kid2.webp'
// import p24_img from '../assets/p1.jpg'
import p25_img from '../assets/kid3.webp'
// import p26_img from '../assets/p1.jpg'
import p27_img from '../assets/kid4.webp'
// import p28_img from '../assets/p1.jpg'
import p29_img from '../assets/kid5.webp'

let all_product = [
    {
        id: 1,
        name: "Short Dress",
        category: "women",
        image: p1_img,
        new_price: 50.0,
        old_price: 80.5,
        description: "A stylish short dress perfect for casual outings or special occasions. Crafted with comfort and elegance to enhance your everyday look."
    },

    { id: 2, name: "Knitted Vest Top", category: "men", image:p2_img, new_price: 60.0, old_price: 90.5, description : "The Knitted Vest Top offers a cozy yet stylish layering option for any season. Crafted with soft, breathable fabric, it pairs perfectly with shirts or dresses for a trendy look." },
    { id: 3, name: "Peplum Top", category: "women", image:p3_img, new_price: 75.0, old_price: 120.0, description: "Flaunt your feminine charm with this elegant Peplum Top, designed to accentuate your waistline. Perfect for both casual outings and chic occasions." },
    { id: 4, name: "Jacket", category: "men", image: p4_img, new_price: 90.0, old_price: 140.0, description: "Elevate your style with this versatile jacket, crafted for comfort and durability. A must-have layer for any season and every occasion." },
    { id: 5, name: "T-Shirt", category: "men", image: p5_img, new_price: 45.0, old_price: 70.0, description: "Stay cool and casual with this classic t-shirt, made from soft, breathable fabric. Perfect for everyday wear and effortless layering." },
    { id: 6, name: "Dress", category: "women", image: p6_img, new_price: 85.0, old_price: 130.0, description: "Turn heads with this stylish dress, designed for comfort and elegance. Ideal for both day outings and evening events." },
    { id: 7, name: "Hoodie", category: "men", image: p7_img, new_price: 95.0, old_price: 150.0, description: "Stay cozy and stylish in this ultra-soft hoodie, perfect for all-day comfort. A timeless essential for your casual wardrobe." },
    { id: 8, name: "Leggings", category: "women", image: p8_img, new_price: 55.0, old_price: 100.0, description: "Move freely in these high-stretch leggings, designed for comfort and performance. Perfect for workouts, lounging, or everyday wear." },
    { id: 9, name: "Shirt", category: "men", image: p9_img, new_price: 70.0, old_price: 110.0, description: "Step up your style with this classic shirt, tailored for a sharp and polished look. Ideal for both workdays and weekend outings." },
    { id: 10, name: "Jumpsuit", category: "women", image: p10_img, new_price: 88.0, old_price: 135.0, description: "Make a statement with this chic jumpsuit, combining style and comfort in one piece. Perfect for effortless day-to-night dressing." },
    { id: 11, name: "Sweater", category: "men", image: p11_img, new_price: 92.0, old_price: 145.0, description: "Wrap yourself in warmth with this cozy sweater, crafted for comfort and style. A perfect layering piece for chilly days." },
    // // { id: 12, name: "Gown", category: "women", image: p12_img, new_price: 99.0, old_price: 160.0 },
    // { id: 13, name: "Shorts", category: "men", image: p13_img, new_price: 40.0, old_price: 65.0 },
    // { id: 14, name: "Top", category: "women", image: p14_img, new_price: 52.0, old_price: 85.0 },
    // { id: 15, name: "Kurta", category: "men", image: p15_img, new_price: 78.0, old_price: 115.0 },
    // { id: 16, name: "Skirt", category: "women", image:p16_img, new_price: 73.0, old_price: 110.0 },

    { id: 12, name: "Fleece Cozie", category: "kids", image: p21_img, new_price: 85.0, old_price: 140.0, description: "Snuggle up in this ultra-soft fleece cozie, designed to keep you warm and comfy all day. Perfect for lounging or layering on cold days." },
   
    { id: 13, name: "Abstract Dress", category: "kids", image:p23_img , new_price: 88.0, old_price: 130.0, description: "Stand out in style with this abstract dress, featuring bold patterns and a modern silhouette. A perfect pick for making a fashionable statement." },
    
    { id: 14, name: "Black Tshirt", category: "kids", image:p25_img , new_price: 76.0, old_price: 120.0, description: "Keep it classic with this sleek black t-shirt, a wardrobe staple for effortless style. Made from soft, breathable fabric for all-day comfort." },
    { id: 15, name: "Oversized Shirt", category: "kids", image: p27_img, new_price: 49.0, old_price: 80.0, description: "Embrace relaxed style with this oversized shirt, offering a laid-back yet chic look. Perfect for layering or wearing solo for effortless flair." },
   
    { id: 16, name: "Schiffli Top", category: "kids", image:p29_img, new_price: 98.0, old_price: 160.0, description: "Add a touch of elegance with this Schiffli top, featuring intricate embroidery and delicate detailing. Perfect for elevating your everyday look." },
    
]

export default all_product;