import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../../api/users.api";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  padding: 20px;
`;

const UserItem = styled.div`
  background: #fff;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
`;

export default function UserList() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!id) return;
    await deleteUser(id);
    fetchUsers();
  };

  return (
    <Container>
      <h1>Usuários</h1>
      <button onClick={() => navigate("/users/new")}>Novo Usuário</button>
      {users.map((user) => (
        <UserItem key={user.id}>
          <span>{user.name} ({user.role})</span>
          <div>
            <button onClick={() => navigate(`/users/${user.id}`)}>Editar</button>
            <button onClick={() => handleDelete(user.id)}>Excluir</button>
          </div>
        </UserItem>
      ))}
    </Container>
  );
}
