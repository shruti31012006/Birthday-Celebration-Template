import { gsap } from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import "./Gallery.css";

function Gallery({ isActive }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [photosRevealed, setPhotosRevealed] = useState(false);

  const photosRef = useRef([]);
  const lightboxImgRef = useRef(null);
  const titleRef = useRef(null);

  const photos = [
    { src: "/images/Chubby/pic1.jpeg", alt: "Memory 1" },
    { src: "/images/Chubby/pic2.jpeg", alt: "Memory 2" },
    { src: "/images/Chubby/pic3.jpeg", alt: "Memory 3" },
    { src: "/images/Chubby/pic4.jpeg", alt: "Memory 4" },
    { src: "/images/Chubby/pic5.jpeg", alt: "Memory 5" },
    { src: "/images/Chubby/pic6.jpeg", alt: "Memory 6" },
    { src: "/images/Chubby/pic7.jpeg", alt: "Memory 7" },
    { src: "/images/Chubby/pic8.png", alt: "Memory 8" },
    { src: "/images/Chubby/pic9.jpeg", alt: "Memory 9" },
    { src: "/images/Chubby/pic10.jpeg", alt: "Memory 10" },
    { src: "/images/Chubby/pic11.jpeg", alt: "Memory 11" },
    { src: "/images/Chubby/pic12.jpeg", alt: "Memory 12" },
    { src: "/images/Chubby/pic13.jpeg", alt: "Memory 13" },
    { src: "/images/Chubby/pic14.png", alt: "Memory 14" },
    { src: "/images/Chubby/pic15.jpeg", alt: "Memory 15" }, 
    { src: "/images/Chubby/pic16.jpeg", alt: "Memory 16" }, 
    { src: "/images/Chubby/pic17.jpeg", alt: "Memory 17" }, 
    { src: "/images/Chubby/pic18.jpeg", alt: "Memory 18" }, 
  ];

  // Reveal photos with GSAP when page becomes active
  useEffect(() => {
    if (isActive && !photosRevealed) {
      setTimeout(() => setPhotosRevealed(true), 10);

      // Animate title
      if (titleRef.current) {
        gsap.fromTo(titleRef.current,
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
        );
      }

      // Stagger animation for photos
      gsap.fromTo(
        photosRef.current,
        {
          opacity: 0,
          y: 40,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          delay: 0.2,
        }
      );
    }
  }, [isActive, photosRevealed]);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  // Handle body overflow
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  const showNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const showPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;

      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        showPrev();
      } else if (e.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, showNext, showPrev, closeLightbox]);

  return (
    <section className="gallery">
      <h2 ref={titleRef}>
        <span className="gallery-title-emoji">📸</span>
        Our Beautiful Memories
        <span className="gallery-title-emoji">💕</span>
      </h2>
      
      <div className="photos">
        {photos.map((photo, index) => (
          <div key={index} className="photo-wrapper">
            <img
              ref={(el) => (photosRef.current[index] = el)}
              src={photo.src}
              alt={photo.alt}
              onClick={() => openLightbox(index)}
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {lightboxOpen && (
        <div className="lightbox" onClick={closeLightbox}>
          <img
            ref={lightboxImgRef}
            src={photos[currentIndex].src}
            alt={photos[currentIndex].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <div className="lightbox-caption">
            Photo {currentIndex + 1} of {photos.length}
          </div>
          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            ✖
          </button>
          <button
            className="nav-btn nav-prev"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>
          <button
            className="nav-btn nav-next"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

export default Gallery;
