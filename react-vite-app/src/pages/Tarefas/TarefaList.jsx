// Arquivo removido: página de tarefas não é mais utilizada.
import { useEffect, useState } from "react";
import styled from "styled-components";
import axios from "axios";

const Container = styled.div`
  padding: 20px;
`;

const TarefaItem = styled.div`
  background: #fff;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
`;

export default function TarefaList() {
  const [tarefas, setTarefas] = useState([]);

  const fetchTarefas = async () => {
    const { data } = await axios.get("/tarefas");
    setTarefas(data);
  };

  useEffect(() => {
    fetchTarefas();
  }, []);

  return (
    <Container>
      <h1>Tarefas</h1>
      {tarefas.map((tarefa) => (
        <TarefaItem key={tarefa.id}>
          <span>{tarefa.titulo}</span>
        </TarefaItem>
      ))}
    </Container>
  );
}
