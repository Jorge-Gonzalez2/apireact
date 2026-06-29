import React, { useState, useEffect } from 'react';

export default function ListaUsuariosFetch() {
  const [usuarios, setUsuarios] = useState([]);
  const [carga, setCarga] = useState(true);

  useEffect(() => {
    async function cargarDatos(){
      try{
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!respuesta.ok) {
          throw new Error('Error al obtener datos');
        }
        const datos = await respuesta.json();
        setUsuarios(datos);
      } catch (error) {
        console.error("Error con Fetch:", error);
      } finally {
        setCarga(false);
      }
    }
    cargarDatos();
  },[]);

  if (carga) return <p>Cargando usuarios con Fetch...</p>;

  return (
    <div>
      <h2>Lista con Fetch</h2>
      <ul>
        {usuarios.map(usuario => (
          <li key={usuario.id}>{usuario.name}</li>
        ))}
      </ul>
    </div>
  )
}