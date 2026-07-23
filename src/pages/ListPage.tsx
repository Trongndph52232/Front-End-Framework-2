import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Table, Button, Image, Popconfirm, message } from "antd";
import axios from "axios";
import { Link } from "react-router-dom";

export default function ListPage() {
const queryClient = useQueryClient();
  const{ data, isLoading } = useQuery({
    queryKey : ["courses"],
    queryFn : async () => {
      const res = await axios.get("http://localhost:3000/courses");
      return res.data;
    },
  });
  const deleteMutation = useMutation({
    mutationFn: (id: number) =>
      axios.delete(`http://localhost:3000/courses/${id}`),
    onSuccess: () => {
      message.success("Xoa thanh cong");
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
    },
  });
  const columns = [
    {
      title: "tieu de",
      dataIndex:"title",
    },
     {
      title: "thoi luong",
      dataIndex:"duration",
    },
     {
      title: "hinh anh",
      dataIndex:"thumbnail",
      render: (img: string) => <Image width={80} src={img} />
    },
     {
      title: "danh muc",
      dataIndex:"category",
    },
    {
      title: "hanh dong",
      render:(_: any,record: any) => (
        <>
        <Link to={`/edit/${record.id}`}>
        <Button type="primary">sua</Button>
        </Link>

        <Popconfirm
        title="xoa khoa hoc?"
        onConfirm={() => deleteMutation.mutate(record.id)}
        >
          <Button danger>xoa</Button>
        </Popconfirm>
        </>
      ),
    },
  ];

 return (
  <Table
    rowKey="id"
    columns={columns}
    dataSource={data}
    loading={isLoading}
    />

  
  );
}




