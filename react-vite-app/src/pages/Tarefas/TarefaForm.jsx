// Arquivo removido: página de tarefas não é mais utilizada.
import { useState } from "react";
import styled from "styled-components";
import axios from "axios";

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

export default function TarefaForm({ onTarefaCriada }) {
  const [titulo, setTitulo] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("/tarefas", { titulo });
    setTitulo("");
    if (onTarefaCriada) onTarefaCriada();
  };

  return (
    <Container>
      <h1>Nova Tarefa</h1>
      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          name="titulo"
          placeholder="Título da tarefa"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
        <Button type="submit">Salvar</Button>
      </Form>
    </Container>
  );
}
