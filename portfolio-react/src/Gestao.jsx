import {useState, useEffect} from 'react';
import API from './api.js';
import NovoProjeto from './NovoProjeto.jsx'
import CardProjetoE from './CardProjetoE.jsx';

function Gestao(){
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [token, setToken] = useState(localStorage.getItem('token') ?? '');
    const[erro, setErro] = useState('');
    const [projetos, setProjetos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [excluindoId, setExcluindoId] = useState(null);

    

   async function entrar(e) {
    e.preventDefault();
    setErro('');

    try {
        const resposta = await fetch(API + '/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email,
                senha: senha
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.erro || 'Não foi possível realizar o login.');
        }

        localStorage.setItem('token', dados.token);
        setToken(dados.token);

    }catch (falha) {
    if (
        falha instanceof TypeError ||
        falha.name === 'TypeError' ||
        falha.message.toLowerCase().includes('fetch')
    ) {
        setErro(
            'Não foi possível conectar ao servidor. ' +
            'O login está temporariamente indisponível. Tente novamente mais tarde.'
        );
    } else {
        setErro('Não deu para entrar: ' + falha.message);
    }
}
}
    async function buscarProjetos() {
        setCarregando(true);
        setErro('')
        
    try{
      const responta = await(fetch(API + '/api/projetos/todos', {headers: {
                Authorization: `Bearer ${token}`
            }}));
            const dados = await responta.json();
      if (!responta.ok) {
        
        throw new Error(dados.erro || 'Erro ao buscar projetos');
}
     
      setProjetos(dados);

    }catch(falha){
      if (falha instanceof TypeError) {
        setErro(
            'Não foi possível conectar ao servidor. ' +
            'A área de gestão está temporariamente indisponível.'
        );
    } else {
        setErro('Não deu para carregar os projetos: ' + falha.message);
    }
    }finally {
        setCarregando(false);
    }   
    
  }

  
   useEffect(() => {
        if (token) {
            buscarProjetos();
        } else {
            setProjetos([]);
        }
    }, [token]);


    async function excluirProjeto(id) {
        const confirmar = window.confirm(
            'Deseja realmente excluir este projeto?'
        );

        if (!confirmar) return;

        setErro('');
        setExcluindoId(id);

        try {
            const resposta = await fetch(API + '/api/projetos/' + id, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (!resposta.ok) {
                const dados = await resposta.json();
                throw new Error(dados.erro || 'Erro ao excluir projeto');
            }

            setProjetos((atual) =>
                atual.filter((projeto) => projeto.id !== id)
            );

        } catch (falha) {
            if (falha instanceof TypeError) {
        setErro(
            'Não foi possível conectar ao servidor. ' +
            'A área de gestão está temporariamente indisponível.'
        );
    } else {
        setErro('Não deu para carregar os projetos: ' + falha.message);
    }
        } finally {
            setExcluindoId(null);
        }
    }


    function sair(){
        localStorage.removeItem('token');
        setToken('');
    }
    if(!token){
    return(
        <section className="gestao">
            <h2>Gestão</h2>
            <form onSubmit={entrar}>
                <label>
                    E-mail 
                    <input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>
                <label>
                    Senha 
                    <input name="senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
                </label>
                <button type="submit">Entrar</button>
            </form>
            {erro && <p className="erro">{erro}</p>}
        </section>
    );}


return(
    <section className="gestao">
        <h2>Gestão</h2>
        <p> Você entrou. O token está guardado.</p>
        <h2>Lista de Projetos</h2>
        {carregando && <p>Carregando projetos...</p>}
{erro && <p className="erro">{erro}</p>}
        <div className="cards">
    {projetos.map((p) => (
        <CardProjetoE
            key={p.id}
            nome={p.nome}
            descricao={p.descricao}
            tecnologias={p.tecnologias}
            link_github={p.link_github}
            ano={p.ano}
            status={p.status}
            onExcluir={() => excluirProjeto(p.id)}
            excluindo={excluindoId === p.id}
        />
    ))}
</div>
        <NovoProjeto
    token={token}
    onCriado={buscarProjetos}
/>
        <button onClick={sair}>Sair</button>
    </section>
)
}
export default Gestao;