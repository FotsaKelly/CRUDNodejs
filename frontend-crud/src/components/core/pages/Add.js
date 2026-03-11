import React, { useState } from "react";
import axios from "axios";
import { Flex, Heading, SimpleGrid,   Field,
  Fieldset,
  For,
  Input,
  NativeSelect,
  Textarea,
  Button, } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";


const Add = () => {
    const [book, setBook] = useState({
        title: "",
        description: "",
        cover: "",
    })
    const navigate = useNavigate();
    const handleChange = (e) => {
        setBook(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }
    const handleClick = async e => {
        e.preventDefault();
        try{
            await axios.post("http://localhost:8800/books", book);
            navigate("/");

        }catch(err){
            console.log(err);
        }
    }
    return(
       <SimpleGrid gap="5" maxW={900} textAlign="center" m="auto" mt={10} p={5} borderWidth={1} borderRadius={8} boxShadow="lg">
          <Heading> Add Books</Heading>
           <Fieldset.Root size="lg" invalid>
      <Fieldset.Content>
        <Field.Root>
          <Field.Label>Title</Field.Label>
          <Input name="title" onChange={handleChange} required />
        </Field.Root>
        <Field.Root >
          <Field.Label>Description</Field.Label>
          <Textarea name="description" onChange={handleChange} required />
        </Field.Root>
                <Field.Root>
          <Field.Label>Images</Field.Label>
          <Input name="cover" onChange={handleChange} />
        </Field.Root>
      </Fieldset.Content>
      <Fieldset.ErrorText>
        Some fields are invalid. Please check them.
      </Fieldset.ErrorText>
    </Fieldset.Root>

     <Button colorPalette="teal" variant="outline" onClick={handleClick} maxW={300} m="auto">Ajouter</Button>
       </SimpleGrid>
    )
}
export default Add;