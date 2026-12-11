# Imobiliária – Front-end (React + Vite)

Front-end de um sistema de imobiliária, feito como Trabalho Final. Ele consome a API REST em Spring Boot desenvolvida em aula (repositório/pasta do back-end: `demo`).

## Tecnologias
- **Front-end:** React 19, Vite, React Router, Axios (JavaScript)
- **Back-end:** Java + Spring Boot, Spring Security com JWT, JPA/Hibernate
- **Banco de dados:** MySQL

## Pré-requisitos
- Node.js 18 ou superior (com npm)
- JDK 21 ou superior, com a variável `JAVA_HOME` configurada
- MySQL (por exemplo, pelo XAMPP) rodando na porta 3306
- Git

## Como rodar o projeto

### 1. Banco de dados
1. Inicie o MySQL (no XAMPP, clique em **Start** no MySQL).
2. Crie um banco chamado `java` (pelo phpMyAdmin: `http://localhost/phpmyadmin`).
3. As tabelas são criadas automaticamente pelo back-end na primeira execução (`ddl-auto=update`).

### 2. Back-end (pasta `demo`)
1. Confira o arquivo `src/main/resources/application.properties` (usuário e senha do MySQL, `jwt.secret`, `app.upload-dir=./uploads`).
2. Na pasta `demo`, rode:
   - Windows: `mvnw.cmd spring-boot:run`
   - Linux/Mac: `./mvnw spring-boot:run`
3. Aguarde a mensagem `Started DemoApplication`. A API fica em `http://localhost:8080`.

> Se aparecer "JAVA_HOME environment variable is not defined correctly", defina a variável com o caminho do JDK instalado. Exemplo no Windows (terminal atual):
> `set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-21..."`

### 3. Front-end (pasta `imobiliaria`)
1. Copie `.env.example` para `.env` e confira:
   ```
   VITE_API_URL=http://localhost:8080
   ```
2. Instale as dependências:
   ```
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```
   npm run dev
   ```
4. Abra no navegador: **http://localhost:5173**

> O back-end já está configurado para aceitar requisições vindas de `http://localhost:5173` (CORS).

## Dados de teste

Cadastre usuários de teste (com o back-end rodando) pelo Console do navegador (F12), ou pelo próprio endpoint `POST /public/register`:

| Perfil | E-mail | Senha |
|---|---|---|
| Cliente | cliente@teste.com | 123456 |
| Administrador | admin2@teste.com | 123456 |

Os bairros, tipos e imóveis podem ser inseridos por SQL no phpMyAdmin ou, no caso dos imóveis, pelo painel do administrador.

## Funcionalidades

**Área pública**
- Vitrine de imóveis com filtros (bairro, finalidade, faixa de preço), ordenação e paginação
- Fotos de capa nos cards e galeria na página de detalhes
- Página de detalhes com contato por e-mail

**Cliente**
- Login e proteção de rotas por perfil
- Favoritos (adicionar e remover)
- Enviar oferta de compra ou aluguel
- Acompanhar e cancelar ofertas
- Baixar o PDF do contrato e assiná-lo

**Administrador**
- Painel com indicadores e gráficos (imóveis por bairro, por situação e por finalidade; ofertas e contratos por situação)
- Gestão de imóveis (cadastrar, listar, editar e excluir, com confirmação), com envio de fotos
- Gestão de fotos (enviar, definir capa e excluir)
- Gestão de ofertas (filtrar por situação, aceitar ou recusar)
- Gestão de contratos (preparar com PDF, aprovar, cancelar e baixar o PDF)

## Fluxo principal
1. O cliente envia uma oferta para um imóvel disponível.
2. O administrador aceita a oferta (o imóvel fica **reservado**) e prepara o contrato enviando um PDF.
3. O administrador aprova o contrato e ele passa a aparecer para o cliente.
4. O cliente assina (o imóvel fica **vendido** ou **alugado**).

## Regras de negócio
- Só imóveis disponíveis recebem ofertas.
- Um cliente não pode ter duas ofertas pendentes para o mesmo imóvel.
- Ao aceitar uma oferta, as outras pendentes do mesmo imóvel ficam **em espera**.
- O cliente só vê o contrato depois que o administrador aprova.
- Ao assinar, as demais ofertas do imóvel são recusadas.
- Ao cancelar um contrato, o imóvel volta a ficar disponível.
- Excluir exige confirmação.

## Tratamento de erros e carregamento
Todas as telas mostram estado de carregamento, mensagem de lista vazia e mensagens de erro amigáveis para falha de conexão e para os códigos 401 (sessão expirada), 403, 404, 409 e 5xx.

## Estrutura do projeto
```
src/
  components/   componentes reutilizáveis (menu, cards, formulários, gráficos)
  context/      autenticação (AuthContext)
  pages/        telas (vitrine, detalhe, login, área do cliente e do admin)
  services/     chamadas à API (axios)
  utils/        funções auxiliares (JWT, formatação, filtros)
```

## Scripts
- `npm run dev` – servidor de desenvolvimento
- `npm run build` – build de produção
- `npm run preview` – visualizar o build

## Problemas comuns
- **"Não foi possível conectar ao servidor":** o back-end não está rodando ou o MySQL está desligado.
- **Erro de CORS no navegador:** confira se o front está em `http://localhost:5173`.
- **Fotos não aparecem:** reinicie o back-end e confira se a pasta `uploads` foi criada na pasta do back-end.

## Autora
Carolina – GitHub: [carolp18](https://github.com/carolp18)