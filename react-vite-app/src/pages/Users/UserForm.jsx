import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { createUser, updateUser, getUsers } from "../../api/users.api";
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

const Select = styled.select`
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
`;

const Button = styled.button`
  padding: 10px;
  border-radius: 4px;
  background: #28a745;
  color: white;
  border: none;
  cursor: pointer;

  &:hover {
    background: #218838;
  }
`;

export default function UserForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    password: "",
    role: "user",
  });

  useEffect(() => {
    const fetchUser = async () => {
      if (id) {
        const users = await getUsers();
        const existing = users.find((u) => u.id === Number(id));
        if (existing) setUser(existing);
      }
    };
    fetchUser();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) {
      await updateUser(Number(id), user);
    } else {
      await createUser(user);
    }
    navigate("/users");
  };

  return (
    <Container>
      <h1>{id ? "Editar Usuário" : "Novo Usuário"}</h1>
      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          name="name"
          placeholder="Nome do usuário"
          value={user.name}
          onChange={handleChange}
          required
        />
        <Input
          type="password"
          name="password"
          placeholder="Senha"
          value={user.password}
          onChange={handleChange}
          required
        />
        <Select name="role" value={user.role} onChange={handleChange}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </Select>
        <Button type="submit">Salvar</Button>
      </Form>
    </Container>
  );
}
