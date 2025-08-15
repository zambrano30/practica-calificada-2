import { useState, useEffect } from "react";
import axios from "axios";


export function ImagesContainer(){
    const [image, setImages] = useState([])

    useEffect(()=>{
        axios.get("https://api.pexels.com/v1/search",{
            headers: {
                Authorization: import.meta.env.VITE_MY_API_KEY,
            }
        }).then(response=>{
            console.log("Respuesta Completa", response)
            console.log("Solo Datos", response.data)
            setImages(response.data.photos[0]);
        }).catch(error=>{
            console.error("Error al obtener los datos", error)

        });
    },[])
    return(
        <>
              <div>
      <h1>Foto Curada</h1>
      {image ? (
        <>
          <img src={image.src.medium} alt={image.alt} />
          <p>Fotógrafo: {image.photographer}</p>
        </>
      ) : (
        <p>Cargando...</p>
      )}
    </div>
        </>
    )
    
}