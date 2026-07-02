import { Table, Image, Button } from "antd";

const columns = [
  {
    title: "ID",
    dataIndex: "id",
  },
  {
    title: "Image",
    dataIndex: "image",
    render: (image: string) => (
      <Image
        src={image}
        alt="User"
        width={80}
      />
    ),
  },
  {
    title: "Name",
    dataIndex: "name",
  },
  {
    title: "Age",
    dataIndex: "age",
  },
  {
    title: "Action",
    render: (_: any, record: any) => (
      <>
        <Button type="primary" style={{ marginRight: 10 }}>
          Edit
        </Button>
        <Button danger>
          Delete
        </Button>
      </>
    ),
  },
];

const data = [
  {
    key: 1,
    id: 1,
    image: "https://i.pravatar.cc/150?img=1",
    name: "John",
    age: 25,
  },
  {
    key: 2,
    id: 2,
    image: "https://i.pravatar.cc/150?img=2",
    name: "Anna",
    age: 30,
  },
  {
    key: 3,
    id: 3,
    image: "https://i.pravatar.cc/150?img=3",
    name: "David",
    age: 28,
  },
];

export default function UserTable() {
  return (
    <Table
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 3
       }}
    />
  );
}