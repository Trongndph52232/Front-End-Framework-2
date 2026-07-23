import { Form, Input, Button, InputNumber } from "antd";

export default function Lab3() {
  const submit1 = (val: any) => {
    console.log("bai 1", val);
  };

  const submit2 = (val: any) => {
    console.log("bai 2", val);
  };

  const submit3 = (val: any) => {
    console.log("sp: ", val);
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Bai 1: Login</h3>
      <Form onFinish={submit1} layout="vertical">
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: "nhap email" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Pass"
          name="password"
          rules={[{ required: true, message: "nhap pass" }]}
        >
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          Login
        </Button>
      </Form>

      <h3>Bai 2: Register</h3>
      <Form onFinish={submit2} layout="vertical">
        <Form.Item label="Name" name="name">
          <Input />
        </Form.Item>
        <Form.Item
          label="Email"
          name="email"
          rules={[{ type: "email", message: "email sai" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item label="Phone" name="phone">
          <Input />
        </Form.Item>
        <Form.Item
          label="Pass"
          name="password"
          rules={[{ min: 6, message: "pass it nhat 6 ki tu" }]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item
          label="Confirm Pass"
          name="confirm"
          dependencies={["password"]}
          rules={[
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("pass khong giong nhau"));
              },
            }),
          ]}
        >
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          Dang ky
        </Button>
      </Form>

      <h3>Bai 3: Them SP</h3>
      <Form onFinish={submit3} layout="vertical">
        <Form.Item label="Ten SP" name="name">
          <Input />
        </Form.Item>
        <Form.Item label="Gia" name="price">
          <InputNumber />
        </Form.Item>
        <Form.Item label="So luong" name="qty">
          <InputNumber />
        </Form.Item>
        <Form.Item label="Mo ta" name="desc">
          <Input.TextArea />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          Add
        </Button>
      </Form>
    </div>
  );
}
