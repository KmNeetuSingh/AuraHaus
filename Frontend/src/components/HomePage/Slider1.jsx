import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categoryLink } from "../../Utils/format";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Box, Img, SimpleGrid, Text } from "@chakra-ui/react";
import slides from "../../Utils/Homepage/Slider1";

const Slider1 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  // Custom Next Arrow
  const SampleNextArrow = (props) => {
    const { onClick } = props;
    return (
      <div
        style={{
          position: "absolute",
          right: "20px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(0, 0, 0, 0.6)",
          borderRadius: "50%",
          padding: "12px",
          zIndex: 1,
          cursor: "pointer",
          color: "#fff",
          fontSize: "18px",
          opacity: 0,
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
        className="arrow-button"
        onClick={onClick}
      >
        &#10095;
      </div>
    );
  };

  // Custom Prev Arrow
  const SamplePrevArrow = (props) => {
    const { onClick } = props;
    return (
      <div
        style={{
          position: "absolute",
          left: "20px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(0, 0, 0, 0.6)",
          borderRadius: "50%",
          padding: "12px",
          zIndex: 1,
          cursor: "pointer",
          color: "#fff",
          fontSize: "18px",
          opacity: 0,
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
        className="arrow-button"
        onClick={onClick}
      >
        &#10094;
      </div>
    );
  };

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Default for larger screens
    slidesToScroll: 1,
    autoplay: false,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    dots: false, // Disable dots on large screens
    customPaging: (i) => (
      <div
        style={{
          width: "10px",
          height: "10px",
          background: i === currentIndex ? "#FFD670" : "#ddd",
          borderRadius: "50%",
          margin: "5px",
          cursor: "pointer",
        }}
      ></div>
    ),
    appendDots: (dots) => (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "10px",
          position: "absolute",
          bottom: "-30px",
          width: "100%",
        }}
      >
        {dots}
      </div>
    ),
    responsive: [
      {
        breakpoint: 1024, // For tablets
        settings: {
          slidesToShow: 2, // Show 2 slides on medium screens
        },
      },
      {
        breakpoint: 768, // For small screens (mobile)
        settings: {
          slidesToShow: 1, // Show 1 slide at a time
          slidesToScroll: 1,
          dots: true, // Enable dots for navigation
          arrows: false, // Hide arrows on small screens
        },
      },
    ],
    beforeChange: (current, next) => setCurrentIndex(next),
  };

  return (
    <Box
      className="slider-container"
      position="relative"
      maxWidth="100%"
      overflow="hidden"
      // Only this slider's arrows (the old document-wide query matched arrows on the whole page)
      onMouseEnter={(e) => {
        e.currentTarget
          .querySelectorAll(".arrow-button")
          .forEach((button) => (button.style.opacity = 1));
      }}
      onMouseLeave={(e) => {
        e.currentTarget
          .querySelectorAll(".arrow-button")
          .forEach((button) => (button.style.opacity = 0));
      }}
    >
      <Slider {...settings}>
        {slides.map((elem, i) => (
          <SimpleGrid
            key={i}
            cursor="pointer"
            p="10px"
            width={{ base: "100%", md: "90%", lg: "80%" }}
            mx="auto"
            role="link"
            aria-label={elem.title}
            onClick={() => navigate(categoryLink(elem.category))}
          >
            <Box mb="10px" mx="auto" width="100%">
              <Img
                src={elem.img}
                alt="slider image"
                width="100%"
                height={{ base: "200px", md: "300px", lg: "400px" }}
                objectFit="cover"
                cursor="pointer"
                borderRadius="md"
              />
            </Box>
            {/* elem.clr was in the data but never used, so text on dark slides was unreadable */}
            <Box p="20px" textAlign="left" bgColor={elem.bg} color={elem.clr} h="150px" borderBottomRadius="md">
              <Text fontWeight="700" fontSize="20px">
                {elem.title}
              </Text>
              <Text
                fontSize="14px"
                _hover={{ textDecoration: "underline" }}
                mb="5px"
              >
                {elem.description}
              </Text>
              <Text fontSize="14px" fontWeight="700">
                SHOP NOW ▸
              </Text>
            </Box>
          </SimpleGrid>
        ))}
      </Slider>
    </Box>
  );
};

export default Slider1;
