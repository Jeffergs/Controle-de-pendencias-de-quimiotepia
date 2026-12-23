 <div align="center">

# Controle de Pendências de Quimioterapia

![Google Sheets](https://img.shields.io/badge/Google_Sheets-Planilhas-34A853?style=for-the-badge&logo=googlesheets&logoColor=white)
![Google Apps Script](https://img.shields.io/badge/Google_Apps_Script-Automatização-4285F4?style=for-the-badge&logo=googleappsscript&logoColor=white)
![Mermaid](https://img.shields.io/badge/Mermaid-Diagramas-FF3670?style=for-the-badge)

<p>Ferramenta digital para registro, organização e acompanhamento de prescrições de quimioterapia pendentes. Desenvolvido utilizando Google Sheets e Google Apps Script.</p>


</div>

---

<a id="índice"></a>

# 📑 Índice

1. [📝 Sobre o projeto](#sobre-o-projeto)
2. [🏆 Impacto e reconhecimento institucional](#impacto)
3. [🚨 Problema identificado](#problema-identificado)
4. [🏗️ Arquitetura da solução](#arquitetura-da-solução)
5. [📋 Estrutura e funcionamento da ferramenta](#estrutura-e-funcionamento-da-ferramenta)
6. [⚙️ Estrutura técnica e automações](#estrutura-técnica-e-automações)
7. [💻 Tecnologias e recursos utilizados](#tecnologias-e-recursos-utilizados)
8. [⚠️ Limitações conhecidas](#limitações-conhecidas)
9. [📸 Demonstração da ferramenta](#demonstração-da-ferramenta)
10. [📂 Estrutura do repositório](#estrutura-do-repositório)
11. [🔐 Privacidade e demonstração](#privacidade-e-demonstração)
12. [📝 Considerações finais](#considerações-finais)

---

<a id="sobre-o-projeto"></a>

# 📝 Sobre o projeto

No contexto deste projeto, uma **prescrição de quimioterapia pendente** é aquela que ainda não está disponível quando o paciente chega ao hospital para realizar o tratamento, impedindo a abertura do atendimento. Nessa situação, é necessário identificar sua localização e acompanhar sua disponibilização.

O **Controle de Pendências de Quimioterapia** é uma ferramenta desenvolvida para auxiliar no registro, na organização e no acompanhamento dessas pendências.

O projeto surgiu de uma iniciativa própria para melhorar a organização do fluxo operacional, facilitar a comunicação entre os profissionais envolvidos e proporcionar maior visibilidade sobre a localização e a situação das prescrições.

A solução utiliza o Google Sheets como interface de gerenciamento e armazenamento dos registros, enquanto o Google Apps Script automatiza o preenchimento de datas e horários associados a determinados eventos.

Além do acompanhamento diário, a ferramenta mantém um histórico de registros que permite consultar ocorrências anteriores, apoiar auditorias internas e fornecer informações para análises relacionadas às manifestações encaminhadas à ouvidoria.

⬆️ [Voltar ao índice](#índice)

---

<a id="impacto"></a>
# 🏆 Impacto e reconhecimento institucional

O desenvolvimento dessa ferramenta representa uma das minhas contribuições para a melhoria dos processos da Quimioterapia Clínica. Em dezembro de 2026, a área esteve entre as reconhecidas pelo ICESP pelos resultados alcançados na Pesquisa de Satisfação dos Pacientes, com média anual do Net Promoter Score (NPS) entre 95 e 100. Fazer parte de uma equipe que alcançou esse reconhecimento torna essa iniciativa ainda mais significativa, pois tive a oportunidade de aplicar tecnologia para atender a uma necessidade real do setor e contribuir com o trabalho desenvolvido coletivamente.

![Equipe da Quimioterapia Clínica do ICESP durante o reconhecimento institucional pelos resultados no NPS](screenshots/nps.png)

*Equipe da Quimioterapia Clínica do ICESP durante a ocasião de entrega dos certificados.*

*Fonte: Matéria institucional — Áreas do Icesp recebem certificados por resultados no NPS.*

⬆️ [Voltar ao índice](#índice)

---

<a id="problema-identificado"></a>

# 🚨 Problema identificado

Anteriormente, o registro e o acompanhamento das pendências de prescrições de quimioterapia eram realizados manualmente, por meio de anotações em papel, sem um meio centralizado de consulta e sem acesso facilitado às informações por todos os profissionais da recepção e pela supervisão da recepção.

O acompanhamento das prescrições envolve diferentes etapas, profissionais e setores hospitalares. Durante esse processo, é necessário consultar informações distribuídas em diferentes controles e acompanhar continuamente a localização e a situação das prescrições.

Nesse contexto, a ausência de registros centralizados e de fácil acesso dificultava:

- Identificar a localização atual de uma prescrição.
- Acompanhar o andamento das pendências.
- Identificar quando uma pendência foi comunicada a determinado profissional.
- Verificar quanto tempo uma pendência permaneceu aguardando resolução.
- Recuperar informações de atendimentos anteriores.
- Consultar registros para apoiar auditorias internas e respostas à ouvidoria.

Diante desse cenário, surgiu a necessidade de desenvolver uma ferramenta que substituísse os registros manuais por um controle digital centralizado, facilitando o acesso às informações, a comunicação entre os profissionais e o acompanhamento das pendências.

⬆️ [Voltar ao índice](#índice)

---

<a id="arquitetura-da-solução"></a>

# 🏗️ Arquitetura da solução

A solução é composta por uma ferramenta principal desenvolvida no Google Sheets e duas planilhas que já existiam anteriormente, mas que são utilizadas como fontes de consulta para apoiar a localização e o acompanhamento das prescrições de quimioterapia.

## 3.1. Planilhas auxiliares

**Protocolo de Movimentação**

O Protocolo de Movimentação é utilizado para acompanhar o percurso das prescrições entre os setores do hospital e identificar sua localização atual. Também permite consultar movimentações anteriores dos pacientes, quando necessário.

Esse protocolo apresenta informações como setor de origem, setor de destino, RGHC, data e horário do envio, responsável pelo envio, confirmação, data e horário do recebimento e responsável pelo recebimento, entre outras.


**Protocolo do Dia Seguinte**

O Protocolo do Dia Seguinte é utilizado como fonte complementar de consulta. Sua utilização depende da classificação do paciente:

- **Pacientes D1:** primeiro, consulta-se o Protocolo de Movimentação. Caso a prescrição não seja localizada, consulta-se o Protocolo do Dia Seguinte.
- **Pacientes que não são D1:** a consulta é realizada diretamente no Protocolo do Dia Seguinte.

Esse protocolo apresenta informações como RGHC, horário agendado, dia do ciclo, confirmação, situação da prescrição (status) e observações.

Entre os status utilizados estão:

- `ENF 5º`, `ENF 4º` e `ENF 3º`: indicam o setor em que a prescrição está registrada.
- `GAVETA DO DIA`: indica que a prescrição está na gaveta da recepção, mas foi arquivada na letra incorreta ou, embora esteja na letra correta, não foi localizada pela equipe da recepção.
- `DAR BAIXA`: indica uma situação que exige uma verificação adicional para pacientes que não são D1.

### Verificação de prescrições com status DAR BAIXA

Para pacientes que não são D1, quando a prescrição apresenta o status `DAR BAIXA` no Protocolo do Dia Seguinte, consulta-se inicialmente a agenda geral do paciente para identificar a última data em que ele realizou quimioterapia. Em seguida, consulta-se o Protocolo de Movimentação para verificar se a prescrição foi registrada como retorno ou ciclo finalizado.

- **Retorno:** a prescrição pode estar em diferentes locais relacionados ao atendimento anterior, como no box em que o paciente realizou a quimioterapia, com a equipe de enfermagem para alguma checagem ou na sala da supervisão, entre outros locais.
- **Ciclo finalizado:** a prescrição pode ter sido encaminhada por engano ao setor de arquivamento, embora ainda seja necessária para dar continuidade ao ciclo de quimioterapia atual. Nessa situação, é necessário solicitar sua recuperação ao setor de arquivamento.

## 3.2. Ferramenta principal

Após as consultas às planilhas auxiliares, a localização e a situação das prescrições são registradas manualmente na ferramenta principal, denominada **Controle de Pendências de Quimioterapia**.

A ferramenta possui duas abas:

- **Pacientes:** utilizada para o acompanhamento operacional das pendências do dia, permitindo registrar informações sobre pacientes, horários, localização das prescrições, responsáveis pelo acompanhamento e conclusão das pendências.
- **Histórico:** utilizada para armazenar os registros de dias anteriores, mantendo uma base histórica para consultas, auditorias internas e apoio às respostas de manifestações relacionadas a atrasos nas prescrições.

## 3.3. Diagrama de arquitetura

O diagrama apresenta a relação entre as planilhas auxiliares, o processo de consulta e a ferramenta principal.

```mermaid
flowchart TD
    A["Identificação de uma pendência"] --> B{"Paciente é D1?"}

    B -->|Sim| C["Consultar Protocolo de Movimentação"]
    C --> D{"Prescrição localizada?"}
    D -->|Sim| H["Registrar localização ou situação"]
    D -->|Não| E["Consultar Protocolo do Dia Seguinte"]

    B -->|Não| E

    E --> F{"Status DAR BAIXA?"}
    F -->|Não| H
    F -->|Sim| G["Consultar agenda geral do paciente"]
    G --> G1["Identificar a última data de realização da quimioterapia"]
    G1 --> G2["Consultar Protocolo de Movimentação"]
    G2 --> G3{"Como a prescrição foi registrada?"}
    G3 -->|Retorno| G4["Verificar possíveis locais da prescrição relacionados ao atendimento anterior"]
    G3 -->|Ciclo finalizado| G5["Solicitar a recuperação da prescrição ao setor de arquivamento"]
    G4 --> H
    G5 --> H

    H --> I["Controle de Pendências de Quimioterapia"]
```

As consultas às planilhas auxiliares são realizadas manualmente. Não existe integração automatizada entre essas fontes e a ferramenta principal.

⬆️ [Voltar ao índice](#índice)

---

<a id="estrutura-e-funcionamento-da-ferramenta"></a>

# 📋 Estrutura e funcionamento da ferramenta

## 4.1. Aba Pacientes

A aba `Pacientes` é utilizada para o acompanhamento das pendências do dia vigente.

Cada linha representa um registro de acompanhamento, contendo 14 colunas:

| Coluna | Campo | Descrição |
|---|---|---|
| A | Data | Data em que a pendência foi registrada. |
| B | Ingresso | Horário de entrada do paciente na fila de pendências. |
| C | Nome | Nome do paciente. |
| D | RGHC | Identificador do paciente, utilizado para iniciar o preenchimento automático de data e horário. |
| E | Horário QT | Horário agendado para a quimioterapia. |
| F | Qtde PMs | Quantidade de prescrições médicas de quimioterapia. |
| G | Consulta/coleta/encaixe? | Tipo de atendimento ou procedimento realizado no mesmo dia, antes da quimioterapia, ou indicação de encaixe. Essa informação influencia o cálculo do tempo de espera registrado na coluna L. | 
| H | Andar | Localização ou situação atual da prescrição. |
| I | Ciente | Lista de profissionais da enfermagem que recebem a comunicação sobre a pendência. |
| J | Ciente (horário) | Horário em que a pendência foi comunicada ao profissional da enfermagem. |
| K | Conclusão | Horário de conclusão da pendência. |
| L | Espera | Tempo de espera calculado com base no horário de ingresso registrado na coluna B. | 
| M | Observação | Campo livre para informações complementares. |
| N | Passada por | Lista de profissionais da recepção responsáveis por encaminhar a pendência a quem realiza o acompanhamento. |


## 4.2. Aba Histórico

A aba `Histórico` armazena os registros de dias anteriores.

Sua finalidade é permitir consultas retrospectivas, apoiar auditorias internas e fornecer informações para análises relacionadas às manifestações encaminhadas à ouvidoria.

O arquivamento é realizado manualmente, seguindo a rotina diária:

1. Copiar os registros da aba `Pacientes`.
2. Inserir os registros ao final da aba `Histórico`, utilizando a colagem normal para preservar a formatação.
3. Limpar os registros da aba `Pacientes`.
4. Restaurar as fórmulas de cálculo do tempo de espera nas linhas liberadas.

## 4.3. Fluxo operacional

O funcionamento da ferramenta pode ser representado pelas seguintes etapas:

1. Identificação de uma prescrição pendente.
2. Consulta às planilhas auxiliares para verificar a localização da prescrição, conforme a classificação do paciente.
3. Registro das informações na aba `Pacientes`.
4. Preenchimento automático da data e do horário de ingresso, quando informado o RGHC.
5. Atualização da localização ou situação da prescrição na coluna `Andar`.
6. Comunicação da pendência ao profissional da enfermagem.
7. Registro automático do horário da comunicação.
8. Atualização da situação operacional e registro da conclusão, conforme as regras estabelecidas.
9. Acompanhamento do tempo de espera.
10. Transferência manual dos registros para a aba `Histórico` no início da rotina diária seguinte.

⬆️ [Voltar ao índice](#índice)

---

<a id="estrutura-técnica-e-automações"></a>

# ⚙️ Estrutura técnica e automações

O sistema combina recursos do Google Sheets e Google Apps Script para padronizar o preenchimento, automatizar determinados registros e facilitar o acompanhamento das pendências.

## 5.1. Google Apps Script

A ferramenta utiliza a função `onEdit(e)`, acionada automaticamente quando uma edição é realizada na planilha.

As automações implementadas são:

| Coluna alterada | Comportamento |
|---|---|
| B - Ingresso | Valida os valores inseridos manualmente, permitindo somente horários válidos. Quando uma entrada inválida é identificada, como um texto ou valor que não representa um horário, o conteúdo da célula é apagado e uma notificação é exibida ao usuário. |
| D - RGHC | Ao preencher o identificador, registra automaticamente a data na coluna A, o horário de ingresso na coluna B e inicia a contagem do tempo de espera na coluna L. Ao apagar o identificador, limpa os valores das colunas A, B e K e zera a contagem na coluna L.|
| I - Ciente | Ao informar o profissional comunicado, registra automaticamente o horário na coluna J, desde que ela esteja vazia. Ao apagar o nome do profissional, limpa o horário correspondente. |
| H - Andar | Para os valores `11° - Recep`, `Suspenso`, `Não esperou` e `Remarcou`, registra automaticamente o horário de conclusão na coluna K, caso ela esteja vazia. Para os demais valores ou quando o campo é apagado, limpa o conteúdo da coluna K. |
| G - Consulta/coleta/encaixe? | Quando selecionada a opção `1° Consulta. Depois qt`, registra automaticamente o horário na coluna K, caso ela esteja vazia. Para os demais valores ou quando o campo é apagado, limpa o conteúdo da coluna K, desde que a coluna H não contenha um dos valores que também registram o horário de conclusão. |

O preenchimento automático utiliza a data e o horário atuais do ambiente de execução, com formatação específica para cada campo.

## 5.2. Fórmula de cálculo do tempo de espera

A coluna L (`Espera`) utiliza uma fórmula do Google Sheets para calcular o tempo decorrido desde o ingresso da pendência.

A mesma lógica de cálculo é utilizada nas abas `Pacientes` e `Histórico`.

**Fórmula utilizada:**

```excel
=SE(OU(D3=""; B3=""); 0; SE(OU(H3="11° - Recep"; H3="Suspenso"; H3="Não esperou"; H3="Remarcou"; G3="1° Consulta. Depois qt"); K3-B3; MOD(AGORA()-B3; 1)))
```

A fórmula funciona em três etapas:

1. **Verificação dos campos obrigatórios:** se o RGHC ou o horário de ingresso estiverem vazios, retorna zero.
2. **Cálculo para situações específicas:** quando a coluna H apresenta `11° - Recep`, `Suspenso`, `Não esperou` ou `Remarcou`, ou quando a coluna G apresenta `1° Consulta. Depois qt`, calcula a diferença entre o horário de conclusão e o horário de ingresso (`K3-B3`).
3. **Cálculo do tempo de espera em andamento:** para as demais situações, utiliza `MOD(AGORA()-B3; 1)` para calcular o tempo transcorrido entre o ingresso e o horário atual.

A fórmula foi validada para a rotina operacional da ferramenta. Como o funcionamento da quimioterapia ocorre entre 06h e 19h, não há situações operacionais em que uma pendência iniciada antes da meia-noite seja concluída no dia seguinte.

## 5.3. Validação de dados

Para padronizar o preenchimento e reduzir divergências nos registros, a aba `Pacientes` utiliza listas suspensas (*dropdowns*) nas colunas E, F, G, H, I e N.

| Coluna | Campo | Opções disponíveis |
|---|---|---|
| E | Horário QT | Horários predefinidos em intervalos de 30 minutos, das 7h às 18h.. |
| F | Qtde PMs | Quantidades de 1 a 5 prescrições médicas. |
| G | Consulta/coleta/encaixe? | Passou em consulta, Fez coleta, Não, Coleta e consulta, Encaixe e `1° Consulta. Depois qt`. |
| H | Andar | Localizações e situações operacionais, como `1° Andar`, `3° Andar`, `4° Andar`, `5° Andar`, `11° - Enf`, `11° - Farm`, `11° - Recep`, `Suspenso`, `Não é D1`, `Montando`, `Gaveta`, `Osasco`, `Não esperou`, `Remarcou`, `Ret infusor` e `B.O.`. |
| I | Ciente |  Lista de profissionais da enfermagem que recebem a comunicação da pendência. |
| N | Passada por | Lista de profissionais da recepção responsáveis por encaminhar a pendência a quem realiza o acompanhamento. |

As opções possuem identificação visual por cores, facilitando a seleção e a leitura das informações.

## 5.4. Formatação condicional

A ferramenta utiliza regras de formatação condicional para destacar visualmente as pendências de acordo com a localização ou situação da prescrição.

As regras identificadas incluem:

| Coluna | Condição | Cor aplicada |
|---|---|---|
| H | `11° - Recep` | Verde |
| H | `11° - Enf` | Laranja |
| H | `11° - Farm` | Amarelo |
| H | `Montando` | Ciano |
| H | `Suspenso` | Vermelho |
| H | `Não é D1` | Preto |
| H | `Gaveta` | Rosa-claro |
| H | `Remarcou` | Magenta |
| H | `Não esperou` | Ocre |
| G | `1° Consulta. Depois qt` | Azul |
| H | `1° Andar`, `3° Andar`, `4° Andar` ou `5° Andar` | Bordô |

As regras são aplicadas à linha inteira, verificando os valores das colunas G e H. Na configuração observada, o intervalo de aplicação é `A2:N679`.

Além das comparações diretas de valores, a ferramenta utiliza a função `REGEXMATCH` para agrupar diferentes condições em uma única regra de formatação.

Exemplo utilizado para identificar os andares de quimioterapia:

```excel
=REGEXMATCH($H2; "1° Andar|3° Andar|4° Andar|5° Andar")
```

Esse recurso facilita a identificação visual das pendências e permite que os funcionários reconheçam rapidamente a localização ou situação de cada prescrição.

⬆️ [Voltar ao índice](#índice)

---

<a id="tecnologias-e-recursos-utilizados"></a>

# 💻 Tecnologias e recursos utilizados

| Tecnologia ou recurso | Aplicação |
|---|---|
| Google Sheets | Interface de gerenciamento e armazenamento dos registros. |
| Google Apps Script | Automação do registro de datas e horários por meio do gatilho `onEdit(e)`. |
| Fórmulas do Google Sheets | Cálculo dinâmico do tempo de espera. |
| Validação de dados | Padronização das informações por meio de listas suspensas. |
| Formatação condicional | Identificação visual das situações operacionais. |
| Mermaid | Representação gráfica da arquitetura e do fluxo operacional nesta documentação. |

⬆️ [Voltar ao índice](#índice)

---

<a id="limitações-conhecidas"></a>

# ⚠️ Limitações conhecidas

Apesar de facilitar o acompanhamento das pendências de prescrições médicas e a consulta de registros históricos, a ferramenta apresenta algumas limitações operacionais e estruturais.

## 7.1. Dependência de processos manuais

A ferramenta não possui integração automatizada com as planilhas auxiliares utilizadas no processo de localização das prescrições. Por isso, os funcionários precisam consultar essas planilhas separadamente e atualizar manualmente a localização ou a situação da prescrição na coluna `Andar`.

Além disso, o arquivamento dos registros é realizado manualmente. No início da rotina diária, os dados da aba `Pacientes` são copiados para o final da aba `Histórico`. Em seguida, os registros do dia são removidos de `Pacientes`, e as fórmulas necessárias são restauradas.

## 7.2. Conflitos durante a edição simultânea

A ferramenta permite que vários funcionários editem a planilha simultaneamente. Embora esse uso compartilhado ocorra normalmente, existe a possibilidade de conflitos de edição ou sobrescrita de informações, especialmente quando diferentes usuários alteram os mesmos registros.

## 7.3. Rastreabilidade limitada das alterações

Existe dificuldade para identificar quem realizou determinada alteração em um registro. A ferramenta não possui um mecanismo próprio de auditoria que associe cada modificação ao funcionário responsável, dificultando a identificação da origem de alterações específicas.

## 7.4. Ausência de proteção contra alterações indevidas

A planilha não possui mecanismos de proteção específicos para impedir a exclusão acidental de informações ou a alteração indevida de fórmulas, cabeçalhos e estruturas. Dessa forma, usuários com permissão de edição podem modificar esses elementos, o que pode comprometer a integridade dos dados e o funcionamento da ferramenta.

## 7.5. Resumo das limitações

| Limitação | Impacto operacional |
|---|---|
| Ausência de integração automatizada | Exige a consulta manual das planilhas auxiliares e a atualização das informações na ferramenta principal. |
| Arquivamento manual | Depende da execução correta da rotina diária de transferência dos registros para o histórico. |
| Conflitos de edição | Pode ocasionar sobrescrita ou inconsistência de informações durante alterações simultâneas. |
| Rastreabilidade limitada | Dificulta identificar o responsável por alterações específicas. |
| Ausência de proteção estrutural | Permite alterações acidentais ou indevidas em dados, fórmulas, cabeçalhos e estruturas da planilha. |

Essas limitações representam oportunidades de melhoria para futuras versões, especialmente em relação à integração entre as fontes de informação, à automatização de rotinas, ao controle de alterações e à proteção da integridade dos dados.

⬆️ [Voltar ao índice](#índice)

---

<a id="demonstração-da-ferramenta"></a>

# 📸 Demonstração da ferramenta

Esta seção apresenta capturas de tela do **Sistema de acompanhamento de pendencias de prescrições de quimioterapia**, utilizando dados fictícios para demonstrar a interface e os principais recursos da ferramenta.

## 8.1. Acompanhamento de pacientes

A aba `Pacientes` é utilizada para o acompanhamento diário das pendências de prescrições médicas. Ela reúne informações de identificação, agendamento, localização, comunicação com a equipe de enfermagem, conclusão e tempo de espera.

Para facilitar a visualização de todas as colunas, a interface foi dividida em duas capturas de tela.

**Colunas A–I — Identificação e acompanhamento inicial**

![Aba Pacientes — colunas A a I](screenshots/Pacientes.01.png)

**Colunas J–N — Comunicação, conclusão e observações**

![Aba Pacientes — colunas J a N](screenshots/Pacientes.02.png)

## 8.2. Histórico de registros

A aba `Histórico` armazena os registros de dias anteriores, permitindo consultas retrospectivas e auxiliando em auditorias internas e na apuração de ocorrências relacionadas a atrasos nas prescrições.

Assim como na aba `Pacientes`, as capturas foram divididas em duas partes para preservar a legibilidade.

**Colunas A–I — Identificação e acompanhamento dos registros**

![Aba Histórico — colunas A a I](screenshots/Histórico.01.png)

**Colunas J–N — Comunicação, conclusão e observações**

![Aba Histórico — colunas J a N](screenshots/Histórico.02.png)

As capturas também permitem observar recursos utilizados na rotina de acompanhamento, como listas suspensas, formatação condicional e campos destinados ao registro dos horários e do tempo de espera.

⬆️ [Voltar ao índice](#índice)

---

<a id="estrutura-do-repositório"></a>

# 📂 Estrutura do repositório

A organização dos arquivos do projeto segue a seguinte estrutura:

```text
Sistema-de-acompanhamento-de-pendencias-de-prescricoes-de-quimioterapia/
│
├── README.md
│
├── scripts/
│   └── pacientes_qt.gs
│
└── screenshots/
    ├── Pacientes.01.png
    ├── Pacientes.02.png
    ├── Histórico.01.png
    └── Histórico.02.png
```

⬆️ [Voltar ao índice](#índice)

---

<a id="privacidade-e-demonstração"></a>

# 🔐 Privacidade e demonstração

Este repositório destina-se à apresentação técnica e à demonstração das funcionalidades do projeto.

As capturas de tela utilizadas na documentação contêm exclusivamente dados fictícios, incluindo identificadores, nomes, profissionais, datas, horários e observações.

Nenhum dado real de pacientes é utilizado na demonstração pública.

⬆️ [Voltar ao índice](#índice)

---

<a id="considerações-finais"></a>

# 📝 Considerações finais

O desenvolvimento do **Sistema de acompanhamento de pendencias de prescrições de quimioterapia** representa uma iniciativa de identificação de problemas operacionais e aplicação de tecnologia para aprimorar processos de trabalho.

A experiência envolveu o levantamento de necessidades, a organização de informações, a definição de regras de negócio e a implementação de automações utilizando ferramentas do ecossistema Google.

A solução busca proporcionar maior organização das pendências, padronização dos registros, visibilidade sobre os tempos de espera e disponibilidade de informações históricas para consultas e auditorias.

Mais do que centralizar informações em uma planilha, o projeto demonstra como recursos tecnológicos acessíveis podem ser aplicados para apoiar processos operacionais e contribuir para a organização do fluxo de trabalho.

⬆️ [Voltar ao índice](#índice)
