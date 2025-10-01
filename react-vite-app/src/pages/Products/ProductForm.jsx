import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { createProduct, updateProduct, getProducts } from "../../api/products.api";
import styled from "styled-components";

const Container = styled.div`
  padding: 20px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 400px;
`;

const Input = styled.input`
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
`;

const Button = styled.button`
  padding: 10px;
  border-radius: 4px;
  background: #007bff;
  color: white;
  border: none;
  cursor: pointer;

  &:hover {
    background: #0056b3;
  }
`;

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: 0,
    quantity: 0,
  });

  useEffect(() => {
    const fetchProduct = async () => {
      if (id) {
        const products = await getProducts();
        const existing = products.find((p) => p.id === Number(id));
        if (existing) setProduct(existing);
      }
    };
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: name === "price" || name === "quantity" ? Number(value) : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) {
      await updateProduct(Number(id), product);
    } else {
      await createProduct(product);
    }
    navigate("/products");
  };

  return (
    <Container>
      <h1>{id ? "Editar Produto" : "Novo Produto"}</h1>
      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          name="name"
          placeholder="Nome do produto"
          value={product.name}
          onChange={handleChange}
          required
        />
        <Input
          type="number"
          name="price"
          placeholder="Preço"
          value={product.price}
          onChange={handleChange}
          required
        />
        <Input
          type="number"
          name="quantity"
          placeholder="Quantidade"
          value={product.quantity}
          onChange={handleChange}
          required
        />
        <Button type="submit">Salvar</Button>
      </Form>
    </Container>
  );
}
