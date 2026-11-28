import { useQuery } from "@tanstack/react-query";
import React from "react";
import { ProductService } from "../services/Product";
import { Table } from "antd";

const Students = () => {
  const {
    data: students,
  } = useQuery({
    queryKey: ["students"],
    queryFn: ProductService.fetchStudents,
  });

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
  ];
  return (
    <div>
      <Table dataSource={students} columns={columns} />
    </div>
  );
};

export default Students;
