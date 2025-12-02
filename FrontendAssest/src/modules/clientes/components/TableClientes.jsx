import React, { useEffect, useState } from "react";
import { Flex, Space, Table, Tag } from "antd";
import { takApi } from "../../../api";
import { DeleteOutlined, EditOutlined } from "@mui/icons-material";

const { Column } = Table;

export const TableClientes = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadClientes = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const { data } = await takApi.get("/clients", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const lista = data.data ?? data;

      const mapped = lista.map((c) => ({
        key: c.clientId,
        nombre: c.fullName,
        dpi: c.dpi,
        pais: c.country,
        direccion: c.adress,
        email: c.email,
        telefono: c.phone,
      }));

      setData(mapped);
    } catch (error) {
      console.error("Error cargando clientes", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClientes();
  }, []);

  return (
    <Table dataSource={data} loading={loading} style={{ width: "100%" }}>
      <Column title="Nombre" dataIndex="nombre" key="nombre" />
      <Column title="DPI" dataIndex="dpi" key="dpi" />
      <Column title="País" dataIndex="pais" key="pais" />
      <Column title="Dirección" dataIndex="direccion" key="direccion" />
      <Column title="Email" dataIndex="email" key="email" />
      <Column title="Teléfono" dataIndex="telefono" key="telefono" />

      <Column
        title="Acciones"
        key="action"
        render={(_, record) => (
          <Space size="middle">
            <a><EditOutlined /></a>
            <a><DeleteOutlined /></a>
          </Space>
        )}
      />
    </Table>
  );
};
