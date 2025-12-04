import { Modal, Input, Form } from 'antd';
import { useEffect } from 'react';
import { useForm } from '../../../hooks';

const newClienteForm = {
  full_name: '',
  country: '',
  adress: '',
  dpi: '',
  email: '',
  phone: '',
};

export const ModalCliente = ({ open, onCancel, onSave, cliente, loading }) => {
  const {
    full_name,
    country,
    adress,
    dpi,
    email,
    phone,
    formState,
    onInputChange,
    onResetForm,
  } = useForm(newClienteForm);

  useEffect(() => {
    if (open) {
      if (cliente) {
        onResetForm({
          full_name: cliente.nombre,
          country: cliente.pais,
          adress: cliente.direccion,
          dpi: cliente.dpi,
          email: cliente.email,
          phone: cliente.telefono,
        });
      } else {
        onResetForm(newClienteForm);
      }
    }
  }, [open, cliente]);

  useEffect(() => {
    if (!open) {
      onResetForm(newClienteForm);
    }
  }, [open]);

  const handleOk = () => {
    onSave(formState);
  };

  const handleClose = () => {
    if (!loading) {
      onResetForm(newClienteForm);
      onCancel();
    }
  };

  return (
    <Modal
      title={cliente?.key ? "Editar cliente" : "Nuevo cliente"}
      open={open}
      onOk={handleOk}
      onCancel={handleClose}
      confirmLoading={loading}
      destroyOnClose
      okText={cliente?.key ? "Actualizar" : "Crear"}
      cancelText="Cancelar"
      centered
    >
      <Form layout="vertical">
        <Form.Item label="Nombre completo" required>
          <Input 
            name="full_name" 
            value={full_name} 
            onChange={onInputChange}
            disabled={loading}
            placeholder='Nombre de la empresa'
          />
        </Form.Item>

        <Form.Item label="País" required>
          <Input 
            name="country" 
            value={country} 
            onChange={onInputChange}
            disabled={loading}
            placeholder='País'
          />
        </Form.Item>

        <Form.Item label="Dirección" required>
          <Input 
            name="adress" 
            value={adress} 
            onChange={onInputChange}
            disabled={loading}
            placeholder='Direccion de la empresa'
          />
        </Form.Item>

        <Form.Item label="DPI" required>
          <Input 
            name="dpi" 
            value={dpi} 
            onChange={onInputChange}
            disabled={loading}
            placeholder='DPI'
          />
        </Form.Item>

        <Form.Item label="Correo" required>
          <Input 
            name="email" 
            value={email} 
            onChange={onInputChange}
            type="email"
            disabled={loading}
            placeholder='correo@correo.com'
          />
        </Form.Item>

        <Form.Item label="Teléfono" required>
          <Input 
            name="phone" 
            value={phone} 
            onChange={onInputChange}
            disabled={loading}
            placeholder='50212345678'
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};