# Grafana K6 Performance Testing

## GitHub Actions + SonarCloud

[![K6 Performance Testing](https://github.com/lucascholzeh/lucashoffmann-prova04-k6-performance-testing/actions/workflows/node.js.yml/badge.svg)](https://github.com/lucascholzeh/lucashoffmann-prova04-k6-performance-testing/actions/workflows/node.js.yml)

</br>

[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=ugioni_playwright-e2e&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=ugioni_playwright-e2e)

## Getting Started

In order to execute this project you must follow the steps below:

1. Install [Node JS](https://nodejs.org/) (version >= 22.x)
1. Install [Grafana K6](https://dl.k6.io/msi/k6-latest-amd64.msi)
1. Install and start Docker
1. Run `npm i --save-dev` to install all the project dependencies
1. Start HTTPBingo with `docker run --rm -p 127.0.0.1:8080:8080 ghcr.io/mccutchen/go-httpbin:2.26.0`
1. Run `npm run ci` to execute the entire test suite

All execution reports can be found in `src/output`.

## Cenário de desempenho

O teste envia um JSON para `POST http://127.0.0.1:8080/post` e espera HTTP 200. O endpoint pertence ao [HTTPBingo](https://httpbingo.org/), serviço público baseado no [go-httpbin](https://github.com/mccutchen/go-httpbin). O GitHub Actions inicia uma instância da API no próprio runner. Cada usuário virtual aguarda 10 segundos entre iterações.

| Stage | Duração | Usuários virtuais |
| --- | --- | --- |
| Subida | 90 s | De 7 a 92 |
| Sustentação | 60 s | 92 |
| Descida | 60 s | De 92 a 0 |

A duração total é de 3 min 30 s. O teste passa quando o percentil 90 do tempo de resposta fica abaixo de 6800 ms e a taxa de falhas fica abaixo de 25%. Respostas diferentes de HTTP 200 e falhas de transporte contam como erros.

O workflow **K6 Performance Testing** é executado em pushes e pull requests para `master`, pelo agendamento diário ou pelo botão **Run workflow** na aba **Actions**. Os relatórios HTML ficam disponíveis no artefato `k6-reports` da execução.
