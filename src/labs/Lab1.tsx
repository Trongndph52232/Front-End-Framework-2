import { useState } from "react";
import { Layout, Form, Input, Button, Table, Modal } from "antd";

const { Header, Content, Sider } = Layout;

export default function Lab1() {
  const [open, setOpen] = useState(false);

  const onFinish = (values: any) => {
    console.log(values);
    setOpen(false);
  };

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    { title: "Role", dataIndex: "role" },
  ];

  const data = [
    { key: 1, name: "Nguyen Van A", email: "a@gmail.com", role: "Admin" },
    { key: 2, name: "Tran Thi B", email: "b@gmail.com", role: "User" },
  ];

  return (
    <Layout>
      <Header style={{ color: "white" }}>Dashboard</Header>
      <Layout>
        <Sider style={{ background: "white" }}>Sidebar</Sider>
        <Content style={{ padding: 20 }}>
          <Button
            type="primary"
            onClick={() => setOpen(true)}
            style={{ marginBottom: 20 }}
          >
            Add User
          </Button>

          <Table columns={columns} dataSource={data} />

          <Modal open={open} onCancel={() => setOpen(false)} footer={null}>
            <Form onFinish={onFinish}>
              <Form.Item name="name" rules={[{ required: true }]}>
                <Input placeholder="Name" />
              </Form.Item>

              <Form.Item name="email" rules={[{ required: true }]}>
                <Input placeholder="Email" />
              </Form.Item>

              <Form.Item name="password" rules={[{ required: true }]}>
                <Input.Password placeholder="Password" />
              </Form.Item>

              <Form.Item>
                <Button htmlType="submit" type="primary">
                  Submit
                </Button>
              </Form.Item>
            </Form>
          </Modal>
        </Content>
      </Layout>
    </Layout>
  );
}
