import { useMutation } from "@tanstack/react-query";
import { Button, Form, Input } from "antd";
import toast from "react-hot-toast";
import {
  authServices,
  type ILoginPayload,
} from "../services/auth";

const Login = () => {
  const mutation = useMutation({
    mutationFn: authServices.Login,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      toast.success("Login successfully");
    },
  });

  const handleLogin = (data: ILoginPayload) => {
    mutation.mutate(data);
  };
  return (
    <div>
      <Form onFinish={handleLogin}>
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: "Please input your email!" }]}
        >
          <Input type="email" />
        </Form.Item>
        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Login
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Login;
