import React from "react"
import './Home.css';
import Product from "./Product";
function Home() {
    return (
        <div>
            <div className="home">
                <div className="home__container">
                    <img src="https://www.bootstrapdash.com/blog/wp-content/uploads/2020/06/react-e-comm-template.jpg" alt="" className="home__image" />
                    <div className="home__row">
                        <Product
                            id="12345"
                            title='GLIVE (LABEL) Anti-theft Water-Resistant Cross body Bags With USB Charging Port Bag Phone, Water Bottle, Power Bank, Storage Bag (1Pcs)'
                            price={11.6}
                            ratting={5}
                            image='https://m.media-amazon.com/images/I/6108cUyBu1L._UL1500_.jpg'
                        />
                        <Product
                            id="12345"
                            title='FUR JADEN 15.6 Inch Smart Laptop Backpack Bag With USB Charging Port, Anti Theft Pocket and Accessories Organiser for Men Women Boys Girls'
                            price={151.6}
                            ratting={4}
                            image='https://m.media-amazon.com/images/I/81wsFwQmM+L._UL1500_.jpg'
                        />
                    </div>

                    <div className="home__row">
                        <Product
                            id="1235"
                            title='Lenovo IdeaPad Flex 5 Intel Core i5-1235U 14"(35.56cm) WUXGA IPS 2-in-1 Laptop (16GB/512GB SSD/Win 11/Office 2021/Backlit KB/Fingerprint/FHD Camera/Alexa/3 month Game Pass/Storm Grey/1.5Kg),82R70069IN'
                            price={121.6}
                            ratting={3}
                            image='https://m.media-amazon.com/images/I/61645hhNnoL._SX679_.jpg'
                        />
                        <Product
                            id="1245"
                            title='ASUS Vivobook 16X, AMD Ryzen 7 5800H, 16" (40.64 cm) WUXGA, Thin & Light Laptop (16GB/512GB SSD/Integrated Graphics/Windows 11/Office 2021/Backlit/Fingerprint/Silver/1.88 kg), M1603QA-MB742WS'
                            price={101.6}
                            ratting={5}
                            image='https://m.media-amazon.com/images/I/41lhOcA9HdL._SX300_SY300_QL70_FMwebp_.jpg'
                        />
                        <Product
                            id="1345"
                            title='ASUS TUF Gaming A15, 15.6-inch (39.62 cms) FHD 144Hz, AMD Ryzen 5 4600H, 4GB NVIDIA GeForce GTX 1650, Gaming Laptop (8GB/512GB SSD/Windows 11/Black/2.3 Kg), FA506IHRZ-HN111W'
                            price={31.6}
                            ratting={1}
                            image='https://m.media-amazon.com/images/I/91zVSkGGZbS._SX679_.jpg'
                        />
                    </div>

                    <div className="home__row1">
                        <Product
                            id="1234567"
                            title='Apple iPhone 14 (128 GB) - Starlight'
                            price={250000}
                            ratting={5}
                            image='https://m.media-amazon.com/images/I/618Bb+QzCmL._SX679_.jpg'
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Home;