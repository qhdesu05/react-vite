import { useEffect, useState } from "react";
import { Table, Button, Modal, Input } from "antd";
import type { TableProps } from "antd";
import { PlusOutlined } from "@ant-design/icons";
interface IUser {
  _id: string;
  email: string;
  name: string;
  role: string;
}
const UsersTable = () => {
  const [listUsers, setListUsers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [address, setAddress] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const access_token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEiLCJpYXQiOjE3OTg3NzkyMTAsImV4cCI6MTg4NTE3OTIxMH0.NX5Wa-J4JaYYzGuNJhtOXQDhwTJR2xYoff5e2G0tu-4";
    const res = await fetch("http://localhost:8000/api/v1/users/all", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${access_token}`,
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    setListUsers(data.data);
  };

  const columns: TableProps<IUser>["columns"] = [
    {
      title: "Email",
      dataIndex: "email",
      render: (value, record) => {
        return <div>{record.email}</div>;
      },
    },
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Role",
      dataIndex: "role",
    },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Table Users</h2>
        <div>
          <Button icon={<PlusOutlined />} type="primary" onClick={showModal}>
            Add User
          </Button>
        </div>
      </div>

      <Table dataSource={listUsers} columns={columns} rowKey={"_id"} />

      <Modal
        title="Add New User"
        maskClosable={false}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <div>
          <label>Name:</label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label>Email:</label>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password:</label>
          <Input.Password
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <label>Age:</label>
          <Input value={age} onChange={(e) => setAge(e.target.value)} />
        </div>
        <div>
          <label>Gender:</label>
          <Input value={gender} onChange={(e) => setGender(e.target.value)} />
        </div>
        <div>
          <label>Address:</label>
          <Input value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
        <div>
          <label>Role:</label>
          <Input value={role} onChange={(e) => setRole(e.target.value)} />
        </div>
      </Modal>
    </div>
  );
};
export default UsersTable;
