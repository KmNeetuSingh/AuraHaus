import { Box, Button, Img, SimpleGrid, Text } from "@chakra-ui/react";
import Slider from "react-slick";
import slides from "../../Utils/Homepage/Slider5";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuthModal } from "../Auth/authModalContext";
import { categoryLink } from "../../Utils/format";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const Slider5 = () => {
  const handleNavigation = useNavigate();
  const { isLogin } = useSelector((state) => state.loginState);
  const { openLogin } = useAuthModal();

  // Custom Next Arrow
  function SampleNextArrow(props) {
    const { onClick } = props;
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "rgba(0, 0, 0, 0.5)",
          borderRadius: "50%",
          height: "50px",
          width: "50px",
          position: "absolute",
          right: "15px",
          top: "50%",
          transform: "translateY(-50%)",
          cursor: "pointer",
          transition: "opacity 0.3s ease, transform 0.3s ease",
          zIndex: 10,
          opacity: 0,
        }}
        className="slider-arrow"
        onClick={onClick}
      >
        <FaArrowRight color="white" size={24} />
      </div>
    );
  }

  // Custom Prev Arrow
  function SamplePrevArrow(props) {
    const { onClick } = props;
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "rgba(0, 0, 0, 0.5)",
          borderRadius: "50%",
          height: "50px",
          width: "50px",
          position: "absolute",
          left: "15px",
          top: "50%",
          transform: "translateY(-50%)",
          cursor: "pointer",
          transition: "opacity 0.3s ease, transform 0.3s ease",
          zIndex: 10,
          opacity: 0,
        }}
        className="slider-arrow"
        onClick={onClick}
      >
        <FaArrowLeft color="white" size={24} />
      </div>
    );
  }

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 6,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
          nextArrow: false,
          prevArrow: false,
        },
      },
    ],
  };

  const handleClick = (category) => {
    handleNavigation(categoryLink(category));
  };

  const ImgBox = ({ src, category }) => {
    return (
      <Img
        onClick={() => handleClick(category)}
        alt="slider"
        width={"100%"}
        src={src}
      />
    );
  };

  return (
    <Box p={["4", "6", "12", "16"]} pt={[6, 6, 6, 6]} pb={[12, 12, 12, 12]}>
      <Text fontWeight={650} fontSize={["20px", "25px", "30px", "35px"]}>
        AuraHaus Rewards
      </Text>

      <Box
        position="relative"
        className="slider-container"
        onMouseEnter={(e) => {
          const arrows = e.currentTarget.querySelectorAll(".slider-arrow");
          arrows.forEach((arrow) => (arrow.style.opacity = 1));
        }}
        onMouseLeave={(e) => {
          const arrows = e.currentTarget.querySelectorAll(".slider-arrow");
          arrows.forEach((arrow) => (arrow.style.opacity = 0));
        }}
      >
        <Slider {...settings}>
          {slides.map((elem, i) => (
            <SimpleGrid
              key={i}
              cursor={"pointer"}
              padding={["5px", "10px", "15px", "20px"]}
            >
              <SimpleGrid
                boxShadow="0px 4px 10px rgba(0, 0, 0, 0.2), 0px 2px 4px rgba(0, 0, 0, 0.15)"
                _hover={{ transform: "translateY(-5px)" }}
                p={["10px", "15px", "20px", "25px"]}
              >
                <Box mb={"10px"} mx={"auto"} w={"100%"}>
                  <ImgBox src={elem.image} category={elem.category} />
                </Box>

                {/* Title */}
                <Text
                  fontSize={["13px", "14px", "15px", "16px"]}
                  fontWeight={500}
                  mb="5px"
                >
                  {elem.title}
                </Text>

                {/* Description */}
                <Text
                  fontWeight={400}
                  fontSize={["12px", "13px", "14px", "15px"]}
                  mb="5px"
                >
                  {elem.description}
                </Text>

                {/* Short Description */}
                <Text
                  fontSize={["11px", "12px", "13px", "14px"]}
                  fontWeight={400}
                  mb="10px"
                >
                  {elem.shortDescription}
                </Text>

                {/* Points */}
                <Text
                  fontSize={["12px", "13px", "14px", "15px"]}
                  fontWeight={700}
                  mb="15px"
                >
                  {elem.points}
                </Text>

                {/* Sign In Button */}
                <Button
                  backgroundColor="black"
                  color="white"
                  _hover={{ backgroundColor: "gray.800" }}
                  size="sm"
                  // "/signin" is not a route, so this used to open a blank page
                  onClick={() => (isLogin ? handleClick(elem.category) : openLogin())}
                >
                  {isLogin ? "Shop Now" : "Sign In to Access"}
                </Button>
              </SimpleGrid>
            </SimpleGrid>
          ))}
        </Slider>
      </Box>
    </Box>
  );
};

export default Slider5;
