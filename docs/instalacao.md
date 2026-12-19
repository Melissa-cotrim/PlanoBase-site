
---
sidebar_position: 2
title: Instalação
description: Aprende a instalar e executar a aplicação PlanoBase.
---

# Instalação da aplicação

Este guia apresenta os passos necessários para instalar e executar o PlanoBase no teu computador.

## Requisitos do sistema

Antes de começar, verifica se tens os seguintes requisitos:

| Requisito | Descrição |
| --- | --- |
| Sistema operativo | Windows, macOS ou Linux |
| Python | Python 3 |
| Git | Necessário caso pretendas clonar o repositório |
| Terminal | CMD, PowerShell ou outro terminal compatível |
| Editor de código | Visual Studio Code (opcional) |

A aplicação utiliza módulos da biblioteca padrão do Python, não sendo necessária a instalação de dependências externas para as funcionalidades implementadas.

## 1. Instalar o Python

Acede ao website oficial do Python:

[https://www.python.org/downloads/](https://www.python.org/downloads/)

Descarrega e instala uma versão do Python 3 compatível com o teu sistema operativo.

:::tip Utilizadores Windows
Caso o instalador apresente a opção **Add Python to PATH**, seleciona-a antes de iniciar a instalação.
:::

Após a instalação, abre o terminal e executa:

```bash
python --version
```

Caso o comando não funcione, experimenta:

```bash
python3 --version
```

No Windows, também podes experimentar:

```bash
py --version
```

## 2. Descarregar o PlanoBase

Existem duas formas de obter o código-fonte da aplicação.

### Opção A — Descarregar em formato ZIP

1. Acede ao [repositório oficial do PlanoBase](https://github.com/Melissa-cotrim/PlanoBase).
2. Clica no botão **Code**.
3. Seleciona **Download ZIP**.
4. Extrai o conteúdo do ficheiro descarregado para uma pasta no computador.

### Opção B — Clonar o repositório com Git

Caso tenhas o Git instalado, abre o terminal e executa:

```bash
git clone https://github.com/Melissa-cotrim/PlanoBase.git
```

Entra na pasta do projeto:

```bash
cd PlanoBase
```

## 3. Estrutura da aplicação

Após descarregar o projeto, encontrarás os seguintes ficheiros principais:

| Ficheiro | Responsabilidade |
| --- | --- |
| main.py | Menu principal e execução da aplicação |
| utilizadores.py | Gestão do perfil do estudante |
| disciplinas.py | Gestão de disciplinas e tópicos |
| tarefas.py | Gestão de tarefas académicas |
| sessoes.py | Gestão de sessões de estudo |
| dados.py | Carregamento e armazenamento de dados |
| README.md | Informações gerais sobre o projeto |
| .gitignore | Exclusão de ficheiros do controlo de versões |

## 4. Executar a aplicação

Abre o terminal na pasta que contém o ficheiro `main.py`.

Executa o seguinte comando:

```bash
python main.py
```

Em sistemas que utilizam o comando `python3`, executa:

```bash
python3 main.py
```

No Windows, também podes utilizar:

```bash
py main.py
```

O menu principal do PlanoBase será apresentado no terminal.

## 5. Armazenamento de dados

O PlanoBase utiliza um ficheiro JSON denominado `planobase_dados.json` para guardar os dados do utilizador.

Este ficheiro é criado pela aplicação quando os dados são guardados.

As informações permanecem disponíveis entre diferentes utilizações da aplicação.

:::warning Atenção
Não elimines o ficheiro `planobase_dados.json` caso pretendas manter os dados registados anteriormente.
:::

## Resolução de problemas

### O comando Python não é reconhecido

Verifica se o Python está instalado corretamente e disponível no PATH do sistema.

### O ficheiro main.py não foi encontrado

Confirma que o terminal está aberto na pasta correta do projeto.

### O comando Git não é reconhecido

Instala o Git através do seu [website oficial](https://git-scm.com/) ou utiliza a opção de descarregamento em formato ZIP.

## Instalação concluída

Depois de executares a aplicação com sucesso, podes começar a organizar as tuas disciplinas, tarefas e sessões de estudo.
