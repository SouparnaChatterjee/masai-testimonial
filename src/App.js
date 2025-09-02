import {
  Box,
  Container,
  Heading,
  Text,
  Stack,
  Avatar,
  SimpleGrid,
} from "@chakra-ui/react";

function TestimonialCard({ title, text, name, role, img }) {
  return (
    <Stack align="center" spacing={4}>
      {/* Speech Bubble */}
      <Box
        bg="white"
        p={6}
        rounded="md"
        shadow="md"
        position="relative"
        maxW="md"
        _after={{
          content: '""',
          position: "absolute",
          bottom: "-10px",
          left: "50%",
          transform: "translateX(-50%)",
          borderWidth: "10px",
          borderStyle: "solid",
          borderColor: "white transparent transparent transparent",
        }}
      >
        <Heading as="h3" size="md" mb={2} textAlign="center">
          {title}
        </Heading>
        <Text fontSize="sm" textAlign="center" color="gray.600">
          {text}
        </Text>
      </Box>

      {/* Avatar */}
      <Stack spacing={1} align="center">
        <Avatar src={img} name={name} />
        <Text fontWeight="bold">{name}</Text>
        <Text fontSize="sm" color="gray.500">
          {role}
        </Text>
      </Stack>
    </Stack>
  );
}

function App() {
  return (
    <Box bg="blue.50" minH="100vh" py={10}>
      <Container maxW="6xl" textAlign="center">
        {/* Section Heading */}
        <Heading mb={2}>Our Clients Speak</Heading>
        <Text mb={10} color="gray.600">
          We have been working with clients around the world.
        </Text>

        {/* Responsive Layout */}
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
          <TestimonialCard
            title="Efficient Collaborating"
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Auctor neque sed imperdiet nibh lectus feugiat nunc sem."
            name="Jane Cooper"
            role="CEO at ABC Corporation"
            img="https://i.pravatar.cc/100?img=1"
          />
          <TestimonialCard
            title="Intuitive Design"
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Auctor neque sed imperdiet nibh lectus feugiat nunc sem."
            name="John Doe"
            role="Product Manager at XYZ Ltd"
            img="https://i.pravatar.cc/100?img=2"
          />
        </SimpleGrid>
      </Container>
    </Box>
  );
}

export default App;
