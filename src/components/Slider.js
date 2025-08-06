import React, { useState, useEffect } from "react";
import "./Slider.css";

const slides = [
  { id: 1, image: "/images/slider1.jpg", title: "Большой выбор авто", text: "Найди свою машину в Жапалак Авто" },
  { id: 2, image: "/images/slider2.jpg", title: "VIP объявления", text: "Выдели свою продажу и продай быстрее" },
  { id: 3, image: "/images/slider3.jpg", title: "Лучшие цены", text: "Ежедневно новые авто по выгодным ценам" },
];

export default function Slider() {
  const [current, setCurrent] = useState(0);
  const [startX, setStartX] = useState(null);
  const [endX, setEndX] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const nextSlide = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  // Автопрокрутка
  useEffect(() => {
    const timer = setInterval(nextSlide, 15000);
    return () => clearInterval(timer);
  }, []);

  // Start swipe or drag
  const handleStart = (x) => {
    setStartX(x);
    setIsDragging(true);
  };

  // Move swipe or drag
  const handleMove = (x) => {
    if (isDragging) setEndX(x);
  };

  // End swipe or drag
  const handleEnd = () => {
    if (!startX || !endX) {
      setIsDragging(false);
      return;
    }
    const distance = startX - endX;

    if (distance > 50) nextSlide();       // свайп/drag влево
    if (distance < -50) prevSlide();      // свайп/drag вправо

    setStartX(null);
    setEndX(null);
    setIsDragging(false);
  };

  return (
    <div
      className="slider"
      onTouchStart={(e) => handleStart(e.targetTouches[0].clientX)}
      onTouchMove={(e) => handleMove(e.targetTouches[0].clientX)}
      onTouchEnd={handleEnd}
      onMouseDown={(e) => handleStart(e.clientX)}
      onMouseMove={(e) => handleMove(e.clientX)}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`slide ${index === current ? "active" : ""}`}
        >
          <img src={slide.image} alt={slide.title} />
          <div className="caption">
            <h2>{slide.title}</h2>
            <p>{slide.text}</p>
          </div>
        </div>
      ))}

      <button className="prev" onClick={prevSlide}>&#10094;</button>
      <button className="next" onClick={nextSlide}>&#10095;</button>

      <div className="dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === current ? "active" : ""}`}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}
