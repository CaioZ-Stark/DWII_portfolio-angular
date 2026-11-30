
import { useState, useEffect } from 'react';
import API from './api.js';

function CardCatalogo() {
    const [catalogo, setCatalogo] = useState([]);
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(true);

    async function buscarCatalogo() {
        setCarregando(true);
        setErro('');

        try {
            const resposta = await fetch(API + '/api/tecnologias');

            if (!resposta.ok) {
                throw new Error('A API respondeu ' + resposta.status);
            }

            const dados = await resposta.json();
            setCatalogo(dados);

        } catch (falha) {
            setErro('Não deu para carregar as tecnologias: ' + falha.message);
        } finally {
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
