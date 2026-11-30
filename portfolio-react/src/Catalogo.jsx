import { useState, useEffect } from 'react';
import API from './api.js';

function CardCatalogo() {
    const [catalogo, setCatalogo] = useState([]);
    const [erro, setErro] = useState('');

    async function buscarCatalogo(){
    try{
        const responta = await(fetch(API + '/api/tecnologias'));
    if(!responta.ok){
      throw new Error('a API respondeu' + responta.status);
    }
    const dados = await responta.json();
    setCatalogo(dados);
    }catch(falha){
      setErro('Não deu para carregar as tecnologias: ' + falha.message);
    }}
    useEffect(() => {
    buscarCatalogo();
}, []);
    return (
        <section className="catalogo">
            <h2>Catalogo </h2>
            <ul>
                
               {erro && <li className="erro">{erro}</li>}
                {catalogo.map((t) => (
                    <li key={t.id}>
                        {t.nome} · {t.categoria}
                    </li>
                ))}
                
            </ul>
        </section>
    );
}

export default CardCatalogo;