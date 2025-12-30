import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

const PROJECT_ID = "market-6ddac";
const COLLECTION = "products";

const FIRESTORE_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/${COLLECTION}`;

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchProducts = async () => {
        setLoading(true);

        try {
            const response = await axios.get(FIRESTORE_URL);
            const docs = response.data.documents || [];

            const formattedProducts = docs.map((doc) => {
                const f = doc.fields || {};

                return {
                    id: doc.name.split("/").pop(),
                    title: f.title?.stringValue || "",
                    description: f.description?.stringValue || "",
                    price: Number(f.price?.integerValue || 0),
                    imageUrl: f.imageUrl?.stringValue || "",
                    stock: Number(f.stock?.integerValue || 0),
                    category: f.category?.stringValue || "",
                };
            });

            setProducts(formattedProducts);
        } catch (error) {
            console.log("Firestore fetch error:", error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);
    return (
        <ProductContext.Provider value={{ products, loading }}>
            {children}
        </ProductContext.Provider>
    );
};
