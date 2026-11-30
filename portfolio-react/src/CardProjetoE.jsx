
function CardProjetoE({
    nome,
    descricao,
    tecnologias,
    link_github,
    ano, status,
    onExcluir,
    excluindo
}) {
    return (
        <article className="card">
            <h3>{nome}</h3>

            <p className="meta">
                {tecnologias} · {ano}
            </p>

            <p>{descricao}</p>
            <p className="meta">Status: {status}</p>git add .
git commit -m "Aula 28: implementa login, cadastro e exclusão de projetos na Gestão"
            {link_github && (
                <a href={link_github} target="_blank" rel="noreferrer">
                    Ver no Github
                </a>
            )}

            {onExcluir && (
                <button
                    type="button"
                    onClick={onExcluir}
                    disabled={excluindo}
                >
                    {excluindo ? 'Excluindo...' : 'Excluir'}
                </button>
            )}
        </article>
    );
}

export default CardProjetoE;
