import { useState } from 'react';
import API from './api.js';

function NovoProjeto({token, onCriado}){
    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState('');
    const [tecnologias, setTecnologias] = useState('');
    const [aviso, setAviso] = useState('');
    const [erro, setErro] = useState('');
    const [ano, setAno] = useState('');
    const [link_github, setLink] = useState('');
    const [status, setStatus] = useState('publicado');

    async function salvar(e) {
        e.preventDefault();
        setAviso('');
        setErro('');
        try{
            const responta = await fetch(API + '/api/projetos', {
                method:'POST',
                headers: {'Content-Type' : 'application/json', 'Authorization': 'Bearer ' + token},
                body: JSON.stringify({ nome: nome, descricao: descricao, tecnologias: tecnologias, ano:ano, link_github:link_github, status:status }),
            });
            const dados = await responta.json();
            if(!responta.ok){
                throw new Error(dados.erro);
            }
            setAviso('Projeto ' + dados.id + ' cadastrado.');
            setNome('');
            setDescricao('');
            setTecnologias('');
            setAno('');
            setLink('');
            setStatus('publicado');
            if (onCriado) {
            await onCriado();
            }
        }catch (falha) {
    if (falha instanceof TypeError) {
        setErro(
            'Não foi possível conectar ao servidor. ' +
            'O cadastro está temporariamente indisponível.'
        );
    } else {
        setErro('Não deu para salvar: ' + falha.message);
    }
}
        
    }
    return(
        <form onSubmit={salvar}>
            <h3>Novo Projeto</h3>
            <label>
                Nome
                <input name='nome' value={nome} onChange={(e) => setNome(e.target.value)} />
            </label>
            
            <label>
                Descrição
                <input name='descricao' value={descricao} onChange={(e) => setDescricao(e.target.value)} />
            </label>
            
            <label>
                Tecnologias
                <input name='tecnologias' value={tecnologias} onChange={(e) => setTecnologias(e.target.value)} />
            </label>
            <label>
                Ano
                <input name='ano' type="number" min="1980" max="2026" value={ano} onChange={(e) => setAno(e.target.value)} />
            </label>
            <label>
                Link do Github
                <input name='link_github' type="url" value={link_github} onChange={(e) => setLink(e.target.value)} />
            </label>
            <label>
                Status do Projeto
                <select name="status" value={status}
                    onChange={(e) => setStatus(e.target.value)}>
                <option value="publicado">publicado</option>
                <option value="rascunho">rascunho</option>
                <option value="arquivado">arquivado</option>
                </select>
            </label>
            
            <button type='submit'>Salvar</button>
            {aviso && <p className="aviso">{aviso}</p>}
            {erro && <p className="erro">{erro}</p>}
        </form>
    );
}
export default NovoProjeto;