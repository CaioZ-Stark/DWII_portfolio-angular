import { useState } from 'react';
import API from './api.js';

function NovoProjeto({token}){
    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState('');
    const [tecnologias, setTecnologias] = useState('');
    const [aviso, setAviso] = useState('');
    const [erro, setErro] = useState('');

    async function salvar(e) {
        e.preventDefault();
        setAviso('');
        setErro('');
        try{
            const responta = await fetch(API + '/api/projetos', {
                method:'POST',
                headers: {'Content-Type' : 'application/json', 'Authorization': 'Bearer' + token},
                body: JSON.stringify({ nome: nome, descricao: descricao, tecnologias: tecnologias}),
            });
            const dados = await responta.json();
            if(!responta.ok){
                throw new Error(dados.erro);
            }
            setAviso('Projeto ' + dados.id + ' cadastrado.');
            setNome('');
            setDescricao('');
            setTecnologias('');
        }catch(falha){
            setErro('Não deu para salvaar: ' + falha.message);
        }
    }
    return(
        <form on onSubmit={salvar}>
            <h3>Novo Projeto</h3>
            <labe>
                Nome
                <input name='nome' value={nome} onChange={(e) => setNome(e.target.value)} />
            </labe>
            
            <labe>
                Descrição
                <input name='descricao' value={descricao} onChange={(e) => setDescricao(e.target.value)} />
            </labe>
            
            <labe>
                Tecnologias
                <input name='tecnologias' value={tecnologias} onChange={(e) => setTecnologias(e.target.value)} />
            </labe>
            
            <button type='submit'>Salvar</button>
            {aviso && <p className="aviso">{aviso}</p>}
            {erro && <p className="erro">{erro}</p>}
        </form>
    );
}
export default NovoProjeto;