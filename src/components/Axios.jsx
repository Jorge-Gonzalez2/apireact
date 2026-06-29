import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ListaUsuariosAxios(){
    const [usuarios, setUsuarios] = useState([]);
    const [carga, setCarga] = useState(true);

    useEffect(()=>{
        async function cargarDatos() {
            try{
                const respuesta = await axios.get('https://jsonplaceholder.typicode.com/users');
                setUsuarios(respuesta.data);
            } catch (error) {
                console.error("Error con Axios:", error.mensage);
            } finally {
                setCarga(false);
            }
        }
        cargarDatos()
    }, []);

    if (carga) return <p>Cargando usuarios con Axios...</p>
    return(
        <div>
            <h2>Lista con Axios</h2>
            <ul>
                {usuarios.map(usuario => (
                <li key={usuario.id}>
                    {usuario.name}
                </li>
                ))}
            </ul>
        </div>
    )
}