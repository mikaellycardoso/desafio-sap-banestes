# 🏦 SAP - Sistema Simplificado de Acompanhamento de Processos

![Status](https://img.shields.io/badge/Status-Concluído-success)
![Stack](https://img.shields.io/badge/Stack-Google_Apps_Script_|_Tailwind_CSS-blue)

## 📌 Sobre o Projeto
O SAP é uma aplicação web desenvolvida para otimizar o fluxo de Ajuizamento Bancário. O sistema atua como uma ferramenta de tomada de decisão para analistas, aplicando regras de negócio automáticas para filtrar a viabilidade econômica de processos judiciais de recuperação de crédito.

## 🚀 Funcionalidades e Regras de Negócio
- **Dashboard Analítico:** KPIs em tempo real mostrando volume da carteira, exposição financeira total e índice de viabilidade.
- **Motor de Viabilidade (R$ 15k):** Alerta visual automático para processos com dívida inferior a R$ 15.000,00, indicando baixa viabilidade jurídica frente aos custos operacionais.
- **Priorização Dinâmica:** Identificação automática com tag de "Alta Prioridade" para contratos que possuem garantias reais (Carro, Moto, Imóvel ou Equipamento).
- **CRUD Completo:** Criação, leitura, atualização e exclusão de processos, com dropdown restrito aos status oficiais (Iniciado, Analisando, Pendente, Paralisado, Finalizado).
- **Busca e Filtros In-Memory:** Paginação, ordenação e filtros cruzados processados no frontend para garantir respostas em milissegundos sem sobrecarregar o servidor.

## 🛠️ Tecnologias Utilizadas
- **Backend:** Google Apps Script (JavaScript/ES6)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Estilização:** Tailwind CSS (via CDN)
- **Banco de Dados:** Google Sheets (Arquitetura relacional simulada com cruzamento de IDs)

## 🧠 Desafios Técnicos Resolvidos
1. **Data Wrangling & Sanitização:** Implementação de lógica no backend para receber dados monetários com máscaras (`R$`, `.`, `,`) do frontend e convertê-los de forma segura para `float` no banco de dados.
2. **Preservação de Formatação:** Uso de expressões regulares e injeção de aspas simples para garantir que o Google Sheets não desformatasse contratos com zeros à esquerda (ex: `0015001209`).
3. **Cruzamento Relacional:** Desenvolvimento de funções de busca (`find`) no backend para cruzar as abas de Processos, Clientes, Produtos e Unidades, entregando nomes amigáveis para a interface do usuário.

## 🤝 Autor
Desenvolvido por **Mikaelly Cardoso**
- [LinkedIn](www.linkedin.com/in/mikaelly-cardoso)
- [Portfólio Web](https://mikaellycardoso.github.io/mikaelly-cardoso.github.io/)
