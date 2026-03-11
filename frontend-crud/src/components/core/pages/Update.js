import React, { useEffect, useState } from "react";
import axios from "axios";
import { Flex, Heading, SimpleGrid,   Field,
  Fieldset,
  For,
  Input,
  NativeSelect,
  Textarea,
  Button, } from "@chakra-ui/react";
import { useLocation, useNavigate, useParams } from "react-router-dom";


const Update = () => {
    const [book, setBook] = useState({
        title: "",
        description: "",
        cover: "",
    })
    const navigate = useNavigate();
    const {id} = useParams();
    const bookId = id 
    useEffect(() => {
        const fecthBook = async () =>{
            try{
                const res = await axios.get("http://localhost:8800/books/" + bookId);
                setBook(res.data);
            } catch (err) {
                console.log(err);
            }
        };
        if (bookId) {
            fecthBook();
        }
    }, [bookId]);

    const handleChange = (e) => {
        setBook(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }
    const handleClick = async e => {
        e.preventDefault();
        try{
            await axios.put("http://localhost:8800/books/"+ bookId, book);
            navigate("/");

        }catch(err){
            console.log(err);
        }
    }
    return(
       <SimpleGrid gap="5" maxW={900} textAlign="center" m="auto" mt={10} p={5} borderWidth={1} borderRadius={8} boxShadow="lg">
          <Heading>Update Books</Heading>
           <Fieldset.Root size="lg" invalid>
      <Fieldset.Content>
        <Field.Root>
          <Field.Label>Title</Field.Label>
          <Input name="title" onChange={handleChange} required value={book.title} />
        </Field.Root>
        <Field.Root >
          <Field.Label>Description</Field.Label>
          <Textarea name="description" onChange={handleChange} required value={book.description} />
        </Field.Root>
                <Field.Root>
          <Field.Label>Images</Field.Label>
          <Input name="cover" onChange={handleChange} value={book.cover} />
        </Field.Root>
      </Fieldset.Content>
      <Fieldset.ErrorText>
        Some fields are invalid. Please check them.
      </Fieldset.ErrorText>
    </Fieldset.Root>

     <Button colorPalette="blue" variant="outline" onClick={handleClick} maxW={300} m="auto">Update</Button>
       </SimpleGrid>
    )
}
export default Update;