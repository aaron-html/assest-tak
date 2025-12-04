import { Modal, Table, Button, Space, Tooltip, message, Input, Form } from "antd";
import { useState, useEffect } from "react";
import { takApi } from "../../../api";
import { DeleteOutlined, EditOutlined } from "@mui/icons-material";
import { useForm } from "../../../hooks";

const { Column } = Table;

const newContactoForm = {
  first_name: '',
  last_name: '',
  country: '',
  dpi: '',
  email: '',
  phone: '',
};

export const ModalContactos = ({ open, onCancel, cliente }) => {
  const [contactos, setContactos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [savingContacto, setSavingContacto] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectContacto, setSelectContacto] = useState(null);

  const {
    first_name,
    last_name,
    country,
    dpi,
    email,
    phone,
    formState,
    onInputChange,
    onResetForm,
  } = useForm(newContactoForm);

  const loadContactos = async () => {
    if (!cliente) return;

    setLoading(true);
    try {
      const { data } = await takApi.get(`/contacts?clientId=${cliente.key}`);

      const mapped = data.data.map((c) => ({
        key: c.contactId,
        nombre: c.firstName,
        apellidos: c.lastName,
        country: c.country,
        dpi: c.dpi,
        email: c.email,
        telefono: c.phone,
      }));

      setContactos(mapped);
    } catch (error) {
      console.error("Error cargando contactos", error);
      message.error("Error al cargar los contactos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && cliente) {
      loadContactos();
    }
  }, [open, cliente]);

  useEffect(() => {
    if (isFormModalOpen) {
      if (selectContacto) {
        onResetForm({
          first_name: selectContacto.nombre,
          last_name: selectContacto.apellidos,
          country: selectContacto.country,
          dpi: selectContacto.dpi,
          email: selectContacto.email,
          phone: selectContacto.telefono,
        });
      } else {
        onResetForm(newContactoForm);
      }
    }
  }, [isFormModalOpen, selectContacto]);

  useEffect(() => {
    if (!isFormModalOpen) {
      onResetForm(newContactoForm);
    }
  }, [isFormModalOpen]);

  const nuevoContacto = () => {
    setSelectContacto(null);
    setIsFormModalOpen(true);
  };

  const editarContacto = (contacto) => {
    setSelectContacto(contacto);
    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    onResetForm(newContactoForm);
    setIsFormModalOpen(false);
    setSelectContacto(null);
  };

  const handleSaveContacto = async () => {
    setSavingContacto(true);
    try {
      if (selectContacto) {
        await takApi.put(`/contacts/${selectContacto.key}`, {
            firstName: formState.first_name,
            lastName: formState.last_name,
            country: formState.country,
            dpi: formState.dpi,
            email: formState.email,
            phone: formState.phone,
          }
        );
        message.success('Contacto actualizado correctamente');
      } else {
        await takApi.post(`/contacts`, {
          clientId: cliente.key,
          firstName: formState.first_name,
          lastName: formState.last_name,
          country: formState.country,
          dpi: formState.dpi,
          email: formState.email,
          phone: formState.phone,
        });
        message.success('Contacto creado correctamente');
      }

      onResetForm(newContactoForm);
      closeFormModal();
      loadContactos();
    } catch (error) {
      message.error( selectContacto ? 'Error al actualizar el contacto' : 'Error al crear el contacto' );
    } finally {
      setSavingContacto(false);
    }
  };

  const handleDeleteContacto = async (contacto) => {
    try {
      await takApi.delete(`/contacts/${contacto.key}`);
      message.success('Contacto eliminado correctamente');
      loadContactos();
    } catch (error) {
      message.error('Error al eliminar el contacto');
    }
  };

  return (
    <>
      <Modal
        title={`Contactos de ${cliente?.nombre || ''}`}
        open={open}
        onCancel={onCancel}
        footer={[
          <Button key="close" onClick={onCancel}>
            Cerrar
          </Button>,
        ]}
        width={900}
        destroyOnClose
      >
        <div style={{ marginBottom: 16 }}>
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={nuevoContacto}
          >
            Nuevo Contacto
          </Button>
        </div>

        <Table
          dataSource={contactos}
          loading={loading}
          pagination={{ pageSize: 5 }}
          scroll={{ x: 800 }}
        >
          <Column title="Nombre" dataIndex="nombre" key="nombre" />
          <Column title="Apellidos" dataIndex="apellidos" key="apellidos" />
          <Column title="País" dataIndex="country" key="country" />
          <Column title="DPI" dataIndex="dpi" key="dpi" />
          <Column title="Email" dataIndex="email" key="email" />
          <Column title="Teléfono" dataIndex="telefono" key="telefono" />
          <Column
            title="Acciones"
            key="action"
            width={120}
            fixed="right"
            render={(_, record) => (
              <Space size="small">
                <Tooltip title="Editar contacto">
                  <Button
                    size="small"
                    icon={<EditOutlined />}
                    onClick={() => editarContacto(record)}
                  />
                </Tooltip>
                <Tooltip title="Eliminar contacto">
                  <Button
                    size="small"
                    icon={<DeleteOutlined />}
                    onClick={() => handleDeleteContacto(record)}
                    danger
                  />
                </Tooltip>
              </Space>
            )}
          />
        </Table>
      </Modal>

      <Modal
        title={selectContacto?.key ? 'Editar contacto' : 'Nuevo contacto'}
        open={isFormModalOpen}
        onOk={handleSaveContacto}
        onCancel={closeFormModal}
        confirmLoading={savingContacto}
        destroyOnClose
        okText={selectContacto?.key ? 'Actualizar' : 'Crear'}
        cancelText="Cancelar"
      >
        <Form layout="vertical">
          <Form.Item label="Nombre" required>
            <Input
              name="first_name"
              value={first_name}
              onChange={onInputChange}
              disabled={savingContacto}
              placeholder="Nombres"
            />
          </Form.Item>

          <Form.Item label="Apellidos" required>
            <Input
              name="last_name"
              value={last_name}
              onChange={onInputChange}
              disabled={savingContacto}
              placeholder="Apellidos"
            />
          </Form.Item>

          <Form.Item label="País" required>
            <Input
              name="country"
              value={country}
              onChange={onInputChange}
              disabled={savingContacto}
              placeholder="País"
            />
          </Form.Item>

          <Form.Item label="DPI" required>
            <Input
              name="dpi"
              value={dpi}
              onChange={onInputChange}
              disabled={savingContacto}
              placeholder="DPI"
            />
          </Form.Item>

          <Form.Item label="Email" required>
            <Input
              name="email"
              value={email}
              onChange={onInputChange}
              type="email"
              disabled={savingContacto}
              placeholder="correo@ejemplo.com"
            />
          </Form.Item>

          <Form.Item label="Teléfono" required>
            <Input
              name="phone"
              value={phone}
              onChange={onInputChange}
              disabled={savingContacto}
              placeholder="50212345678"
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};
