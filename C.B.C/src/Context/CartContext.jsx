import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

const CartContextProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [numOfItems, setNumOfItems] = useState(0);
    const [totalPrice, setTotalPrice] = useState(0);
    const { token } = useContext(AuthContext);

    // --- Helper functions for guest cart ---
    const getGuestCart = () => {
        try {
            const cart = JSON.parse(localStorage.getItem("guestCart")) || { products: [] };
            if (!Array.isArray(cart.products)) {
                console.warn("Invalid guestCart structure, resetting:", cart);
                localStorage.removeItem("guestCart");
                return { products: [] };
            }
            return cart;
        } catch (e) {
            console.error("Failed to parse guestCart:", e);
            localStorage.removeItem("guestCart");
            return { products: [] };
        }
    };

    const setGuestCart = (cart) => {
        localStorage.setItem("guestCart", JSON.stringify(cart));
    };

    const recalcGuestTotals = (guestCart) => {
        const totalCartPrice = (guestCart.products || [])
            .filter(i => i.totalPrice != null && !isNaN(i.totalPrice))
            .reduce((acc, i) => acc + Number(i.totalPrice), 0);
        const numOfItems = (guestCart.products || [])
            .filter(i => i.quantity != null && !isNaN(i.quantity))
            .reduce((acc, i) => acc + Number(i.quantity), 0);
        setTotalPrice(totalCartPrice);
        setNumOfItems(numOfItems);
    };

    // --- Fetch cart ---
    async function getCart() {
        try {
            if (token) {
                // USER MODE
                const { data } = await axios.get("http://localhost:8000/api/cart", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setProducts(data.cart.items || []);
                setTotalPrice(data.totalCartPrice || 0);
                setNumOfItems(data.numOfItems || 0);
            } else {
                // GUEST MODE
                const guestCart = getGuestCart();
                setProducts(guestCart.products || []);
                recalcGuestTotals(guestCart);
            }
        } catch (error) {
            console.log("Error fetching cart", error);
        }
    }

    // --- Add product ---
    async function addToCart(product) {
        if (token) {
            // USER MODE
            try {
                const { data } = await axios.post(
                    `http://localhost:8000/api/cart/add/${product.id}`,
                    {},
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                setProducts(data.cart.items);
                setTotalPrice(data.totalCartPrice);
                setNumOfItems(data.numOfItems);
                return data;
            } catch (error) {
                console.log("Error adding to cart", error);
            }
        } else {
            // GUEST MODE
            localStorage.setItem("guestCartModified", "true"); // Mark as changed
            const guestCart = getGuestCart();
            const existing = guestCart.products.find((p) => p.product_id === product.id);

            if (existing) {
                existing.quantity += 1;
                existing.totalPrice = existing.quantity * existing.unitPrice;
            } else {
                guestCart.products.push({
                    product_id: product.id,
                    quantity: 1,
                    name: product.name,
                    image: product.image,
                    unitPrice: product.price,
                    totalPrice: product.price
                });
            }
            setGuestCart(guestCart);
            setProducts([...guestCart.products]);
            recalcGuestTotals(guestCart);

            return {
                status: "success",
                message: "Product added to cart"
            };
        }
    }

    // --- Update quantity ---
    async function updateCount(itemId, newQuantity) {
        if (!token) {
            // GUEST MODE
            localStorage.setItem("guestCartModified", "true"); // Flag change
            const guestCart = getGuestCart();
            const item = guestCart.products.find((p) => p.product_id === itemId);
            if (!item) return;
            item.quantity = newQuantity;
            item.unitPrice = Number(item.unitPrice);
            item.totalPrice = Number(item.unitPrice * newQuantity);
            setGuestCart(guestCart);
            setProducts([...guestCart.products]);
            recalcGuestTotals(guestCart);
            return;
        }

        // USER MODE
        try {
            await axios.put(
                `http://localhost:8000/api/cart/update/${itemId}`,
                { quantity: newQuantity },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            await getCart();
        } catch (error) {
            console.log("Update error", error);
        }
    }

    // --- Remove item ---
    async function removeItem(itemId) {
        if (!token) {
            localStorage.setItem("guestCartModified", "true"); // Flag change
            const guestCart = getGuestCart();
            guestCart.products = guestCart.products.filter((p) => p.product_id !== itemId);
            setGuestCart(guestCart);
            setProducts([...guestCart.products]);
            recalcGuestTotals(guestCart);
            return;
        }

        try {
            await axios.delete(
                `http://localhost:8000/api/cart/delete/${itemId}`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            await getCart();
        } catch (error) {
            console.log("Remove error", error);
        }
    }

    // --- Clear guest cart ---
    const clearCart = async () => {
        try {
            if (token) {
                // ✅ USER MODE
                await axios.delete("http://localhost:8000/api/cart/deleteCart", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setProducts([]);
                setNumOfItems(0);
                setTotalPrice(0);

            } else {
                // ✅ GUEST MODE
localStorage.removeItem("guestCart");

                setProducts([]);
                setNumOfItems(0);
                setTotalPrice(0);
            }

        } catch (error) {
            console.log(error);
        }
    };

    // --- Merge cart after login ---
    async function mergeCart(userToken) {
        const guestCart = getGuestCart();
        const guestModified = localStorage.getItem("guestCartModified") === "true";
        console.log("mergeCart called. Guest cart:", guestCart, "Modified:", guestModified);

        if (!guestModified) {
            console.log("No guest cart modifications since logout, skipping merge");
            return;
        }

        if (!guestCart || !Array.isArray(guestCart.products) || guestCart.products.length === 0) {
            console.log("No guest cart to merge");
            localStorage.setItem("guestCartModified", "false");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:8000/api/cart/merge",
                {
                    products: guestCart.products.map(p => ({
                        product_id: p.product_id,
                        quantity: p.quantity
                    }))
                },
                { headers: { Authorization: `Bearer ${userToken || token}` } }
            );
            console.log("Merge API success:", response.data); // DEBUG

            localStorage.removeItem("guestCart");
            localStorage.setItem("guestCartModified", "false");
            await getCart();

        } catch (error) {
            console.error("Merge failed:", error.response?.data || error.message || error);
        }
    }

    // --- Save cart to local (on logout) ---
    async function saveCartToLocal() {
        if (!products.length) return;

        const guestCart = {
            products: products.map((item) => ({
                product_id: item.product?.id,
                name: item.product?.name,
                image: `http://localhost:8000/storage/${item.product?.image}`,
                unitPrice: item.product?.price,
                quantity: item.quantity,
                totalPrice: item.quantity * item.product?.price,
            })),
        };

        localStorage.setItem("guestCart", JSON.stringify(guestCart));
        localStorage.setItem("guestCartModified", "false"); // Reset on logout save
    }

    useEffect(() => {
        getCart();
    }, []); // initial load

    useEffect(() => {
        getCart();
    }, [token]); // login/logout

    // ✅ NEW: Stock helper functions
    const getAvailableStock = (item) => {
        return item.product?.quantity || 0;
    };

    const isStockSufficient = (item) => {
        const stock = getAvailableStock(item);
        const qty = item.quantity || 0;
        return stock >= qty;
    };

    const hasStockIssues = () => {
        return products.some(item => !isStockSufficient(item));
    };

    return (
        <CartContext.Provider
            value={{
                products,
                setProducts,
                numOfItems,
                setNumOfItems,
                totalPrice,
                setTotalPrice,
                addToCart,
                getCart,
                mergeCart,
                saveCartToLocal,
                updateCount,
                removeItem,
                clearCart,
                // ✅ NEW: Stock helpers
                getAvailableStock,
                isStockSufficient,
                hasStockIssues
            }}
        >
            {children}
        </CartContext.Provider>
    );
};


export default CartContextProvider;