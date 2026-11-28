import { Box, Image, LinkBox, LinkOverlay, SimpleGrid, Text, useBreakpointValue } from "@chakra-ui/react";
import Slider from "react-slick";
import { Link as RouterLink } from "react-router-dom";
import { categoryLink } from "../../Utils/format";

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 3500,
};

// Whole card is one link to its category (previously only the small button was clickable)
const PromoCard = ({ card }) => (
  <LinkBox
    as="article"
    data-group
    maxW="420px"
    w="100%"
    mx="auto"
    borderRadius="2xl"
    overflow="hidden"
    boxShadow="md"
    bg="white"
    transition="transform .25s ease, box-shadow .25s ease"
    _hover={{ transform: "translateY(-4px)", boxShadow: "xl" }}
  >
    <Box overflow="hidden">
      <Image
        src={card.img}
        alt={card.title}
        w="100%"
        h={["240px", "280px", "300px"]}
        objectFit="cover"
        loading="lazy"
        transition="transform .4s ease"
        _groupHover={{ transform: "scale(1.04)" }}
      />
    </Box>
    <Box p={5} bg={card.bgColor} color="white" minH="150px">
      <LinkOverlay as={RouterLink} to={categoryLink(card.category)}>
        <Text fontSize="lg" fontWeight={700} mb={1.5}>
          {card.title}
        </Text>
      </LinkOverlay>
      <Text fontSize="sm" opacity={0.9} mb={3} noOfLines={2}>
        {card.description}
      </Text>
      <Text fontSize="sm" fontWeight={700} _groupHover={{ textDecoration: "underline" }}>
        Shop Now ›
      </Text>
    </Box>
  </LinkBox>
);

const PromoCards = ({ cards }) => {
  // ssr: false reads the real screen size on the first render. The default rendered the
  // mobile carousel first on desktop too, then swapped it out (a visible flash).
  const isSmallScreen = useBreakpointValue({ base: true, md: false }, { ssr: false });

  return (
    <Box w="100%" px={[4, 6, 12]} py={[6, 8]}>
      {isSmallScreen ? (
        <Slider {...sliderSettings}>
          {cards.map((card) => (
            <Box key={card.title} px={1} pb={4}>
              <PromoCard card={card} />
            </Box>
          ))}
        </Slider>
      ) : (
        <SimpleGrid columns={3} spacing={6} maxW="1400px" mx="auto">
          {cards.map((card) => (
            <PromoCard key={card.title} card={card} />
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
};

export default PromoCards;
