import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Table, Input, Image, Button } from "antd";
import axios from "axios";
import { useState } from "react";

export default function Lab4() {
  const queryClient = useQueryClient();
  const [keyword, setkeyword] = useState("");

  const { data } = useQuery({
    queryKey: ["stories"],
    queryFn: async () => {
      const r = await axios.get("http://localhost:3000/stories");
      return r.data;
    },
  });

  const xoa = useMutation({
    mutationFn: (id: any) =>
      axios.delete(`http://localhost:3000/stories/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["story"] });
    },
  });

  const columns = [
    { title: "Ten", dataIndex: "title" },
    {
      title: "Anh",
      dataIndex: "cover",

      render: (url: any) =>
        url ? <Image src={url} width={60} /> : "Ko có ảnh",
    },
    {
      title: "Ngay tao",
      dataIndex: "createdAt",

      render: (d: any) => (d ? new Date(d).toLocaleDateString("vi-VN") : ""),
    },
    {
      title: "Action",

      render: (r: any) => (
        <Button danger size="small" onClick={() => xoa.mutate(r.id)}>
          Xóa
        </Button>
      ),
    },
  ];

  const loctim = data?.filter((item: any) =>
    item.title.toLowerCase().includes(keyword.toLowerCase()),
  );
  return (
    <div style={{ padding: 20 }}>
      <Input
        placeholder="tim kiem truyen.."
        onChange={(e) => setkeyword(e.target.value)}
        style={{ width: 300 }}
      />
      <br />
      <br />
      <Table
        rowKey="id" columns={columns} dataSource={loctim} pagination={{ pageSize: 5 }}
      />
    </div>
  );
}
