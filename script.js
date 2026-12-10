function verificarLink(){
    
let link = document.getElementById("campoLink").value;

let resultado = document.getElementById("resultado");

if  (link === ""){
    resultado.innerHTML = "Por favor, cole um link para verificar";

} 

    else{
    let linkMinusculo = link.toLowerCase();


    let dominio = link.split ("/") [2] || "";
    let alertas = [];

    if (link.startsWith("https://") === false){
        alertas.push ("O link nao usa HTTPS , Cuidado!!");

    }

    if(link.includes ("'") || link.includes("--") || link.includes("1-1")){
        
        alertas.push("possível SQL Injection");
    }

    if(dominio.length < 4 || dominio.includes("free") || dominio.includes("click")){
        alertas.push ("Domínio Suspeito")
    }

    if(linkMinusculo.includes("premio") ||
    (linkMinusculo.includes("premio"))) {
        alertas.push("o link tem palavras suspeitas");
    }

    if (link.length > 120) {

        alertas.push ("Letras demais");
    }

    if (alertas.length === 0) {
        resultado.innerHTML = "<h3> O link parece seguro.</h3>"
    } 
    
    else{

        resultado.innerHTML = "<h3> Problemas encontrados:</h3>"+
        "<p>" + alertas.join("</p><p>") + "</p>";
        }
    }
}