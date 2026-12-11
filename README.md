#  Detector de Links Suspeitos

Um projeto desenvolvido com **HTML, CSS e JavaScript** que analisa links informados pelo usuário e identifica características que podem indicar riscos de segurança.

A proposta é ajudar a reconhecer alguns sinais de alerta presentes em URLs, utilizando verificações simples implementadas em JavaScript.

## 💻 Tecnologias utilizadas

- **HTML5:** Estrutura da página.
- **CSS3:** Estilização e personalização visual.
- **JavaScript:** Lógica de análise e identificação de características suspeitas nos links.

## ⚙️ Funcionalidades

- Inserção de links para análise.
- Verificação da utilização do protocolo HTTPS.
- Identificação de palavras e padrões suspeitos.
- Análise básica do domínio.
- Identificação de links muito extensos.
- Exibição dos resultados diretamente na página.

##  Como funciona?

O usuário insere um link no campo de texto e clica no botão "Verificar".

O JavaScript recebe o endereço informado e realiza algumas verificações para identificar possíveis características suspeitas.

Ao finalizar a análise, o sistema apresenta uma mensagem indicando se foram encontrados problemas ou se o link não apresentou os sinais de alerta configurados.

## 📂 Estrutura do projeto

```text
Detector_de_links_seguros/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

##  Como executar

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto no VS Code.
3. Execute o arquivo `index.html` no navegador.
4. Insira um link no campo de texto.
5. Clique em "Verificar" para visualizar o resultado.

## ⚠️ Observação

Este projeto realiza verificações básicas e utiliza critérios simples para identificar possíveis características suspeitas.

Ele não garante que um link seja seguro e não substitui ferramentas especializadas de análise de segurança. Um link sem alertas ainda pode apresentar riscos.

## 🌐 Acesse o projeto

Você pode testar o Detector de Links Suspeitos pelo GitHub Pages:

👉 [Acessar o site](https://jaobentivi07.github.io/Detector_de_links_seguros/)


## 👨‍💻 Autor

Desenvolvido por **Jaobentivi07**.

Projeto criado com o objetivo de praticar lógica de programação, manipulação do DOM e desenvolvimento web utilizando JavaScript.
