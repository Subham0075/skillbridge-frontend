import { useEffect, useState } from "react";

// 👉 Import your images here
import img1 from "../assets/slide1.jpg";
import img2 from "../assets/slide2.jpg";
import img3 from "../assets/slide3.jpg";
import img4 from "../assets/slide4.jpg";

export default function HeroSlider() {
  const images = [img1, img2, img3, img4];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000); // ⏱️ change every 3 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt="slide"
          style={{
            ...styles.image,
            opacity: index === current ? 1 : 0,
          }}
        />
      ))}

      {/* dots indicator */}
      <div style={styles.dots}>
        {images.map((_, index) => (
          <div
            key={index}
            style={{
              ...styles.dot,
              background: index === current ? "#22c55e" : "#555",
            }}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    width: "100%",
    height: "100%",
    borderRadius: "20px",
    overflow: "hidden",
  },
  image: {
    position: "absolute",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "opacity 0.8s ease-in-out",
  },
  dots: {
    position: "absolute",
    bottom: "10px",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    gap: "8px",
  },
  dot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
  },
};