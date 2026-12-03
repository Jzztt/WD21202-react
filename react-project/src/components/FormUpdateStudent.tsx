import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { StudentService, type IStudent } from "../services/Student";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, Form, Input } from "antd";

const FormUpdateStudent = () => {
  const { id } = useParams();
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const navigation = useNavigate();

  if (!id) {
    return <div> Product not Found</div>;
  }

  const { data: student } = useQuery({
    queryKey: ["student", id],
    queryFn: () => StudentService.getStudentById(Number(id)),
  });

  useEffect(() => {
    if (!student?.id) return;
    form.setFieldsValue(student);
  }, [student, id]);

  const mutation = useMutation({
    mutationFn: (data: Omit<IStudent, "id">) =>
      StudentService.updateStudent(data, Number(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      navigation('/students')
    },
  });

  const handleUpdateStudent = () => {
    mutation.mutate(form.getFieldsValue());
  };

  return (
    <div>
      <Form onFinish={handleUpdateStudent} form={form}>
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: "Please input your name!" }]}
        >
          <Input type="text" />
        </Form.Item>
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: "Please input your email!" }]}
        >
          <Input type="email" />
        </Form.Item>
        <Form.Item
          label="MSSV"
          name="mssv"
          rules={[{ required: true, message: "Please input your MSSV!" }]}
        >
          <Input type="text" />
        </Form.Item>
        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default FormUpdateStudent;
