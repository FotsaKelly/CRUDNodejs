import { Button, Flex, Heading, SimpleGrid, Spinner } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import {
  ButtonGroup,
  IconButton,
  Pagination,
  Stack,
  Table,
} from "@chakra-ui/react"
import { LuChartNoAxesColumnIncreasing, LuChevronLeft, LuChevronRight, LuEdit, LuEye, LuPencil, LuTrash, LuTrash2 } from "react-icons/lu"

const Liste = () => {
    const [books, setBooks] = useState([]);
     const[isloading, setIsLoading] = useState(false);
    const[isrefleshing, setIsRefreshing] = useState(false);
    const[isloading1, setIsLoading1] = useState(false);

    useEffect(() => {
        const fecthAllBooks = async () =>{
          setIsLoading1(true);
            try{
                const res = await axios.get("http://localhost:8800/books");
            
                setBooks(res.data);
                setIsLoading1(false);
              
            }  catch(err){
                    console.log(err);
                    setIsLoading1(false);

                }
        }
      fecthAllBooks();
    }, [isrefleshing])
   

    const handleDelete = async (id) =>{
        setIsLoading(true);
       
        try{
            await axios.delete(`http://localhost:8800/books/${id}`);
            setIsLoading(false);
            setIsRefreshing(true);
        }catch(err){
            console.log(err);
            setIsLoading(false);
            
        }
    }
    return(
    <Stack width="full" gap="5" textAlign="center"  m={10} p={5} borderWidth={1} borderRadius={8} boxShadow="lg">
        <Stack direction="row" justifyContent="space-between" alignItems="center" m={4}>
            <Heading>Liste des Livres</Heading>
            <Button colorPalette="teal" variant="outline"><Link to={"/add"}>Ajouter un livre</Link></Button>
        </Stack>
          {isloading1 ? (
          <Flex justifyContent="center" alignItems="center" minHeight="400px">
            <Spinner />
          </Flex>
        ) : (
      <Table.Root size="sm" variant="outline" striped>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>ID</Table.ColumnHeader>
            <Table.ColumnHeader>TITLE</Table.ColumnHeader>
            <Table.ColumnHeader >DESCRIPTION</Table.ColumnHeader>
            <Table.ColumnHeader >IMAGE</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="end">ACTIONS</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
        {books.map((book) => (
            <Table.Row key={book.id}>
              <Table.Cell>{book.id}</Table.Cell>
              <Table.Cell>{book.title}</Table.Cell>
              <Table.Cell >{book.description}</Table.Cell>
              <Table.Cell >{book.cover }</Table.Cell>
              <Table.Cell textAlign="end">
                <ButtonGroup size="sm">
                  <IconButton variant="ghost">
                    <Link to={`/update/${book.id}`}>< LuPencil color="orange"  /></Link>       
                    
                  </IconButton>
                  <IconButton variant="ghost">
                    <Link to={`/show/${book.id}`}><LuEye color="blue" /></Link>
                    
                   
                  </IconButton>
                  <IconButton variant="ghost" loading={isloading} disabled={isloading}>
                    <LuTrash2 color="red" onClick={() =>handleDelete(book.id)} />
                  </IconButton>
                </ButtonGroup>
              </Table.Cell>
            </Table.Row>
            ))}
        </Table.Body>
      </Table.Root>
        )}

      
      <Pagination.Root count={books.length * 5} pageSize={5} page={1}>
        <ButtonGroup variant="ghost" size="sm" wrap="wrap">
          <Pagination.PrevTrigger asChild>
            <IconButton>
              <LuChevronLeft />
            </IconButton>
          </Pagination.PrevTrigger>

          <Pagination.Items
            render={(page) => (
              <IconButton variant={{ base: "ghost", _selected: "outline" }}>
                {page.value}
              </IconButton>
            )}
          />

          <Pagination.NextTrigger asChild>
            <IconButton>
              <LuChevronRight />
            </IconButton>
          </Pagination.NextTrigger>
        </ButtonGroup>
      </Pagination.Root>
    </Stack>
    )
}
export default Liste;