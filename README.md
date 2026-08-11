# FitEssence — pronto para GitHub Pages

Este pacote já está organizado para publicação como site estático. O arquivo de entrada é `index.html` e as imagens principais estão incorporadas nele, evitando links quebrados.

## Antes de publicar

Abra `config.js` e substitua:

```js
checkoutUrl: "COLE_AQUI_O_LINK_DO_CHECKOUT"
```

pelo link completo do checkout do Guia FitEssence. O preço está configurado como `R$ 19,90`; se desejar alterá-lo, mude somente o campo `price` no mesmo arquivo.

## Como publicar no GitHub Pages

1. No GitHub, crie um repositório público chamado `fitessence-site`.
2. Envie todos os arquivos deste pacote para a raiz do repositório.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch **main**, a pasta **/(root)** e clique em **Save**.
6. Aguarde a publicação. O endereço seguirá este formato:

```text
https://SEU-USUARIO.github.io/fitessence-site/
```

Troque `SEU-USUARIO` pelo nome da sua conta no GitHub.

## Arquivos

- `index.html`: site completo e quiz.
- `config.js`: preço e link do checkout.
- `favicon.svg`: ícone FE exibido na aba do navegador.
- `.nojekyll`: evita processamento desnecessário do GitHub Pages.
- `robots.txt`: permite indexação por buscadores.

## Observação

O site usa Google Fonts quando houver conexão com a internet. Se a fonte não carregar, o navegador utiliza uma fonte padrão e o conteúdo continua funcionando.
