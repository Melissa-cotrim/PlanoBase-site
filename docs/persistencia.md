---
sidebar_position: 8
title: Persistência de dados
description: Compreende como o PlanoBase guarda e recupera as informações do utilizador.
---

# Persistência de dados

O PlanoBase utiliza um sistema de persistência de dados que permite conservar as informações académicas entre diferentes utilizações da aplicação.

Desta forma, o estudante não necessita de introduzir novamente os seus dados sempre que inicia a aplicação.

## Sistema de armazenamento

A aplicação utiliza o formato JSON (JavaScript Object Notation) para armazenar as informações localmente.

O ficheiro responsável pelo armazenamento dos dados é:

`planobase_dados.json`

Este formato permite representar informações de forma estruturada, facilitando o armazenamento e a recuperação dos dados.

## Informações armazenadas

| Categoria | Informações |
| --- | --- |
| Perfil | Dados pessoais e académicos do estudante. |
| Disciplinas | Nome, docente e ECTS. |
| Tópicos | Conteúdos associados às disciplinas e respetivos estados. |
| Tarefas | Atividades académicas, prioridades, prazos e estados. |
| Sessões | Planeamento das sessões de estudo. |

## Funcionamento da persistência

O sistema de persistência é gerido pelo módulo `dados.py`.

Este módulo disponibiliza duas funções principais:

| Função | Responsabilidade |
| --- | --- |
| carregar_dados() | Recuperar as informações armazenadas. |
| guardar_dados() | Guardar as informações no ficheiro JSON. |

O funcionamento geral pode ser representado pelas seguintes etapas:

1. O utilizador inicia a aplicação.
2. A aplicação carrega os dados anteriormente guardados.
3. O utilizador consulta ou modifica as informações.
4. A aplicação guarda as alterações através do sistema de persistência.
5. Os dados ficam disponíveis para futuras utilizações.

## Estrutura do ficheiro JSON

O ficheiro de armazenamento encontra-se organizado em quatro categorias principais.

O exemplo seguinte representa uma estrutura simplificada, sem dados registados:

```json
{
  "utilizador": {},
  "disciplinas": [],
  "tarefas": [],
  "sessoes": []
}
```

Cada categoria é responsável pelo armazenamento das informações relacionadas com uma determinada área da aplicação.

## Cópias de segurança

É recomendável realizar regularmente cópias de segurança do ficheiro de dados.

Para criar uma cópia de segurança:

1. Termina a execução da aplicação.
2. Localiza o ficheiro `planobase_dados.json`.
3. Copia o ficheiro.
4. Guarda a cópia numa localização segura.

:::tip Recomendação
Realiza uma cópia de segurança antes de atualizar a aplicação ou transferir os dados para outro computador.
:::

## Recuperação de dados

Caso necessites de recuperar informações anteriormente guardadas:

1. Fecha a aplicação.
2. Localiza a cópia de segurança.
3. Coloca o ficheiro na pasta da aplicação.
4. Confirma que o nome do ficheiro é `planobase_dados.json`.
5. Inicia novamente o PlanoBase.

:::warning Atenção
A substituição do ficheiro de dados poderá provocar a perda das informações registadas após a realização da cópia de segurança.
:::

## Privacidade e segurança

Os dados são armazenados localmente no computador do utilizador.

A versão atual do PlanoBase não utiliza serviços de armazenamento na nuvem nem bases de dados remotas.

O ficheiro de dados encontra-se excluído do controlo de versões através do ficheiro `.gitignore`, evitando a publicação acidental das informações pessoais no repositório GitHub.

## Resolução de problemas

### Os dados anteriores não aparecem

Verifica se o ficheiro de dados se encontra na localização utilizada pela aplicação.

### O ficheiro de dados foi eliminado

Caso exista uma cópia de segurança, utiliza-a para recuperar as informações.

### O ficheiro JSON foi alterado manualmente

Alterações incorretas podem comprometer a leitura dos dados. Recomenda-se a utilização das funcionalidades da aplicação para modificar as informações.

## Limitações da versão atual

O sistema de armazenamento apresenta algumas limitações:

- Armazenamento exclusivamente local.
- Ausência de sincronização entre dispositivos.
- Ausência de cópias de segurança automáticas.
- Ausência de armazenamento numa base de dados remota.

Estas funcionalidades poderão ser consideradas em futuras versões do PlanoBase.

## Conclusão

A persistência de dados constitui uma componente fundamental do PlanoBase, garantindo a continuidade da organização académica e permitindo ao estudante recuperar as informações anteriormente registadas.
