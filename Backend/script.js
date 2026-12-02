const URL_API = "http://localhost:3000/usuarios"; 



async function cadastrarUsuario() {
    const nome = document.getElementById("PLACEHOLDER_ID_INPUT_NOME").value;   // <-- PLACEHOLDER
    const email = document.getElementById("PLACEHOLDER_ID_INPUT_EMAIL").value; // <-- PLACEHOLDER
    const idade = document.getElementById("PLACEHOLDER_ID_INPUT_IDADE").value; // <-- PLACEHOLDER

    
    const novoUsuario = {
        PLACEHOLDER_COLUNA_NOME: nome,   // <-- PLACEHOLDER (ex: nome_usuario)
        PLACEHOLDER_COLUNA_EMAIL: email, // <-- PLACEHOLDER (ex: email_usuario)
        PLACEHOLDER_COLUNA_IDADE: idade  // <-- PLACEHOLDER (ex: idade)
    };

    try {
        const resposta = await fetch(URL_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoUsuario)
        });

        if (resposta.ok) {
            alert("Usuário cadastrado com sucesso!");
            listarUsuarios(); 
        } else {
            alert("Erro ao cadastrar usuário.");
        }
    } catch (erro) {
        console.error("Deu ruim no cadastro:", erro);
    }
}

async function listarUsuarios() {
    try {
        const resposta = await fetch(URL_API, {
            method: "GET"
        });

        const listaDeUsuarios = await resposta.json();

        
        const tabela = document.getElementById("PLACEHOLDER_ID_LISTA_USUARIOS"); // <-- PLACEHOLDER
        tabela.innerHTML = ""; 

        
        listaDeUsuarios.forEach(usuario => {
            tabela.innerHTML += `
                <tr>
                    <td>${usuario.PLACEHOLDER_COLUNA_ID}</td>    <!-- PLACEHOLDER (ex: id) -->
                    <td>${usuario.PLACEHOLDER_COLUNA_NOME}</td>  <!-- PLACEHOLDER -->
                    <td>${usuario.PLACEHOLDER_COLUNA_EMAIL}</td> <!-- PLACEHOLDER -->
                    <td>${usuario.PLACEHOLDER_COLUNA_IDADE}</td> <!-- PLACEHOLDER -->
                    <td>
                        <button onclick="deletarUsuario(${usuario.PLACEHOLDER_COLUNA_ID})">Excluir</button>
                    </td>
                </tr>
            `;
        });
    } catch (erro) {
        console.error("Deu ruim ao buscar os usuários:", erro);
    }
}



async function atualizarUsuario(idUsuario) {
    const novoNome = document.getElementById("PLACEHOLDER_ID_INPUT_NOME").value;   // <-- PLACEHOLDER
    const novoEmail = document.getElementById("PLACEHOLDER_ID_INPUT_EMAIL").value; // <-- PLACEHOLDER
    const novaIdade = document.getElementById("PLACEHOLDER_ID_INPUT_IDADE").value; // <-- PLACEHOLDER

    const dadosAtualizados = {
        PLACEHOLDER_COLUNA_NOME: novoNome,   // <-- PLACEHOLDER
        PLACEHOLDER_COLUNA_EMAIL: novoEmail, // <-- PLACEHOLDER
        PLACEHOLDER_COLUNA_IDADE: novaIdade  // <-- PLACEHOLDER
    };

    try {
        const resposta = await fetch(`${URL_API}/${idUsuario}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosAtualizados)
        });

        if (resposta.ok) {
            alert("Dados atualizados com sucesso!");
            listarUsuarios(); 
        } else {
            alert("Erro ao atualizar usuário.");
        }
    } catch (erro) {
        console.error("Deu ruim na atualização:", erro);
    }
}



async function deletarUsuario(idUsuario) {
    const confirmacao = confirm("Tem certeza que deseja excluir este usuário?");
    
    if (confirmacao) {
        try {
            const resposta = await fetch(`${URL_API}/${idUsuario}`, {
                method: "DELETE"
            });

            if (resposta.ok) {
                alert("Usuário excluído!");
                listarUsuarios(); 
            } else {
                alert("Erro ao excluir usuário.");
            }
        } catch (erro) {
            console.error("Deu ruim ao deletar:", erro);
        }
    }
}
