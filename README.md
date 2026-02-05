# Aplicativo de Clima com React

Aplicativo que busca e exibe o clima atual de qualquer cidade do mundo, com plano de fundo dinâmico baseado na condição do tempo.

## Funcionalidades
- Busca de clima em tempo real por cidade.
- Plano de fundo dinâmico conforme o clima.
- Temperatura e sensação térmica em Celsius.
- Interface simples e responsiva.
- Botão "Nova busca" para voltar ao estado inicial após a pesquisa.

## Tecnologias
- React
- Open-Meteo API (sem necessidade de chave)
- CSS

## Estrutura de Pastas
```
src/
  backgrounds/   imagens de fundo por condição climática
  App.js         componente principal
  App.css        estilos gerais
  index.js       entrada do React
```

## Como Rodar
Pré-requisitos:
- Node.js 14+

Passos:
```
npm install
npm start
```
Acesse: http://localhost:3000

## Notas
- A API Open-Meteo não exige chave.
- Para adicionar novas condições, inclua imagens em `src/backgrounds` e ajuste `src/App.js`.

## Licenca
MIT
# App-Clima
