import { useState, useEffect } from 'react';
import API from './api.js';
import CardProjeto from './CardProjeto.jsx';
import Contato from './Contato.jsx';
import CardCatalogo from './Catalogo.jsx';
function Inicio(){
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [copia, setCopia] = useState(false);

  async function buscarProjetos() {
    setCarregando(true);
    setErro('');
    setCopia(false);
    try{
      const responta = await(fetch(API + '/api/projetos'));
      if (!responta.ok){
        throw new Error('a API respondeu' + responta.status);
      }
      const dados = await responta.json();
      setProjetos(dados);

    }catch(falha){
      
      try{
        const respontacopia = await fetch(`${import.meta.env.BASE_URL}projetos.json`);
      
        if(!respontacopia.ok){
        throw new Error('Não foi possível carregar a cópia.');
      }
        const dadosReserva = await respontacopia.json();

        setProjetos(dadosReserva);
        setCopia(true);
      }catch(erroReserva){
      setProjetos([]);
        setErro('Não foi possível carregar os projetos. ' + 'A API e a cópia de reserva estão indisponíveis.');
    } 
      
    }finally {
       setCarregando(false);
      }
    
  }

  

  useEffect(() => {
    buscarProjetos()
}, []);
  
  return(
    <>
        <h2>Projeto</h2>
        
        {carregando && <p>Carregando projetos...</p>}

        {copia && (<p className="aviso"> A API está indisponível. Estamos exibindo uma cópia de reserva dos projetos.</p>)}

        {erro && <p className="erro">{erro}</p>}

        <div className="cards">
          {projetos.map((p)=> (
         <CardProjeto
          key={p.id}
          nome={p.nome}
          descricao={p.descricao}
          tecnologias={p.tecnologias}
          link_github={p.link_github}
          ano={p.ano}
/>
))}
</div>
{!carregando && !erro && projetos.length === 0 && (<p>Nenhum projeto encontrado.</p>)} 
<CardCatalogo />
<Contato />
    </>
  );
}
export default Inicio;