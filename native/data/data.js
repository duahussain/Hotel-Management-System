const data = [
    {
        src: "https://cf.bstatic.com/xdata/images/hotel/max1280x900/310893765.jpg?k=bff2407e792f4188e27e15c5c1d45c884e0bb3d5ead6dbac87f884f0838ce67d&o=&hp=1",
        title: "Oceanfront Luxury Suite",
        previewimgs: [
            "https://cf.bstatic.com/xdata/images/hotel/max1280x900/310893765.jpg?k=bff2407e792f4188e27e15c5c1d45c884e0bb3d5ead6dbac87f884f0838ce67d&o=&hp=1",
            "https://cf.bstatic.com/xdata/images/hotel/max1280x900/310893795.jpg?k=e9febf11d7a908ff30976ae49a35a8ce8272f76a82c8484c2d0b4e12b4ea6fb4&o=&hp=1",
            "https://cf.bstatic.com/xdata/images/hotel/max1280x900/310893768.jpg?k=0865967f7e28c017b3deb58ea20c9bdbb5f8e0726882f71e4f66a2604fa4a0c1&o=&hp=1"
        ],
        roomno: "101",
        booking: "Booked", // Room status
        stars: { rating: 4.5, star: 5 },
        description: "This stunning suite with panoramic ocean views and elegant decor. Equipped with premium amenities, it's perfect for both work and relaxation.",
        price: "$550 per night",
        reviews: [
            { author: "Alice", rating: 4, text: "The view was amazing, and the room was very comfortable." },
            { author: "Bob", rating: 5, text: "Good stay, but could use more space." }
        ],
        features: [
            "1 Queen Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/miso/Hosting-622226000152517148/original/6576d74f-97c9-4491-a90a-b3d53252f4da.jpeg?im_w=720&im_format=avif",
        title: "Modern Suite",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/miso/Hosting-622226000152517148/original/6576d74f-97c9-4491-a90a-b3d53252f4da.jpeg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-53893913/original/6da78ce0-6a40-4183-a5df-984c8e5cc1fe.jpeg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-53893913/original/08afc712-ee3b-4b05-af77-911f26aabffa.jpeg?im_w=720&im_format=avif"
        ],
        roomno: "102",
        booking: "Available", // Room status
        stars: { rating: 4.1, star: 4 },
        description: "This stylish suite offers incredible views of the city skyline and all the modern amenities you need for a comfortable stay.",
        price: "$500 per night",
        reviews: [
            { author: "Charlie", rating: 3, text: "Absolutely loved it! A great experience." },
            { author: "David", rating: 4, text: "Loved the city view and the spacious room!" }
        ],
        features: [
            "1 Queen Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
            "City View",
            "Flat-Screen TV",
            "Desk"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/bc818b8e-186e-4319-b908-79b57a6c53e7.jpg?im_w=1200&im_format=avif",
        title: "Luxury Room",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/bc818b8e-186e-4319-b908-79b57a6c53e7.jpg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/airflow/Hosting-22672648/original/a7255f7b-a821-4803-9011-d6c3b81b7875.jpg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/airflow/Hosting-22672648/original/097949d3-b949-4898-91da-c949b6781c03.jpg?im_w=720&im_format=avif"
        ],
        roomno: "103",
        booking: "Available", // Room status
        stars: { rating: 4.4, star: 3 },
        description: "Enjoy ultimate comfort in our Luxury Room, featuring a plush king-size bed, elegant furnishings, and premium amenities. Perfect for both relaxation and work, this spacious room offers a modern design and a luxurious bathroom.",
        price: "$450 per night",
        reviews: [
            { author: "John", rating: 4, text: "Wonderful escape, peaceful and scenic."},
            { author: "Peter", rating: 3, text: "Great stay, though the air conditioning could be cooler. Otherwise, perfect!"}
        ],
        features: [
            "1 King-Size Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
            "Flat-Screen TV",
            "Room Service"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/miso/Hosting-573203955359080727/original/5a807e70-d79e-4cfc-876c-b67c748d3a1c.jpeg?im_w=1200&im_format=avif",
        title: "Premium Suite",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/miso/Hosting-573203955359080727/original/5a807e70-d79e-4cfc-876c-b67c748d3a1c.jpeg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-573203955359080727/original/b4a9bbcf-5d49-43cf-a96d-42eb4fb77a02.jpeg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-573203955359080727/original/8c4f81fd-6ff3-46c4-b0b3-a3d4ee220194.jpeg?im_w=720&im_format=avif"
        ],
        roomno: "104",
        booking: "Booked", // Room status
        stars: { rating: 3.7, star: 4.8 },
        description: "Experience ultimate comfort in our Premium Suite, featuring a king-size bed, luxury bathroom, and modern amenities for both relaxation and productivity.",
        price: "$400 per night",
        reviews: [
            { author: "Samantha", rating: 5, text: "Amazing stay! Comfortable bed, stunning view, and excellent service" },
            { author: "James", rating: 3, text: "Luxurious suite, just wish the air conditioning was cooler. Highly recommend!" }
        ],
        features: [
            "1 Queen Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/miso/Hosting-1252482248324684284/original/52069711-ad23-490c-a93e-441f57407f02.jpeg?im_w=720&im_format=avif",
        title: "Deluxe Suite",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/miso/Hosting-1252482248324684284/original/52069711-ad23-490c-a93e-441f57407f02.jpeg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-51167184/original/778bfa6a-5b20-4740-8d02-2d622fd3dea9.jpeg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTI1MjQ4MjI0ODMyNDY4NDI4NA%3D%3D/original/3c9f4b5f-1116-4f0b-b3da-c403d00c802f.jpeg?im_w=720&im_format=avif"
        ],
        roomno: "105",
        booking: "Booked", // Room status
        stars: { rating: 5, star: 4.5 },
        description: "Enjoy refined elegance in our Deluxe Suite, featuring a plush king-size bed, modern bathroom with luxury amenities, and a separate sitting area for ultimate comfort.",
        price: "$450 per night",
        reviews: [
            { author: "Alice", rating: 5, text: "Beautiful suite, spacious and very comfortable!" },
            { author: "Bob", rating: 5, text: "Luxurious stay, everything was perfect!" }
        ],
        features: [
            "1 king Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
            "Smart TV",
            "Separate Living Area",
            "Coffee Maker"

            
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/miso/Hosting-30267427/original/e3a28c57-2a58-4513-a0a5-96071843bea7.jpeg?im_w=720&im_format=avif",
        title: "Executive Suite",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/miso/Hosting-30267427/original/e3a28c57-2a58-4513-a0a5-96071843bea7.jpeg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-30267427/original/c99e02b0-30e2-4e6c-9b45-8d66a906b925.jpeg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-30267427/original/d33c7bd7-7e95-4a2d-a91a-12a383006d28.jpeg?im_w=720&im_format=avif"
        ],
        roomno: "106",
        booking: "Available", // Room status
        stars: { rating: 3.5, star: 4 },
        description: "Our Executive Suite offers a king-size bed, spacious work area, and luxury bathroom, ideal for both work and relaxation.",
        price: "$350 per night",
        reviews: [
            { author: "Kiren", rating: 4, text: "Perfect for business trips, very comfortable and quiet." },
            { author: "Brady", rating: 4, text: "Great suite, but a bit noisy outside. Otherwise, fantastic" }
        ],
        features: [
            "1 Queen Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
            "Living Area",
            "Kitchen",
            "Work Desk"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/miso/Hosting-1005570019047903540/original/9017bf13-a1e9-46d9-b3b6-9998d35b3e04.jpeg?im_w=720&im_format=avif",
        title: "Signature Room",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/miso/Hosting-1005570019047903540/original/9017bf13-a1e9-46d9-b3b6-9998d35b3e04.jpeg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-1005570019047903540/original/8aa23795-b34b-42ef-bda4-d9a4c6bad564.jpeg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-1005570019047903540/original/686cd76c-b786-4fa8-81a7-d4e75c7636cc.jpeg?im_w=1200&im_format=avif"
        ],
        roomno: "107",
        booking: "Booked", // Room status
        stars: { rating: 3.5, star: 3 },
        description: "Experience elegance and comfort in our Signature Room, featuring modern decor, a king-size bed, and luxury amenities for an unforgettable stay.",
        price: "$300 per night",
        reviews: [
            { author: "Isabella", rating: 3, text: "Exceeds expectations, stylish and comfortable!" },
            { author: "Ella", rating: 4, text: "Great room, though could use brighter lighting." }
        ],
        features: [
            "1 Queen Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
            "Sea View"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/a3932ccb-a60d-42e0-ba10-c05002d442a4.jpg?im_w=1200&im_format=avif",
        title: "Luxurious Room",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/a3932ccb-a60d-42e0-ba10-c05002d442a4.jpg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/d9b7ede0-8f5d-425c-a82d-55c16c07a981.jpg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/c21bc75f-2564-4df6-aba7-39524ab19660.jpg?im_w=1440&im_format=avif"
        ],
        roomno: "108",
        booking: "Available", // Room status
        stars: { rating: 3.7, star: 4.6 },
        description: "Experience unparalleled comfort and elegance in our Luxurious Room, featuring a king-size bed, premium amenities, and sophisticated decor for an extraordinary stay.",
        price: "$280 per night",
        reviews: [
            { author: "Sophia ", rating: 3, text: "Perfect for a relaxing and luxurious getaway!" },
            { author: "James", rating: 5, text: "Great room, though the view could be improved!" }
        ],
        features: [
            "1 King Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/19145260/5b9855ca_original.jpg?im_w=1200&im_format=avif",
        title: "Majestic Room",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/19145260/5b9855ca_original.jpg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/19144729/1a1727a8_original.jpg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/19145331/22cc2d5c_original.jpg?im_w=720&im_format=avif"
        ],
        roomno: "109",
        booking: "Booked", // Room status
        stars: { rating: 3.0, star: 3 },
        description: "Experience grandeur in our Majestic Room, featuring a king-size bed, elegant decor, and luxurious amenities for an unforgettable stay.",
        price: "$300 per night",
        reviews: [
            { author: "Olivia", rating: 4, text: "Stunning room, spacious and incredibly comfortable!" },
            { author: "Ethan", rating: 3, text: "Luxurious, though lighting could be brighter. Fantastic stay!" }
        ],
        features: [
            "1 King Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/miso/Hosting-42499896/original/5e97ce81-8e9c-4463-bcc5-f46e82f64bc5.jpeg?im_w=1200&im_format=avif",
        title: "Grand Suite",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/miso/Hosting-42499896/original/5e97ce81-8e9c-4463-bcc5-f46e82f64bc5.jpeg?im_w=1200&im_format=avif",
                        "https://a0.muscache.com/im/pictures/miso/Hosting-42499896/original/295c29f9-17c2-485f-af88-4d031927ba24.jpeg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-42499896/original/db5b566e-622e-4bf3-b9d8-0caf5e6b17c7.jpeg?im_w=720&im_format=avif"

           
        ],
        roomno: "110",
        booking: "Available", // Room status
        stars: { rating: 4, star: 4.7 },
        description: "Experience ultimate luxury in our Grand Suite, featuring a king-size bed, spacious living area, and premium amenities for an unforgettable stay.",
        price: "$400 per night",
        reviews: [
            { author: "Aliza", rating: 5, text: "Absolutely stunning suite! Spacious and luxurious." },
            { author: "Elan", rating: 3, text: "Incredible room, but could use a bit more lighting. Still, an amazing stay!" }
        ],
        features: [
            "1 King Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
            "Kitchen"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/airflow/Hosting-19677852/original/e296d4e8-8168-407b-a672-d569768d43e9.jpg?im_w=720&im_format=avif",
        title: "Prestige Room",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/airflow/Hosting-19677852/original/e296d4e8-8168-407b-a672-d569768d43e9.jpg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/airflow/Hosting-19677852/original/4ac058e2-c535-45fc-b920-0b69b999ff1a.jpg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/airflow/Hosting-19677852/original/db2c342b-1504-458c-8ae0-c9373d213006.jpg?im_w=1440&im_format=avif"
        ],
        roomno: "111",
        booking: "Booked", // Room status
        stars: { rating: 4.2, star: 3.9 },
        description: "Indulge in a sophisticated experience in our Prestige Room, featuring a king-size bed, elegant decor, and all the luxury amenities you need.",
        price: "$370 per night",
        reviews: [
            { author: "Holmes", rating: 5, text: "Excellent place to relax, peaceful and calming." },
            { author: "Fendy", rating: 3, text: " Great experience, though the A/C could have been cooler." }
        ],
        features: [
            "1 King-Size Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
            "Flat-Screen TV"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/7519dbda-a85d-4f83-8c8b-114bc3ed0a26.jpg?im_w=720&im_format=avif",
        title: "Classic Luxury Room",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/6e48fc60-faa2-4ce0-b037-dbea2c9f2c93.jpg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/7519dbda-a85d-4f83-8c8b-114bc3ed0a26.jpg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/89f695f8-9664-4046-9999-46da484aaf41.jpg?im_w=720&im_format=avif"
        ],
        roomno: "112",
        booking: "Booked", // Room status
        stars: { rating: 5, star: 4 },
        description: "Embrace comfort and luxury in this Classic Luxury Room featuring a king-size bed, an elegant bathroom, and premium amenities to cater to all your needs.",
        price: "$400 per night",
        reviews: [
            { author: "Alice", rating: 4, text: "Beautiful and peaceful." },
            { author: "John", rating: 5, text: "Good stay, but could use more space." }
        ],
        features: [
            "1 King-Size Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/miso/Hosting-610446726662917899/original/00b58f2d-beae-44fc-9731-2b3ff8e6e72e.jpeg?im_w=1200&im_format=avif",
        title: "Luxe Room",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/miso/Hosting-610446726662917899/original/00b58f2d-beae-44fc-9731-2b3ff8e6e72e.jpeg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-610446726662917899/original/f93d2b72-98eb-4de8-94c3-dbc639460617.jpeg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-610446726662917899/original/1ef5ab84-684d-4d64-9d5c-f964a5e50aeb.jpeg?im_w=1440&im_format=avif"
        ],
        roomno: "113",
        booking: "Available", // Room status
        stars: { rating: 4.6, star: 4 },
        description: "A luxurious room with a king-size bed, high-end furnishings, and premium amenities, perfect for both business and leisure.",
        price: "$340 per night",
        reviews: [
            { author: "Gotham", rating: 4, text: "A great place to relax." },
            { author: "Brice", rating: 4, text: "Such a peaceful retreat, perfect for unwinding." }
        ],
        features: [
            "1 King Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
            "Work Desk"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/airflow/Hosting-36382152/original/139e01fd-f450-4df5-88bf-2d0208b40bc2.jpg?im_w=720&im_format=avif",
        title: "Signature King Room",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/airflow/Hosting-36382152/original/139e01fd-f450-4df5-88bf-2d0208b40bc2.jpg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/dab80d9f-56ab-46f6-ae24-fd32754127ab.jpg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/airflow/Hosting-36382152/original/95ca525e-d143-4b44-805a-0cf38c40d19f.jpg?im_w=720&im_format=avif"
        ],
        roomno: "114",
        booking: "Booked", // Room status
        stars: { rating: 3.5, star: 4.8 },
        description: "This Signature King Room features luxurious furnishings, a king-size bed, and a modern bathroom, designed to provide maximum comfort and relaxation.",
        price: "$400 per night",
        reviews: [
            { author: "Aliza", rating: 4, text: "Great room, very comfortable!" },
            { author: "Bob", rating: 5, text: "A perfect place for a peaceful escape. The room was perfect for relaxation." }
        ],
        features: [
            "1 King Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
            "Living Room"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/miso/Hosting-1252482248324684284/original/52069711-ad23-490c-a93e-441f57407f02.jpeg?im_w=1200&im_format=avif",
        title: "Master Suite",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/miso/Hosting-1252482248324684284/original/52069711-ad23-490c-a93e-441f57407f02.jpeg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTI1MjQ4MjI0ODMyNDY4NDI4NA%3D%3D/original/9e791760-0127-40b5-acca-c4ceb070a842.jpeg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTI1MjQ4MjI0ODMyNDY4NDI4NA%3D%3D/original/3c9f4b5f-1116-4f0b-b3da-c403d00c802f.jpeg?im_w=720&im_format=avif"
        ],
        roomno: "115",
        booking: "Available", // Room status
        stars: { rating: 4.5, star: 4.1 },
        description: "The largest suite in the property, featuring an expansive layout with a spacious living room, bedroom, and a luxurious bathroom. It's designed for ultimate comfort and relaxation.",
        price: "$450 per night",
        reviews: [
            { author: "Katherine", rating: 4, text: "The room was very luxurious and peaceful. I would stay again" },
            { author: "Daniel", rating: 4, text: "Beautiful room, everything was as expected. Relaxing and comfortable." }
        ],
        features: [
            "1 King Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
            "Balcony"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/airflow/Hosting-53301211/original/554ccbd2-eaec-4402-8fb5-5154cc929239.jpg?im_w=1200&im_format=avif",
        title: "Regal Suite ",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/airflow/Hosting-53301211/original/c0f2380b-1e59-4b9f-965f-5d0e3b2383e4.jpg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/airflow/Hosting-53301211/original/6b51ec4a-d66c-46d2-bc4f-b19330e4e85d.jpg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/airflow/Hosting-53301211/original/a372f5d1-3162-41a6-a4f7-3432425eea88.jpg?im_w=720&im_format=avif"
        ],
        roomno: "116",
        booking: "Available", // Room status
        stars: { rating: 3.9, star: 4 },
        description: "This suite combines classic luxury with a royal ambiance. Featuring exquisite furniture, elegant decor, and spacious areas, the Regal Suite is perfect for those seeking grandeur and refinement.",
        price: "$300 per night",
        reviews: [
            { author: "Alice", rating: 4, text: "One of the best stays I've had! Comfortable, peaceful, and beautiful." },
            { author: "Brian", rating: 3, text: "Nice place, but the air conditioning needs some improvement." }
        ],
        features: [
            "1 King Beds",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning",
            "Living Room"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/miso/Hosting-48144489/original/5c9257fc-d09b-45f6-b5e8-3afa9cfe25f8.jpeg?im_w=1200&im_format=avif",
        title: "Deluxe Suite",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/miso/Hosting-48144489/original/5c9257fc-d09b-45f6-b5e8-3afa9cfe25f8.jpeg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-48144489/original/886343f3-cf85-42e4-a399-37e59b704745.jpeg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/c548f987-1da5-42c5-a68d-46310c0643f4.jpg?im_w=720&im_format=avif",
        ],
        roomno: "117",
        booking: "Booked", // Room status
        stars: { rating: 4.5, star: 4 },
        description: "An elevated suite offering enhanced luxury, with upgraded decor, more spacious living areas, and premium amenities. It’s perfect for guests looking for a more luxurious stay.",
        price: "$250 per night",
        reviews: [
            { author: "Kiran", rating: 4, text: "The room was very luxurious and peaceful. I would stay again." },
            { author: "Nike", rating: 3, text: "Good stay, Enjoyed a lot" }
        ],
        features: [
            "1 King Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/miso/Hosting-742487791232379600/original/78b72748-1365-440f-9926-39507446c1c7.jpeg?im_w=1440&im_format=avif",
        title: "Luxury Suite",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/miso/Hosting-742487791232379600/original/260ade45-da37-4d2f-acf9-1d876a9b8307.jpeg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-742487791232379600/original/78b72748-1365-440f-9926-39507446c1c7.jpeg?im_w=1440&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-742487791232379600/original/ace9e5ee-e989-4573-a73e-57cf516db695.jpeg?im_w=1200&im_format=avif"
        ],
        roomno: "118",
        booking: "Available", // Room status
        stars: { rating: 3.9, star: 3 },
        description: "This luxurious room is designed for comfort, with a beautiful view and top-notch amenities. Ideal for business trips or leisure stays.",
        price: "$420 per night",
        reviews: [
            { author: "Herry", rating: 3, text: "Wonderful ambiance and perfect for a relaxing getaway." },
            { author: "Liam", rating: 4, text: "Good stay, but could use more space." }
        ],
        features: [
            "1 King Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/miso/Hosting-626009104160240315/original/f1ae75ca-0b94-4158-b1e9-1189758ee91a.jpeg?im_w=1200&im_format=avif",
        title: "Grand Suite ",
        previewimgs: [
             "https://a0.muscache.com/im/pictures/miso/Hosting-626009104160240315/original/f1ae75ca-0b94-4158-b1e9-1189758ee91a.jpeg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-626009104160240315/original/16be6447-8b91-4234-89d2-0b0b9df33399.jpeg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/miso/Hosting-626009104160240315/original/5e3cb42c-f7d1-408f-a6d5-974c2c40b09d.jpeg?im_w=720&im_format=avif"
        
        ],
        roomno: "119",
        booking: "Booked", // Room status
        stars: { rating: 4.1, star: 4 },
        description: "A spacious and lavish suite with a large living room, separate dining area, and a luxurious bedroom. It’s designed for those who want expansive space and a high level of comfort during their stay.",
        price: "$300 per night",
        reviews: [
            { author: "Lennah", rating: 5, text: "Great room, very comfortable!" },
            { author: "Ilam", rating: 3, text: "The room exceeded my expectations. Very peaceful and well-appointed." }
        ],
        features: [
            "1 King Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning"
        ],
        bookedRooms: {} // To store booked room details
    },
    {
        src: "https://a0.muscache.com/im/pictures/d5967026-a5ba-4c39-b722-0ef56114ad06.jpg?im_w=1200&im_format=avif",
        title: "Signature Suite",
        previewimgs: [
            "https://a0.muscache.com/im/pictures/d5967026-a5ba-4c39-b722-0ef56114ad06.jpg?im_w=1200&im_format=avif",
            "https://a0.muscache.com/im/pictures/39f1e181-aaa6-4795-bb79-cff90d9cc581.jpg?im_w=720&im_format=avif",
            "https://a0.muscache.com/im/pictures/25c0db81-8002-4434-b413-adbbb4bd2c06.jpg?im_w=720&im_format=avif"
        ],
        roomno: "120",
        booking: "Booked", // Room status
        stars: { rating: 3.5, star: 5 },
        description: "A unique, one-of-a-kind suite with distinctive decor and personalized design elements. This suite stands out with its special touches and luxury features, offering a memorable stay.",
        price: "$250 per night",
        reviews: [
            { author: "Steve", rating: 4, text: "A truly luxurious experience. I loved every moment of my stay." },
            { author: "Hailey", rating: 3, text: "Wonderful experience! A great place to relax and recharge." }
        ],
        features: [
            "1 King Bed",
            "1 Bathroom",
            "Free WiFi",
            "Air Conditioning"
        ],
        bookedRooms: {} // To store booked room details
    },
];
// const bookedRooms = []
// localStorage.setItem('data', JSON.stringify(data));
// data.push(4);
// localStorage.setItem('data', JSON.stringify(data));
const retrievedArray = JSON.parse(localStorage.getItem('data'));
console.log(retrievedArray);
// const bookedRooms = []