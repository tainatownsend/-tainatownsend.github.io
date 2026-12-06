# Portfólio de Taina Townsend

Guia para atualizar o conteúdo do portfólio pelo navegador, sem instalar programas.

- [Abrir o repositório no GitHub](https://github.com/tainatownsend/-tainatownsend.github.io)
- Endereço previsto do site, após a ativação do GitHub Pages: https://tainatownsend.github.io/-tainatownsend.github.io/

## Onde alterar cada informação

| Arquivo | O que você pode atualizar |
| --- | --- |
| [profile.txt](profile.txt) | Texto de About me (`Bio`), áreas de atuação (`Areas of practice`), ferramentas (`Tools`) e links de GitHub, Medium, LinkedIn e email. |
| [qualifications.json](qualifications.json) | Formação acadêmica (`education`), cursos internacionais (`internationalEducation`), certificações (`certifications`) e idiomas (`languages`). |
| [projects.md](projects.md) | Títulos, descrições, status, ferramentas, capas e links dos projetos. |
| [publications.md](publications.md) | Títulos, descrições e links dos textos apresentados em Publications. |
| [profile.jpg](profile.jpg) | Sua foto. Substitua o arquivo mantendo o nome `profile.jpg`. |
| [resume.pdf](resume.pdf) | Seu currículo. Substitua o PDF mantendo o nome `resume.pdf`. |

A formação exibida no site vem de `qualifications.json`. A linha `Education` de `profile.txt` é apenas um resumo de referência.

Os arquivos `index.html`, `style.css`, `projects.js` e `notes.js` controlam a estrutura, o visual e o funcionamento. Para atualizar os textos e links da tabela, você não precisa mexer neles.

## Editar um texto pelo GitHub

1. Abra o repositório e confira se a versão selecionada é **main**.
2. Clique no arquivo que deseja alterar.
3. Clique no ícone de lápis, **Edit this file**.
4. Faça a alteração, preservando os nomes dos campos, como `Bio:`, `Tools:` e `Link:`.
5. Clique em **Commit changes…**. Escreva uma descrição curta, por exemplo: “Atualiza minha apresentação”.
6. Confirme a alteração na versão **main**.

Com o GitHub Pages configurado para publicar a versão **main**, cada alteração salva dispara uma nova publicação. Aguarde a conclusão e atualize a página do site. O andamento aparece em **Actions**; **Settings → Pages** mostra o endereço e a configuração da publicação.

## Cuidados simples ao editar

### Perfil e contatos

Em `profile.txt`, mantenha uma informação por linha. Para separar ferramentas ou áreas de atuação, use `|`:

```text
Tools: SQL | Snowflake | Power BI | Excel
```

Nos perfis, use o link completo. No campo `Email`, coloque somente o endereço de email, sem `mailto:`.

### Formação, cursos, certificações e idiomas

Em `qualifications.json`, troque os valores entre aspas. Preserve as aspas duplas, vírgulas, colchetes e chaves. Anos como `2022` são números e ficam sem aspas.

Para acrescentar um item, copie um bloco completo semelhante dentro da mesma lista. Separe os blocos com vírgula; não coloque vírgula depois do último. As formações e os cursos internacionais são organizados pelo ano, do mais recente para o mais antigo.

### Projetos

Cada projeto em `projects.md` começa com `##` e seu título. Copie um bloco inteiro para criar outro projeto ou remova o bloco inteiro para excluir um. A ordem dos blocos define a ordem dos cards.

- `Overview`: descrição exibida no card.
- `Tags`: ferramentas ou temas, separados por `|`.
- `Image`: caminho da capa, como `assets/minha-capa.jpg`.
- `Alt`: descrição curta da imagem para acessibilidade.
- `Output`: link que abre em **View project**.
- `Details`: link das notas, exibido em **Case notes**.

O campo `Contribution` permanece no arquivo como referência, mas não aparece nos cards. As notas locais dos projetos ficam na pasta [cases](cases).

### Publicações

Em `publications.md`, copie um bloco completo iniciado por `##` para acrescentar um texto. Atualize o título, `Summary` e `Link`. `Action` define o texto do link; `Category` organiza os grupos. Use o endereço do artigo para abrir uma publicação específica ou o endereço do seu perfil para mostrar todos os textos.

## Trocar a foto ou o currículo

No repositório, use **Add file → Upload files** e envie o novo arquivo com o mesmo nome: `profile.jpg` ou `resume.pdf`. Confirme em **Commit changes**. Manter o nome evita precisar alterar links no site.

Novas capas de projetos devem ser enviadas para a pasta `assets`. Depois, informe o caminho em `Image` no projeto correspondente. Prefira nomes curtos, sem espaços e sem acentos.

## Recuperar uma versão anterior

O GitHub guarda o histórico das alterações. Se uma edição causar algum problema, você pode restaurar o conteúdo anterior pelo navegador:

1. Abra o arquivo e clique em **History**.
2. Localize uma alteração anterior e abra o arquivo naquela versão.
3. Copie o conteúdo antigo. Para arquivos de texto, **Raw** facilita copiar o conteúdo sem formatação.
4. Volte para a versão atual em **main**, clique no lápis e substitua o conteúdo pelo que copiou.
5. Salve em **Commit changes**. A restauração fica registrada como uma nova alteração.

Antes de uma mudança grande, você também pode baixar uma cópia completa em **Code → Download ZIP**. Para recuperar uma foto ou um PDF, obtenha o arquivo da versão anterior e envie-o novamente com o mesmo nome.

## Configuração da publicação

Abra [Settings → Pages](https://github.com/tainatownsend/-tainatownsend.github.io/settings/pages) para ativar a publicação com estas opções:

- **Source:** Deploy from a branch.
- **Branch:** main.
- **Folder:** / (root).

Os arquivos do site ficam na raiz do repositório. Preserve o arquivo `.nojekyll`. Não é necessário criar uma pasta `dist`, instalar dependências ou executar um comando de compilação para editar esse portfólio.
