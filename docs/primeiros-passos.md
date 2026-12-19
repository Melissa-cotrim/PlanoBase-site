
---
sidebar_position: 3
title: Primeiros passos
description: Aprende a utilizar o PlanoBase pela primeira vez.
---

# Primeiros passos

Depois de instalar o PlanoBase, podes começar a organizar o teu percurso académico através das funcionalidades disponíveis na aplicação.

Este guia apresenta uma sequência recomendada para novos utilizadores.

## 1. Iniciar a aplicação

Abre o terminal na pasta do PlanoBase e executa:

```bash
python main.py
```

Após a execução, será apresentado o menu principal da aplicação.

## 2. Conhecer o menu principal

O menu principal permite aceder às diferentes áreas da aplicação.

| Área | Finalidade |
| --- | --- |
| Perfil | Gerir os dados pessoais e académicos do estudante. |
| Disciplinas e tópicos | Organizar as disciplinas e os conteúdos de estudo. |
| Tarefas | Gerir trabalhos, avaliações, prioridades e prazos. |
| Sessões de estudo | Planear períodos dedicados ao estudo. |
| Ajuda | Consultar informações de utilização. |
| Sair | Terminar a execução da aplicação. |

A navegação é realizada através da introdução das opções apresentadas na consola.

:::note Funcionalidades disponíveis
Algumas opções previstas durante o planeamento inicial do projeto poderão estar reservadas para futuras versões da aplicação.
:::

## 3. Criar o perfil de estudante

A primeira ação recomendada é criar o teu perfil.

Acede à área de gestão de perfil e preenche os dados solicitados pela aplicação.

O perfil permite personalizar a utilização do PlanoBase e manter as informações académicas organizadas.

## 4. Adicionar disciplinas

Depois de criares o perfil, regista as disciplinas que frequentas.

Exemplo de disciplina:

| Campo | Exemplo |
| --- | --- |
| Nome | Ambientes de Desenvolvimento Colaborativo |
| Docente | Nome do docente |
| ECTS | 6 |

Os valores apresentados são meramente ilustrativos.

Podes posteriormente associar tópicos de estudo a cada disciplina.

## 5. Organizar tarefas académicas

Regista os trabalhos, testes e outras atividades que necessitas de realizar.

Sempre que possível, associa cada tarefa à disciplina correspondente e define uma prioridade adequada.

O PlanoBase permite trabalhar com três níveis de prioridade:

- Alta.
- Média.
- Baixa.

:::tip Organização
Atribui prioridade alta às tarefas mais urgentes e utiliza os prazos para organizar antecipadamente as tuas responsabilidades.
:::

## 6. Planear sessões de estudo

Cria sessões de estudo associadas às disciplinas que pretendes estudar.

Define a data, a hora de início e a duração estimada de cada sessão.

Por exemplo:

| Campo | Exemplo |
| --- | --- |
| Disciplina | Ambientes de Desenvolvimento Colaborativo |
| Data | 20/01/2027 |
| Hora de início | 14:00 |
| Duração | 60 minutos |

As sessões permitem distribuir o tempo de estudo de forma organizada.

## 7. Acompanhar as atividades

À medida que realizas as tarefas e sessões de estudo, atualiza os respetivos estados na aplicação.

Desta forma, podes distinguir as atividades pendentes das atividades concluídas.

## 8. Terminar a utilização

Quando terminares, utiliza a opção de saída disponível no menu principal.

Os dados guardados pela aplicação ficam armazenados no ficheiro `planobase_dados.json`, permitindo recuperar as informações numa utilização posterior.

## Boas práticas de utilização

- Mantém as informações das disciplinas atualizadas.
- Regista os trabalhos assim que forem anunciados.
- Define prioridades realistas.
- Distribui as sessões de estudo ao longo da semana.
- Atualiza regularmente o estado das tarefas.
- Realiza cópias de segurança do ficheiro de dados.

## Próximos passos

Depois de conheceres o funcionamento geral do PlanoBase, consulta os guias específicos de cada funcionalidade para aprofundar a utilização da aplicação.
