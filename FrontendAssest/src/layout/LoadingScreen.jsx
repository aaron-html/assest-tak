import { Spin } from 'antd';

export const LoadingScreen = () => {
  return (
    <Spin
      tip="Cargando..."
      size="large"
      fullscreen
    />
  );
};