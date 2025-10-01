import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 20px;
  background: #f5f5f5;
`;

const Title = styled.h1`
  font-size: 2rem;
  color: #333;
`;

const Button = styled.button`
  padding: 15px 30px;
  font-size: 1rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  background: #007bff;
  color: white;
  transition: all 0.2s;

  &:hover {
    background: #0056b3;
  }
`;

export default function Home() {
  const navigate = useNavigate();

  return (
    <Container>
      <Title>Bem-vindo ao Painel Administrativo</Title>
      <Button onClick={() => navigate("/products")}>Gerenciar Produtos</Button>
      <Button onClick={() => navigate("/users")}>Gerenciar Usuários</Button>
    </Container>
  );
}
