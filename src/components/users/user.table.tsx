import { useEffect, useState } from "react";
import { Table, Button, Modal } from "antd";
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
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </Modal>
    </div>
  );
};
export default UsersTable;
