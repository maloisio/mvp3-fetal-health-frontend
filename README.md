# Fetal Health — Frontend

Interface web em **React** + **TypeScript** + **Vite**, servida via **Nginx**, para enviar indicadores de cardiotocografia à API **FastAPI** e acompanhar o histórico de predições de saúde fetal (`fetal_health`).

Este repositório fica em um diretório irmão ao backend (`../mvp3-fetal-health-backend`) e é orquestrado pelo `docker-compose.yml` localizado na raiz do repositório [Backend](https://github.com/maloisio/mvp3-fetal-health-backend).

---

## Arquitetura e Serviços

A orquestração fica na raiz do repositório do [Backend](https://github.com/maloisio/mvp3-fetal-health-backend). (`docker-compose.yml`), gerenciando três serviços:

* **`db` (PostgreSQL 16):** Armazena o histórico de predições realizadas pela aplicação.
* **`api` (FastAPI):** Expõe os endpoints REST, carrega o modelo serializado e persiste os resultados no banco.
* **`frontend` (React / Nginx):** Buildado a partir do contexto relativo `../mvp3-fetal-health-frontend` e servido via Nginx.

---

## Como Funciona na Aplicação

O frontend envia as **4 variáveis** esperadas pelo modelo e pela API:

| Campo / Variável | Descrição |
| :--- | :--- |
| `baseline_value` | Linha de base dos batimentos cardíacos fetais (FHR) |
| `accelerations` | Acelerações por segundo |
| `fetal_movement` | Movimentos fetais por segundo |
| `uterine_contractions` | Contrações uterinas por segundo |

As classes retornadas pela API seguem o padrão do dataset *Fetal Health*:

* `1` — **Normal**
* `2` — **Suspect**
* `3` — **Pathological**

---


## Instalação do Zero (Primeira Execução)

Siga este guia para clonar os dois repositórios e subir toda a aplicação do zero via **Docker Compose**.

### 1. Estrutura de diretórios

Crie uma pasta base e clone os dois repositórios lado a lado (o `docker-compose.yml` do backend aponta para `../mvp3-fetal-health-frontend`):

```text
fetal-health-app/
├── mvp3-fetal-health-backend/
└── mvp3-fetal-health-frontend/
```

```bash
mkdir fetal-health-app && cd fetal-health-app
git clone https://github.com/maloisio/mvp3-fetal-health-backend.git
git clone https://github.com/maloisio/mvp3-fetal-health-frontend.git
```

### 2. Buildar e subir tudo do zero

Na raiz do repositório backend (mvp3-fetal-health-backend), construa as imagens sem cache e suba os serviços (db, api e frontend):

```bash
cd mvp3-fetal-health-backend
docker compose build --no-cache && docker compose up -d
```

### 3. Acessando o Frontend

Após subir os containrs, acesse a aplicação pelo endereço `http://localhost:5173`.