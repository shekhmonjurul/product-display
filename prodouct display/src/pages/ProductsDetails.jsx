import { useEffect, useState } from "react";

export default function ProductsDetails() {
    const [products, setProducts] = useState([]); // filtered products
    const [mainProducts, setMainProducts] = useState([]); // all products
    const [activeTab, setActiveTab] = useState("Tabe1"); // default tab

    useEffect(() => {
        fetch("http://api.poxygenbd.com/api/products")
            .then((res) => res.json())
            .then((data) => {
                setMainProducts(data.data);

                // Show Tab 1 products by default
                const defaultProducts = data.data.filter(product => product.tabename === "Tabe1");
                setProducts(defaultProducts);
            });
    }, []);

    const handleTabe = (tab) => {
        setActiveTab(tab);

        const filtered = mainProducts.filter(product => product.tabename === tab);
        setProducts(filtered);
    };

    return (
        <>
            <h1>AB Seed Company</h1>

            <div>
                <button
                    onClick={() => handleTabe("Tabe1")}
                    className={activeTab === "Tabe1" ? "active-tab" : ""}
                >
                    Tab 1
                </button>

                <button
                    onClick={() => handleTabe("Tabe2")}
                    className={activeTab === "Tabe2" ? "active-tab" : ""}
                >
                    Tab 2
                </button>
            </div>

            <div>
                {
                    products.map((product, index) => (
                        <div className="card" key={index}>
                            <img
                                src={`http://api.poxygenbd.com/files/${product.imgname}`}
                                alt="Product Img"
                                width={"60%"}
                            />
                            <p>{product.description}</p>
                        </div>
                    ))
                }
            </div>
        </>
    );
}
