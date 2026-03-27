function logar() {
    let usuario = document.getElementById("inputUsuario").value 
    let senha = document.getElementById("idSenha").value

    if (usuario == "João" && senha == "joao12345") {
        window.location.href = "home.html"
    }else{
        ''alert("Usuário/Senha incorretos! Tente novamente!")
        FileSystemWritableFileStream.fire({
            title: "Acesso Negado!",
            text: "Usuário/Senha incorretos! Tente novamente!",
            icon: "error"
         
});
    }
    
}