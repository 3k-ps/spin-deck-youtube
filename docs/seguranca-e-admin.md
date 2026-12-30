# Segurança e futuro admin

Este documento é um plano. O que já está feito aparece como "hoje"; o resto entra por etapas, na ordem em que faz falta.

## Hoje

O site é formado só por arquivos. Não há servidor nosso, banco de dados, login nem formulário que envie algo, então quase não há o que invadir. Os pontos que existem:

| Ponto | Situação |
|---|---|
| Conta do GitHub | É a chave de tudo: quem entra nela publica o que quiser no site. |
| Código de fora | Só a API do player do YouTube e as fontes do Google. Nenhuma biblioteca instalada. |
| Dados de quem ouve | Nada é enviado para nós. O aparelho guarda só a preferência das ondas. O YouTube aplica as regras dele dentro do player. |
| Texto na tela | Tudo o que vem dos dados passa por `esc()` antes de virar HTML. |
| Segredos | Nenhum no repositório. Tudo o que está aqui é público e deve continuar podendo ser. |

## Agora, na conta do GitHub

1. Ligar a verificação em duas etapas, com uma chave de acesso ou um aplicativo de códigos, e guardar os códigos de recuperação.
2. Conferir quem tem acesso à organização `3k-ps` e retirar quem não precisa.
3. Proteger o branch `main` contra apagar e contra reescrever o histórico.
4. Ligar o aviso de segredos publicados por engano (secret scanning).

## No lançamento, com domínio próprio

O GitHub Pages não deixa configurar cabeçalhos. Numa hospedagem que permita:

- `Content-Security-Policy`: scripts só do site e de `www.youtube.com`; quadros só do YouTube; imagens do site e de `i.ytimg.com`; estilos e fontes do site e do Google. O mapa de módulos do `index.html` é escrito na página, então entra pelo hash, que `ferramentas/versao.mjs` pode calcular.
- `Strict-Transport-Security`, `X-Content-Type-Options: nosniff` e `frame-ancestors 'none'`, para ninguém colocar a rádio dentro de outro site.
- `Referrer-Policy: strict-origin-when-cross-origin`. Não usar `no-referrer`: o player do YouTube precisa saber de onde é chamado.
- Renovação automática e bloqueio de transferência no registro do domínio, também com duas etapas.
- Página de privacidade antes de qualquer medidor de visitas.

## Admin

### O que ele faz

- Músicas: buscar, colar um link do YouTube, revisar título e artista, escolher rádio, clipe e versão de vitrola, tirar do ar.
- Rádios: nome, frequência, textos, locutor e ordem.
- Comerciais e anunciantes: áudio, vídeo, texto e em quais rádios entram.
- Blog, ranking e recados.
- Publicação: rascunho, prévia, publicar e voltar à versão anterior.

### Como se encaixa

O admin grava num banco e **publica arquivos** no formato que a rádio já lê (`dados/musicas/<id>.json`). O ouvinte nunca fala com o banco.

```
admin (login) → API → banco → publicar → arquivos JSON → rádio
```

Isso mantém a rádio leve, no ar mesmo se o admin cair, e com o banco fora do alcance do público. Do lado da rádio, só `js/nucleo/catalogo.js` sabe de onde as músicas vêm.

Uma lista nova muda a ordem da programação. Para todos continuarem ouvindo a mesma coisa, cada publicação precisa levar a hora em que passa a valer, igual para todos.

### Segurança do admin

- Endereço separado do site, por exemplo `admin.dominio`.
- Login por um serviço pronto, com duas etapas. Nunca guardar senha por conta própria.
- Dois papéis no começo: editor (altera rascunhos) e responsável (publica e convida).
- Permissão conferida na API em cada pedido, e não só escondendo botões.
- Registro de quem mudou o quê e quando, sem opção de apagar.
- Cópia diária do banco e teste de restauração.
- Chaves de serviços só no servidor, nunca no repositório nem no navegador.
- Links conferidos antes de salvar: o código do vídeo tem 11 caracteres, o vídeo existe, permite tocar em outros sites e **está liberado no Brasil**. Um servidor fora do país não enxerga esse bloqueio.

### Tabelas

`radios`, `musicas` (com `clipe`, `capa`, duração, situação e última conferência), `radio_musicas` (ordem), `anunciantes`, `comerciais`, `posts`, `usuarios`, `publicacoes` e `registro`.

### Etapas

1. Banco com o conteúdo atual importado dos JSON e publicação gerando os mesmos arquivos.
2. Tela de músicas, com conferência automática dos vídeos e aviso quando um sai do ar.
3. Comerciais e anunciantes.
4. Rádios, blog e ranking.
5. Votos, pedidos e ranking reais, que recebem dados do público e pedem limite de envios, moderação e proteção contra robôs.
