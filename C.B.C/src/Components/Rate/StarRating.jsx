import { useEffect, useState } from "react";
import axios from "axios";
import { FaStar } from "react-icons/fa";

const StarRating = ({ productId, token, onRated, defaultValue = 0, readOnly = false }) => {
  const [rating, setRating] = useState(defaultValue);
  const [hover, setHover] = useState(0);
  const [loading, setLoading] = useState(false);

  const submitRating = async (value) => {
    if (readOnly) return;

    setRating(value);
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:8000/api/rate",
        {
          product_id: productId,
          rating: value,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      onRated?.();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setRating(defaultValue);
  }, [defaultValue]);

  return (
    <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          size={18}
          style={{
            cursor: readOnly ? "default" : "pointer",
            transition: "0.2s",
          }}
          color={star <= (hover || rating) ? "#facc15" : "#d1d5db"}
          onClick={() => submitRating(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
        />
      ))}

      {loading && <span style={{ fontSize: "12px" }}>...</span>}
    </div>
  );
};

export default StarRating;