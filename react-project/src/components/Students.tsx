import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { StudentService, type IStudent } from "../services/Student";
import { Button, Popconfirm, Table } from "antd";
import { Link } from "react-router";

const Students = () => {
  const queryClient = useQueryClient();
  const { data: students } = useQuery({
    queryKey: ["students"],
    queryFn: StudentService.fetchStudents,
  });
  const mutation = useMutation({
    mutationFn: StudentService.deleteStudent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
    }
  })

  const handleDelete = (id: number) => async () => {
    mutation.mutate(id);
  }

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "MSSV",
      dataIndex: "mssv",
      key: "mssv",
    },
    {
      title: "Actions",
      render: (_: undefined, student: IStudent) => (
        <div>
          <Link to={`/update-student/${student.id}`}>
            <Button type="primary">Update</Button>
          </Link>
          <Popconfirm
            title="Delete the student"
            description="Are you sure to delete this student?"
            onConfirm={handleDelete(student.id)}
          >
            <Button type="primary" danger>Delete</Button>
          </Popconfirm>
        </div>
      ),
    },
  ];
  return (
    <div>
      <Table dataSource={students} columns={columns} rowKey="id" />
    </div>
  );
};

export default Students;
