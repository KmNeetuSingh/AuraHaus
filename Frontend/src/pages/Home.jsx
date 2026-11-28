import { Box, Divider } from "@chakra-ui/react";
import Slider1 from "../components/HomePage/Slider1";
import Slider2 from "../components/HomePage/Slider2";
import Slider3 from "../components/HomePage/Slider3";
import Slider4 from "../components/HomePage/Slider4";
import Slider5 from "../components/HomePage/Slider5";
import Section1 from "../components/HomePage/Section1";
import Section2 from "../components/HomePage/Section2";
import Section3 from "../components/HomePage/Section3";
import Section4 from "../components/HomePage/Section4";

const Home = () => {
  return (
    <Box>
      <Slider1 />
      <Slider2 />
      <Slider3 />
      <Slider4 />
      <Section1 />
      <Slider5 />
      <Divider w={"80%"} m={"auto"} />
      <Section2 />
      {/* This used to render Section2 a second time; Section3 was never shown */}
      <Section3 />
      <Section4 />
    </Box>
  );
};

export default Home;
