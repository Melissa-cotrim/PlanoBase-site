---
sidebar_position: 7
title: Sessões de estudo
description: Aprende a planear e gerir as tuas sessões de estudo.
---

# Gestão de sessões de estudo

A gestão de sessões de estudo permite organizar o tempo dedicado às diferentes disciplinas, contribuindo para um planeamento académico mais eficiente.

Esta funcionalidade complementa a gestão de disciplinas, tópicos e tarefas académicas.

## Funcionalidades disponíveis

| Funcionalidade | Descrição |
| --- | --- |
| Criar sessão | Planear uma nova sessão de estudo. |
| Consultar sessões | Visualizar as sessões registadas. |
| Editar sessão | Atualizar as informações de uma sessão. |
| Eliminar sessão | Remover uma sessão existente. |
| Atualizar estado | Acompanhar a realização das sessões de estudo. |

## 1. Criar uma sessão de estudo

Para criar uma nova sessão:

1. Inicia a aplicação PlanoBase.
2. Acede ao menu de gestão de sessões de estudo.
3. Seleciona a opção de criação de sessão.
4. Identifica a disciplina correspondente.
5. Introduz a data, o horário e a duração.
6. Conclui o registo.

### Exemplo de sessão

| Campo | Exemplo |
| --- | --- |
| Disciplina | Base de Dados I |
| Data | 20/01/2027 |
| Hora de início | 14:00 |
| Duração | 90 minutos |

Os valores apresentados são ilustrativos.

:::tip Planeamento
Distribui as sessões de estudo ao longo da semana, evitando concentrar toda a preparação académica nos dias anteriores às avaliações.
:::

## 2. Consultar sessões de estudo

Para consultar as sessões registadas:

1. Acede ao menu de gestão de sessões.
2. Seleciona a opção de listagem.
3. Consulta as informações apresentadas na consola.

Esta funcionalidade permite acompanhar os períodos de estudo anteriormente planeados.

## 3. Editar uma sessão

Caso necessites de alterar o planeamento:

1. Acede ao menu de gestão de sessões.
2. Seleciona a opção de edição.
3. Identifica a sessão pretendida.
4. Atualiza as informações necessárias.
5. Conclui a operação.

A edição permite adaptar o planeamento a alterações de horários ou prioridades académicas.

## 4. Atualizar o estado de uma sessão

Após realizares uma sessão de estudo, atualiza o respetivo estado através das opções disponíveis na aplicação.

Desta forma, podes acompanhar as sessões realizadas e distinguir aquelas que ainda necessitam de ser efetuadas.

## 5. Eliminar uma sessão

Para remover uma sessão de estudo:

1. Acede ao menu de gestão de sessões.
2. Seleciona a opção de eliminação.
3. Identifica a sessão pretendida.
4. Conclui a operação.

:::warning Atenção
Antes de eliminares uma sessão, confirma que já não necessitas das informações registadas.
:::

## Exemplo de planeamento semanal

| Dia | Disciplina | Horário | Duração |
| --- | --- | --- | --- |
| Segunda-feira | Business Intelligence | 10:00 | 60 min |
| Terça-feira | Base de Dados I | 09:00 | 90 min |
| Quarta-feira | Base de Dados II | 15:00 | 60 min |
| Quinta-feira | Desenvolvimento Colaborativo | 17:00 | 90 min |
| Sexta-feira | Redes | 14:00 | 60 min |

Este exemplo demonstra uma possível distribuição das sessões de estudo ao longo da semana.

### Tempo total planeado

O exemplo anterior corresponde a um total de **6 horas de estudo semanal**.

## Boas práticas de estudo

- Define objetivos específicos para cada sessão.
- Estabelece durações realistas.
- Reserva períodos de descanso.
- Prioriza disciplinas com avaliações próximas.
- Evita acumular sessões excessivamente longas.
- Atualiza o estado das sessões realizadas.
- Ajusta o planeamento sempre que necessário.

## Armazenamento dos dados

As sessões de estudo são armazenadas localmente no ficheiro `planobase_dados.json`.

Os dados guardados permanecem disponíveis entre diferentes utilizações da aplicação.

## Limitações da versão atual

:::note Desenvolvimento futuro
O temporizador Pomodoro, as estatísticas avançadas de desempenho e a exportação de relatórios foram considerados durante o planeamento inicial do projeto, mas não foram implementados na versão atual.
:::

## Próximos passos

Consulta a documentação sobre persistência de dados para compreender como o PlanoBase guarda e recupera as informações académicas.
