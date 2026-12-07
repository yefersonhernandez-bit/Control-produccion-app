import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import './App.css';

function App() {
  const [estado, setEstado] = useState('Probando conexión con Supabase...');

  useEffect(() => {
    async function probarConexion() {
      // Consulta el servicio de autenticación; responde sin necesitar tablas creadas
      const { error } = await supabase.auth.getSession();

      if (error) {
        setEstado(`❌ Error de conexión: ${error.message}`);
      } else {
        setEstado('✅ ¡Conexión exitosa con Supabase! El proyecto está listo.');
      }
    }

    probarConexion();
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>Control de Producción App</h1>
      <p style={{ fontSize: '1.2rem', marginTop: '1rem' }}>{estado}</p>
    </div>
  );
}

export default App;
