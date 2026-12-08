# Formulário de inscrição — Programa Trilhas

Este é o segundo desafio do Programa Trilhas: uma página de inscrição feita só com HTML, CSS e JavaScript, sem frameworks nem bibliotecas.

A ideia é simples: a pessoa preenche os dados e o formulário avisa na hora o que estiver errado, antes de enviar.

## Como rodar

Não precisa instalar nada. Basta abrir o `index.html` no navegador.

Se preferir usar um servidor local (por exemplo, a extensão Live Server do VS Code), também funciona.

## O que o formulário faz

### Campos

- **Nome completo:** pede nome e sobrenome e aceita apenas letras (acentos e hífen também valem).
- **Data de nascimento:** não aceita datas no futuro, e a pessoa precisa ter pelo menos 14 anos.
- **CPF:** os pontos e o traço aparecem sozinhos enquanto você digita (`000.000.000-00`). O formulário também confere os dígitos verificadores, então um número inventado como `123.456.789-00` não passa.
- **Sexo:** é preciso escolher uma das opções.
- **E-mail:** precisa ter `@` e domínio, como em `nome@exemplo.com`.
- **Telefone:** também é formatado automaticamente, como `(98) 98888-7777`. O formulário confere se o DDD existe no Brasil e se o número tem a quantidade certa de dígitos. Se for celular, precisa começar com 9.
- **Termos e Política de Privacidade:** só é possível se inscrever depois de marcar a caixa de aceite.

### Mensagens de erro

O formulário não mostra erro enquanto você ainda está digitando pela primeira vez. Ele espera você sair do campo. Se algo estiver errado, a borda fica vermelha e aparece uma mensagem explicando o que corrigir. Depois disso, a mensagem some assim que o valor fica certo.

### Botões

- **Fazer inscrição:** confere todos os campos. Se houver algum problema, o cursor vai direto para o primeiro campo com erro. Se estiver tudo certo, aparece uma mensagem de confirmação com o primeiro nome da pessoa e o formulário é limpo.
- **Cancelar:** limpa todos os campos e as mensagens de erro.

### Acessibilidade

- Cada campo tem um rótulo ligado a ele.
- As mensagens de erro são lidas por leitores de tela.
- Os campos com erro são marcados com `aria-invalid`.
- Dá para usar o formulário inteiro só com o teclado.

### Responsividade

No computador, o formulário fica à esquerda e a ilustração azul à direita, como no design. Em telas pequenas, a ilustração vai para o topo e o formulário fica logo abaixo, ocupando a largura toda.

## Estrutura do projeto

```
├── index.html       # estrutura da página e do formulário
├── css/style.css    # visual, cores, estados de erro e layout responsivo
├── js/script.js     # máscaras, validações e envio
└── assets/          # ilustração e logos do Trilhas e do Inova Maranhão
```

## Tecnologias

- HTML5
- CSS3, com variáveis, Grid e Flexbox
- JavaScript puro
- Fonte [Poppins](https://fonts.google.com/specimen/Poppins), do Google Fonts
