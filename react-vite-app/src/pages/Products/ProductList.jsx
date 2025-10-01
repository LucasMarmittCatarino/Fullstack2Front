import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../api/products.api";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  padding: 20px;
`;

const ProductItem = styled.div`
  background: #fff;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
`;

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!id) return;
    await deleteProduct(id);
    fetchProducts();
  };

  return (
    <Container>
      <h1>Produtos</h1>
      <button onClick={() => navigate("/products/new")}>Novo Produto</button>
  {(Array.isArray(products) ? products : []).map((product) => (
        <ProductItem key={product.id}>
          <span>{product.name}</span>
          <div>
            <button onClick={() => navigate(`/products/${product.id}`)}>Editar</button>
            <button onClick={() => handleDelete(product.id)}>Excluir</button>
          </div>
        </ProductItem>
      ))}
    </Container>
  );
}
