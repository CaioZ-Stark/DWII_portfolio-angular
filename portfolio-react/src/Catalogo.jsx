
import { useState, useEffect } from 'react';
import API from './api.js';

function CardCatalogo() {
    const [catalogo, setCatalogo] = useState([]);
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [copia, setCopia] = useState(false);

    async function buscarCatalogo() {
        setCarregando(true);
        setErro('');
        setCopia(false);
        try {
            const resposta = await fetch(API + '/api/tecnologias');

            if (!resposta.ok) {
                throw new Error('A API respondeu ' + resposta.status);
            }

            const dados = await resposta.json();
            setCatalogo(dados);

        } catch (falha) {
        try{
            const respontacopia = await fetch(`${import.meta.env.BASE_URL}catalogo.json`);
      
            if(!respontacopia.ok){
                throw new Error('Não foi possível carregar a cópia.');
        }
            const dadosReserva = await respontacopia.json();

        setCatalogo(dadosReserva);
        setCopia(true);
      }catch(erroReserva){
      setCatalogo([]);
        setErro('Não foi possível carregar os Catalogo. ' + 'A API e a cópia de reserva estão indisponíveis.');
    } }finally {
       setCarregando(false);
      } 
    }

    useEffect(() => {
        buscarCatalogo();
    }, []);

    return (
        <section className="catalogo">
            <h2>Catálogo</h2>

            {carregando && <p>Carregando tecnologias...</p>}
            {copia && (<p className="aviso"> A API está indisponível. Estamos exibindo uma cópia de reserva dos Catalogo.</p>)}
            {erro && <p className="erro">{erro}</p>}

            {!carregando && !erro && (
                <ul>
                    {catalogo.map((t) => (
                        <li key={t.id}>
                            {t.nome} · {t.categoria}
                        </li>
                    ))}
                </ul>
            )}

            {!carregando && !erro && catalogo.length === 0 && (
                <p>Nenhuma tecnologia cadastrada.</p>
            )}
        </section>
    );
}

export default CardCatalogo;
