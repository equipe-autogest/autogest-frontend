# AutoGest — Front-end Web

Aplicação web responsiva para gerenciamento de oficinas mecânicas. A interface usa React, TypeScript e Vite, conecta-se à API NestJS do AutoGest e pode ser executada localmente ou servida em produção com Docker e Nginx.

## Funcionalidades

- Login por e-mail e senha, com opção **Manter conectado**.
- Recuperação e redefinição de senha.
- Rotas protegidas e menus filtrados por perfil: `ADMIN`, `ATENDENTE`, `MECANICO` e `CLIENTE`.
- Painel inicial responsivo com opção de sair.
- Axios com envio do token JWT no cabeçalho `Authorization: Bearer <token>`.

## Tecnologias

- React, TypeScript e Vite
- React Router e Axios
- Docker Compose
- Nginx para servir a versão de produção

## Requisitos

- **Execução local:** Node.js 20 ou superior e npm.
- **Execução com Docker no Windows:** Docker Desktop iniciado, com o mecanismo Linux/WSL 2 disponível, e Docker Compose v2.
- API AutoGest disponível em `http://localhost:3000`.

## Configuração da API

O endereço padrão da API é `http://localhost:3000`. O arquivo [.env.example](./.env.example) contém:

```env
VITE_API_URL=http://localhost:3000
```

Para usar outro endereço, crie um `.env` a partir do exemplo e ajuste `VITE_API_URL`. No Docker, o valor é aplicado durante a criação da imagem; depois de alterá-lo, reconstrua o front-end com `docker compose up --build -d`.

O navegador do usuário acessa a API diretamente. Portanto, `localhost` significa a máquina que está executando o navegador. Se o back-end estiver em outro contêiner, publique a porta da API na máquina host e configure um endereço que o navegador consiga acessar.

### Contrato esperado da API

- `POST /auth/login` com `{ "email": "...", "senha": "..." }`. A API NestJS deste projeto retorna `{ "access_token": "...", "usuario": { "id_usuario": "...", "nome": "...", "email": "...", "perfil": "ADMIN" } }`. O front-end também aceita nomes usuais alternativos para token e usuário. A resposta pode estar dentro da propriedade `data`.
- `POST /auth/forgot-password` com `{ "email": "..." }`.
- `POST /auth/reset-password` com `{ "token": "...", "nova_senha": "..." }`. A senha deve ter pelo menos 8 caracteres.

O usuário retornado no login precisa conter nome, e-mail e perfil (`role`, `perfil` ou `profile`). Os perfis usados pela interface são `ADMIN`, `ATENDENTE`, `MECANICO` e `CLIENTE`.

## Executar localmente

Abra o PowerShell na pasta do projeto. Na primeira execução, instale as dependências:

```powershell
npm ci
```

Se ainda não houver um arquivo `.env`, copie o exemplo:

```powershell
Copy-Item .env.example .env
```

Inicie o servidor de desenvolvimento:

```powershell
npm run dev
```

Abra <http://localhost:5173>. Para parar o servidor, pressione `Ctrl+C` no PowerShell.

## Executar com Docker Desktop no Windows

### 1. Instalar e iniciar o Docker Desktop

