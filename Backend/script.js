const URL_API = "http://localhost:3000/usuarios"; 



async function cadastrarUsuario() {
    const nome = document.getElementById("nome").value;   // <-- PLACEHOLDER
    const email = document.getElementById("email").value; // <-- PLACEHOLDER
    const senha = document.getElementById("senha").value; // <-- PLACEHOLDER

    
    const novoUsuario = {
        usu_nome: nome,   // <-- PLACEHOLDER (ex: nome_usuario)
        email: email, // <-- PLACEHOLDER (ex: email_usuario)
        senha: senha  // <-- PLACEHOLDER (ex: idade)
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

async function listarMusica() {
    try {
        const resposta = await fetch(URL_API, {
            method: "GET"
        });

        const listaDeMusicas = await resposta.json();

        
        const tabela = document.getElementById("PLACEHOLDER_ID_LISTA_USUARIOS"); // <-- PLACEHOLDER
        tabela.innerHTML = ""; 

        
        listaDeMusica.forEach(usuario => {
            tabela.innerHTML += `
                <tr>
                    <td>${usuario.for_id}</td>   
                    <td>${usuario.for_nome}</td>  
                    <td>${usuario.artista}</td> 
                    <td>${usuario.datalanc}</td> 
                    <td>${usuario.duracao}</td>
                    <td>${usuario.genero}</td> 
                    <td>
                        <button onclick="deletarUsuario(${usuario.usu_id})">Excluir</button>
                    </td>
                </tr>
            `;
        });
    } catch (erro) {
        console.error("Deu ruim ao buscar os usuários:", erro);
    }
}



async function atualizarUsuario(idUsuario) {
    const novoNome = document.getElementById("nome").value;   
    const novoEmail = document.getElementById("email").value; 
    const novaSenha = document.getElementById("senha").value;

    const dadosAtualizados = {
        usu_nome: novoNome,  
        email: novoEmail, 
        senha: novaSenha  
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
