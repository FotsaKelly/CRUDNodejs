import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Heading,
  SimpleGrid,
  Text,
  Image,
  Button,
  Stack,
} from "@chakra-ui/react";
import { useLocation, useNavigate } from "react-router-dom";

const Show = () => {

  const [book, setBook] = useState({
    title: "",
    description: "",
    cover: "",
  });

  const navigate = useNavigate();
  const location = useLocation();
  const bookId = location.pathname.split("/")[2];

  useEffect(() => {

    const fetchBook = async () => {
      try {
        const res = await axios.get("http://localhost:8800/books/" + bookId);
        setBook(res.data);
        
      } catch (err) {
        console.log(err);
      }
    };

    if (bookId) {
      fetchBook();
    }

  }, [bookId]);

  return (

    <Box
      minH="100vh"
      bg="gray.50"
      p={6}
    >

      <SimpleGrid
        maxW="900px"
        m="auto"
        p={8}
        gap={8}
        borderRadius="10px"
        bg="white"
        boxShadow="lg"
      >

        <Heading textAlign="center">
          Détails du livre
        </Heading>

        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          gap={8}
          alignItems="center"
        >

          <Box textAlign="center">
            <Image
              src={book.cover}
              alt={book.title}
              borderRadius="10px"
              objectFit="cover"
              w="100%"
              maxH="300px"
            />
          </Box>

          <Stack spacing={4}>

            <Box>
              <Text fontWeight="bold" color="gray.500">
                Titre
              </Text>
              <Text fontSize="xl">
                {book.title}
              </Text>
            </Box>

            <Box>
              <Text fontWeight="bold" color="gray.500">
                Description
              </Text>
              <Text>
                {book.description}
              </Text>
            </Box>

          </Stack>

        </SimpleGrid>

        <Button
          colorScheme="blue"
          w="200px"
          m="auto"
          onClick={() => navigate("/")}
        >
          Retour à la liste
        </Button>

      </SimpleGrid>

    </Box>

  );
};

export default Show;