Instale o [Docker Desktop para Windows](https://docs.docker.com/desktop/setup/install/windows-install/). Se o `winget` estiver disponível, também é possível iniciar a instalação pelo PowerShell:

```powershell
winget install -e --id Docker.DockerDesktop
```

Conclua a instalação e reinicie o Windows se solicitado. Depois, abra o Docker Desktop pelo menu Iniciar. Na primeira inicialização, aceite os termos e aguarde o mecanismo indicar que está em execução. Se a instalação acabou de ser feita, feche e abra novamente o PowerShell para atualizar o `PATH`.

Também é possível iniciar o aplicativo pelo PowerShell, usando o caminho padrão:

```powershell
$dockerDesktop = "$Env:ProgramFiles\Docker\Docker\Docker Desktop.exe"
if (Test-Path $dockerDesktop) {
    Start-Process -FilePath $dockerDesktop
} else {
    Write-Error "Docker Desktop não encontrado em $dockerDesktop. Abra-o pelo menu Iniciar ou confira o caminho da instalação."
}
```

Confirme que o CLI e o mecanismo estão disponíveis:

```powershell
docker --version
docker compose version
docker info
```

Se `docker info` indicar que não consegue conectar ao daemon, aguarde o Docker Desktop terminar de iniciar e execute o comando novamente. Se o Docker Desktop pedir para habilitar ou instalar o WSL 2, siga a instrução apresentada por ele e reinicie o computador, se necessário.

### 2. Abrir a pasta do projeto

No PowerShell, navegue até a pasta onde está o `docker-compose.yml`. Por exemplo:

```powershell
Set-Location "C:\Users\Ricaelle Nascimento\Documents\GitHub\autogest\autogest-frontend"
```

Confirme que está no diretório correto:

```powershell
Get-ChildItem docker-compose.yml, Dockerfile, .env.example
```

### 3. Configurar o endereço da API

O Compose usa `http://localhost:3000` por padrão, então esta etapa é opcional quando a API está nesse endereço. Para criar o arquivo local de configuração:

```powershell
Copy-Item .env.example .env
```

Se necessário, abra `.env` e ajuste `VITE_API_URL`:

```powershell
notepad .env
```

Antes de iniciar a interface, confirme que a API está acessível na porta 3000:

```powershell
Test-NetConnection localhost -Port 3000
```

Verifique `TcpTestSucceeded : True`. A API deve permitir as requisições do front-end; se houver restrição de CORS no back-end, inclua a origem `http://localhost:8080`.

### 4. Construir e iniciar o front-end

Execute na pasta do projeto:

```powershell
docker compose up --build -d
```

Na primeira vez, o Docker baixa as imagens necessárias, instala as dependências dentro do estágio de build, gera os arquivos de produção e inicia o Nginx. Pode levar alguns minutos.

### 5. Abrir e conferir a aplicação

Abra <http://localhost:8080>. Confira o estado do serviço:

```powershell
docker compose ps
```

Para acompanhar os logs:

```powershell
docker compose logs -f frontend
```

Saia da visualização dos logs com `Ctrl+C`; isso não encerra o contêiner iniciado com `-d`.

### 6. Parar ou reiniciar

Para parar e remover o contêiner:

```powershell
docker compose down
```

Para iniciar novamente sem reconstruir:

```powershell
docker compose up -d
```

Para reconstruir após alterar o código, a configuração ou `VITE_API_URL`:

```powershell
docker compose up --build -d
```

## Portas utilizadas

| Serviço | Endereço | Porta |
| --- | --- | --- |
| Front-end local (Vite) | <http://localhost:5173> | `5173` |
| Front-end Docker (Nginx) | <http://localhost:8080> | `8080` no host → `80` no contêiner |
| API | <http://localhost:3000> | `3000` |

Se a porta `8080` já estiver ocupada, altere o mapeamento `8080:80` em [docker-compose.yml](./docker-compose.yml), por exemplo para `8081:80`. Depois, reconstrua/suba o serviço e acesse a nova porta.

## Estrutura de autenticação

- [src/services/api.ts](./src/services/api.ts): cliente Axios e interceptor JWT.
- [src/context/AuthContext.tsx](./src/context/AuthContext.tsx): estado de autenticação, login e logout.
- [src/components/PrivateRoute.tsx](./src/components/PrivateRoute.tsx): proteção de rotas e resposta de acesso negado.
- [src/pages/LoginPage.tsx](./src/pages/LoginPage.tsx): formulário de login.
- [src/pages/ForgotPasswordPage.tsx](./src/pages/ForgotPasswordPage.tsx) e [src/pages/ResetPasswordPage.tsx](./src/pages/ResetPasswordPage.tsx): recuperação e redefinição da senha.
- [src/pages/DashboardPage.tsx](./src/pages/DashboardPage.tsx): painel e menus por perfil.

## Verificações de desenvolvimento

```powershell
npm run build
npm audit
```
