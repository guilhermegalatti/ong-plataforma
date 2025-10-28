# ONG Platform — Entrega I (HTML5 + Acessibilidade)

Este repositório contém a **primeira entrega** do projeto da plataforma para ONGs, focada em HTML5 semântico, acessibilidade e formulários com **validação nativa** e **máscaras** (CPF, telefone, CEP).

## Estrutura de Pastas

```
ong-plataforma/
├─ index.html
├─ projetos.html
├─ cadastro.html
├─ assets/
│  ├─ css/
│  │  └─ style.css
│  ├─ js/
│  │  ├─ main.js
│  │  └─ masks.js
│  └─ img/
│     ├─ mission.png
│     ├─ projects.png
│     ├─ volunteer.png
│     └─ donations.png
└─ README.md
```

## Como visualizar
- Abra o arquivo `index.html` no navegador.
- Navegue pelos links no topo para acessar **Projetos** e **Cadastro**.

## Check de Qualidade
- **Validação HTML**: use o [W3C Validator](https://validator.w3.org/nu/) e selecione "Upload" ou "Direct Input".
- **Acessibilidade**: verifique com o Lighthouse (Chrome DevTools) e navegue com teclado.
- **Performance**: imagens com `loading="lazy"` e scripts com `defer`.

## Notas
- As **máscaras** (CPF/Telefone/CEP) funcionam apenas no navegador (JS).
- A validação principal é **nativa**, via atributos HTML (`required`, `pattern`, etc.).