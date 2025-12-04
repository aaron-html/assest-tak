import { useEffect, useState } from 'react';
import { Button, Space, Table, Tooltip, message } from 'antd';
import { takApi } from '../../../api';
import { DeleteOutlined, EditOutlined, ContactsOutlined } from '@mui/icons-material';
import { ModalCliente } from './ModalCliente';
import { ModalContactos } from './ModalContactos';

const { Column } = Table;

export const TableClientes = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isContactosModalOpen, setIsContactosModalOpen] = useState(false);
  const [selectCliente, setSelectCliente] = useState(null);
  const [savingCliente, setSavingCliente] = useState(false);

  const nuevoCliente = () => {
    setSelectCliente(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectCliente(null);
  };

  const editarCliente = (cliente) => {
    setSelectCliente(cliente);
    setIsModalOpen(true);
  };

  const verContactos = (cliente) => {
    setSelectCliente(cliente);
    setIsContactosModalOpen(true);
  };

  const closeContactosModal = () => {
    setIsContactosModalOpen(false);
    setSelectCliente(null);
  };

  const handleSaveCliente = async (formData) => {
    setSavingCliente(true);
    try {
      if (selectCliente) {
        await takApi.put(`/clients/${selectCliente.key}`, {
          fullName: formData.full_name,
          country: formData.country,
          adress: formData.adress,
          dpi: formData.dpi,
          email: formData.email,
          phone: formData.phone,
        });
        message.success('Cliente actualizado correctamente');
      } else {
        await takApi.post('/clients', {
          fullName: formData.full_name,
          country: formData.country,
          adress: formData.adress,
          dpi: formData.dpi,
          email: formData.email,
          phone: formData.phone,
        });
        message.success('Cliente creado correctamente');
      }
      
      closeModal();
      loadClientes();
    } catch (error) {
      message.error( selectCliente ? 'Error al actualizar el cliente' : 'Error al crear el cliente' );
    } finally {
      setSavingCliente(false);
    }
  };

  const handleDeleteCliente = async (cliente) => {
    try {
      await takApi.delete(`/clients/${cliente.key}`);
      message.success('Cliente eliminado correctamente');
      loadClientes();
    } catch (error) {
      message.error('Error al eliminar el cliente');
    }
  };

  const loadClientes = async () => {
    setLoading(true);
    try {
      const { data } = await takApi.get("/clients");

      const clientes = data.data;

      const mapped = clientes.map((c) => ({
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
      message.error("Error al cargar los clientes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClientes();
  }, []);

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>Clientes</h3>
        <Tooltip title="Nuevo cliente">
          <Button onClick={nuevoCliente}>
            <EditOutlined />
          </Button>
        </Tooltip>
      </div>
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
              <Tooltip title="Ver contactos">
                <Button 
                  icon={<ContactsOutlined />} 
                  onClick={() => verContactos(record)}
                />
              </Tooltip>
              <Tooltip title="Editar cliente">
                <Button 
                  icon={<EditOutlined />} 
                  onClick={() => editarCliente(record)} 
                />
              </Tooltip>
              <Tooltip title="Eliminar cliente">
                <Button 
                  icon={<DeleteOutlined />} 
                  onClick={() => handleDeleteCliente(record)}
                  danger
                />
              </Tooltip>
            </Space>
          )}
        />
      </Table>      
      <ModalCliente
        open={isModalOpen}
        onCancel={closeModal}
        onSave={handleSaveCliente}
        cliente={selectCliente}
        loading={savingCliente}
      />
      <ModalContactos
        open={isContactosModalOpen}
        onCancel={closeContactosModal}
        cliente={selectCliente}
      />
    </>
  );
};