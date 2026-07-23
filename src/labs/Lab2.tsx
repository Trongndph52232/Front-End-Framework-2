import { Table, Button } from "antd";

export default function Lab2() {
  const columns1 = [
    { title: "ID", dataIndex: "id" },
    { title: "Name", dataIndex: "name" },
    { title: "Age", dataIndex: "age" },
    { title: "Major", dataIndex: "major" },
  ];
  const data1 = [
    { key: 1, id: 1, name: "Nam", age: 20, major: "IT" },
    { key: 2, id: 2, name: "Linh", age: 21, major: "Kinh Te" },
    { key: 3, id: 3, name: "Ha", age: 19, major: "Design" },
  ];
  const columns2 = [
    { title: "id", dataIndex: "id" },
    { title: "productName", dataIndex: "productName" },
    { title: "price", dataIndex: "price" },
    { title: "category", dataIndex: "category" },
  ];
  const data2 = [
    { key: 1, id: 1, productName: "iphone", price: 20000, category: "dt" },
    { key: 2, id: 2, productName: "macbook", price: 30000, category: "laptop" },
    { key: 3, id: 3, productName: "ipad", price: 15000, category: "mtb" },
    { key: 4, id: 4, productName: "chuot", price: 400, category: "pk" },
    { key: 5, id: 5, productName: "phim", price: 800, category: "pk" },
  ];
  const columns3 = [
    { title: "ID", dataIndex: "id" },
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    {
      title: "Status",
      dataIndex: "status",
      render: (s: any) => (
        <span style={{ color: s === "active" ? "green" : "red" }}>{s}</span>
      ),
    },
    {
      title: "Action",
      render: () => (
        <div>
          <Button type="primary" style={{ marginRight: 10 }}>
            Edit
          </Button>
          <Button danger>Delete</Button>
        </div>
      ),
    },
  ];
  const data3 = [
    { key: 1, id: 1, name: "A", email: "a@a.com", status: "active" },
    { key: 2, id: 2, name: "B", email: "b@b.com", status: "inactive" },
    { key: 3, id: 3, name: "C", email: "c@c.com", status: "active" },
  ];

  return (
    <div>
      <h3>bai 1</h3>
      <Table columns={columns1} dataSource={data1} pagination={false} />

      <br />
      <h3>bai 2</h3>
      <Table
        columns={columns2} dataSource={data2} pagination={{ pageSize: 3 }}
      />

      <br />
      <h3>bai 3</h3>
      <Table columns={columns3} dataSource={data3} />
    </div>
  );
}
