import { createContext, useContext, useEffect, useState, useCallback } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";
import { toast } from "react-hot-toast";

export const WishlistContext = createContext();

const WishlistContextProvider = ({ children }) => {
    const { token } = useContext(AuthContext);
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isInitialized, setIsInitialized] = useState(false);

    // Helper: Get full product by ID
    const getProduct = useCallback(async (productId) => {
        try {
            const { data } = await axios.get(`http://localhost:8000/api/product/${productId}`);

            // ✅ normalize ALL possible shapes
            const product = data.product || data.data || data;

            return product;

        } catch (err) {
            console.error(`Product fetch error for ${productId}:`, err);
            return null;
        }
    }, []);

    // Load guest wishlist IDs
    const loadGuestWishlist = () => {
        try {
            const stored = localStorage.getItem("guest_wishlist");
            return stored ? JSON.parse(stored) : [];
        } catch (err) {
            console.error("LocalStorage parse error:", err);
            return [];
        }
    };

    // Save guest wishlist IDs
    const saveGuestWishlist = (ids) => {
        try {
            localStorage.setItem("guest_wishlist", JSON.stringify(ids));
        } catch (err) {
            console.error("LocalStorage save error:", err);
        }
    };

    // Check if product ID in wishlist
    const isInWishlist = useCallback((productId) => {
        return wishlist.some(item => item.id === productId);
    }, [wishlist]);

    // Fetch wishlist (auth: API objects, guest: IDs → products)
    const fetchWishlist = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            let items = [];

            if (token) {
                const { data } = await axios.get("http://localhost:8000/api/wishlists", {
                    headers: { Authorization: `Bearer ${token}` },
                });

                items = data.wishlistItems || data.wishlists || data.data || [];
                items = items.map(item => item.product || item).filter(Boolean);

            } else {
                const guestIds = loadGuestWishlist();

                for (const id of guestIds) {
                    const product = await getProduct(id);
                    if (product) items.push(product);
                }
            }

            setWishlist(items);

        } catch (err) {
            setError("Failed to load wishlist");
        } finally {
            setLoading(false);
            setIsInitialized(true); // ✅ important
        }
    }, [token, getProduct]);

    // Add full product to wishlist
    const addToWishlist = useCallback(async (product) => {
        if (isInWishlist(product.id)) return;

        setLoading(true);

        try {
            let newItem = product;

            if (token) {
                await axios.post(
                    `http://localhost:8000/api/wishlist/add/${product.id}`,
                    {},
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                // ALWAYS fetch full product
                const fullProduct = await getProduct(product.id);
                newItem = fullProduct || product;

            } else {
                const guestIds = loadGuestWishlist();
                saveGuestWishlist([...guestIds, product.id]);
            }

            setWishlist(prev => {
                if (prev.some(item => item.id === newItem.id)) return prev;
                return [...prev, newItem];
            });

            toast.success("Added to wishlist");

        } catch (err) {
            console.error("Add to wishlist error:", err);
            toast.error("Failed to add to wishlist");
        } finally {
            setLoading(false);
        }
    }, [token, isInWishlist, getProduct]);

    // Remove from wishlist by ID
    const removeFromWishlist = useCallback(async (productId) => {
        setLoading(true);
        try {
            if (token) {
                await axios.delete(
                    `http://localhost:8000/api/wishlist/delete/${productId}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
            } else {
                let guestIds = loadGuestWishlist();
                guestIds = guestIds.filter(id => id !== productId);
                saveGuestWishlist(guestIds);
            }
            setWishlist(prev => prev.filter(item => item.id !== productId));
            toast.success("Removed from wishlist");
        } catch (err) {
            console.error("Remove from wishlist error:", err);
            toast.error("Failed to remove from wishlist");
        } finally {
            setLoading(false);
        }
    }, [token]);

    // Toggle by ID (fetch product if needed)
    const toggleWishlist = useCallback(async (productId) => {
        if (isInWishlist(productId)) {
            await removeFromWishlist(productId);
        } else {
            const product = await getProduct(productId);
            if (product) {
                await addToWishlist(product);
            }
        }
    }, [isInWishlist, removeFromWishlist, addToWishlist, getProduct]);

    // Merge guest after login
    const mergeGuestWishlist = useCallback(async () => {
        const guestIds = loadGuestWishlist();
        if (!token || guestIds.length === 0) return;

        try {
            // ✅ ALWAYS get fresh data from backend
            const { data } = await axios.get(
                "http://localhost:8000/api/wishlists",
                { headers: { Authorization: `Bearer ${token}` } }
            );

            let serverItems = data.wishlistItems || data.wishlists || data.data || [];
            serverItems = serverItems.map(item => item.product || item).filter(Boolean);

            const serverIds = serverItems.map(item => item.id);

            // ✅ Merge safely
            for (const id of guestIds) {
                if (!serverIds.includes(id)) {
                    await axios.post(
                        `http://localhost:8000/api/wishlist/add/${id}`,
                        {},
                        { headers: { Authorization: `Bearer ${token}` } }
                    );
                }
            }

            // ✅ Clear guest storage AFTER merge
            const mergedIds = [...new Set([...serverIds, ...guestIds])];
            localStorage.setItem("guest_wishlist", JSON.stringify(mergedIds));

            // ✅ Refresh UI
            await fetchWishlist();

        } catch (err) {
            console.error("Merge wishlist error:", err);
        }
    }, [token, fetchWishlist]);

    // Effects
    useEffect(() => {
        const load = async () => {
            if (!token) {
                await new Promise(res => setTimeout(res, 50));
            }

            fetchWishlist();
        };

        load();
    }, [token, fetchWishlist]);

    useEffect(() => {
        if (token) {
            mergeGuestWishlist();
        }
    }, [token, mergeGuestWishlist]);

    useEffect(() => {
        if (token && isInitialized) {
            mergeGuestWishlist();
        }
    }, [token, isInitialized, mergeGuestWishlist]);

    return (
        <WishlistContext.Provider value={{
            wishlist,
            loading,
            error,
            addToWishlist,
            removeFromWishlist,
            toggleWishlist,
            isInWishlist,
            fetchWishlist,
        }}>
            {children}
        </WishlistContext.Provider>
    );
};

export default WishlistContextProvider;