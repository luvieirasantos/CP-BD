# 🚀 Projeto BD2TDSPY - Conversão SQL para MongoDB

**Desenvolvido por:** RM558935 - Lu Vieira Santos  
**Disciplina:** Banco de Dados NoSQL  
**Database:** BD2TDSPY

---

## 📦 Conteúdo do Projeto

Este projeto contém a conversão completa de um sistema de banco de dados relacional (Oracle SQL) para NoSQL (MongoDB).

### 📁 Arquivos Incluídos

| Arquivo | Descrição | Linhas | Tamanho |
|---------|-----------|--------|---------|
| **BD2TDSPY_MongoDB.js** | Script principal de criação do database | 1051 | 27KB |
| **CRUD_Operations_MongoDB.js** | Exemplos práticos de operações CRUD | 512 | 14KB |
| **README_BD2TDSPY.md** | Documentação técnica completa | 388 | 8.6KB |
| **QUICK_START.md** | Guia rápido de início | 409 | 8.3KB |
| **ESTRUTURA_VISUAL.md** | Estrutura visual e diagramas | 417 | 11KB |

**Total:** 2.777 linhas de código e documentação

---

## 🎯 O Que Foi Implementado

### ✅ Collections Criadas

1. **clientes** (10 registros)
   - Cliente principal: Lu Vieira Santos (RM558935)
   - Dados completos: nome, endereço, CNPJ, IE, etc.

2. **vendedores** (8 registros)
   - Nomes variados para demonstração
   - Salários e comissões definidos

3. **produtos** (15 registros)
   - Produtos de tecnologia (notebooks, periféricos, etc.)
   - Controle de estoque e preços

4. **pedidos** (10 registros)
   - Estrutura desnormalizada com itens e pagamentos embarcados
   - Relacionamento com clientes e vendedores
   - Múltiplos status (ABERTO, PROCESSANDO, EM TRANSITO, ENTREGUE)

5. **formas_pagamento** (6 registros)
   - Dinheiro, Cartão de Crédito/Débito, PIX, Boleto, Transferência

6. **audit_mov** (8 registros)
   - Log de auditoria de operações
   - Rastreamento de mudanças

### ✅ Índices Criados

- **18 índices** otimizados para performance
- Índices únicos em campos-chave
- Índices compostos para consultas complexas

### ✅ Dados e Relacionamentos

- **51 documentos** totais
- **Desnormalização** aplicada nos pedidos
- **Integridade referencial** preservada
- **Dados realistas** para demonstração

---

## 🚀 Como Usar

### 1️⃣ Instalação Rápida

```bash
# 1. Instalar MongoDB (se não tiver)
# Windows: baixe de mongodb.com
# macOS: brew install mongodb-community
# Linux: veja QUICK_START.md

# 2. Iniciar MongoDB
mongod

# 3. Executar o script
mongosh < BD2TDSPY_MongoDB.js
```

### 2️⃣ Verificar Instalação

```javascript
use BD2TDSPY
db.clientes.findOne({ rm: "558935" })
```

### 3️⃣ Explorar os Dados

Abra o MongoDB Compass e conecte-se ao database `BD2TDSPY`

---

## 📚 Guia de Leitura Recomendado

### Para Começar:
1. 📖 **QUICK_START.md** - Primeiros passos (15 min)
2. 🔧 **BD2TDSPY_MongoDB.js** - Execute o script
3. 🎨 **ESTRUTURA_VISUAL.md** - Entenda a arquitetura

### Para Aprender:
4. 💻 **CRUD_Operations_MongoDB.js** - Pratique operações
5. 📘 **README_BD2TDSPY.md** - Documentação completa

---

## 🎓 Conceitos Implementados

### Conversão Relacional → NoSQL

| Conceito SQL | Equivalente MongoDB |
|--------------|---------------------|
| Tabela | Collection |
| Linha | Document |
| Coluna | Field |
| JOIN | Embedded Document |
| Foreign Key | Reference |
| Trigger | Application Logic |
| Package | Service Layer |

### Modelagem NoSQL

- **Desnormalização** - Dados relacionados juntos
- **Documentos Embarcados** - Itens e pagamentos dentro do pedido
- **Referências** - Cliente e vendedor referenciados no pedido
- **Arrays** - Múltiplos itens e pagamentos por pedido

---

## 💡 Principais Características

### ✨ Vantagens da Conversão

1. **Performance**
   - Redução de JOINs complexos
   - Consultas mais rápidas (1 query vs múltiplas)
   - Menor latência

2. **Escalabilidade**
   - Sharding simples
   - Distribuição horizontal natural
   - Crescimento facilitado

3. **Flexibilidade**
   - Esquema dinâmico
   - Fácil evolução do modelo
   - Sem necessidade de migrations complexas

4. **Desenvolvimento**
   - Estrutura próxima aos objetos
   - Código mais limpo
   - Menos complexidade

---

## 📊 Estatísticas do Projeto

```
📦 Database: BD2TDSPY
├── 6 Collections
├── 51 Documentos
├── 18 Índices
└── ~100KB de dados

👥 Entidades:
├── 10 Clientes
├── 8 Vendedores
├── 15 Produtos
├── 10 Pedidos
├── 6 Formas de Pagamento
└── 8 Registros de Auditoria

🔍 Recursos:
├── Consultas básicas
├── Aggregations complexas
├── Transações ACID
├── Índices otimizados
└── Sistema de auditoria
```

---

## 🛠️ Operações Disponíveis

### CREATE (Criar)
```javascript
db.clientes.insertOne({...})
db.pedidos.insertMany([...])
```

### READ (Consultar)
```javascript
db.pedidos.find({ "cliente.rm": "558935" })
db.produtos.find({ val_unit: { $gt: 500 } })
```

### UPDATE (Atualizar)
```javascript
db.vendedores.updateOne({ cod_ven: 1 }, { $set: { salario_fixo: 4000 } })
db.produtos.updateMany({}, { $mul: { val_unit: 1.1 } })
```

### DELETE (Excluir)
```javascript
db.produtos.deleteOne({ cod_prod: 99 })
db.pedidos.deleteMany({ status_pedido: "CANCELADO" })
```

### AGGREGATE (Análises)
```javascript
// Total de vendas por vendedor
db.pedidos.aggregate([
    { $group: { _id: "$vendedor.cod_ven", total: { $sum: "$total_pedido" } } }
])

// Produtos mais vendidos
db.pedidos.aggregate([
    { $unwind: "$itens" },
    { $group: { _id: "$itens.cod_prod", qtd: { $sum: "$itens.quant" } } },
    { $sort: { qtd: -1 } }
])
```

---

## 🔍 Consultas Prontas

### Pedidos de Lu Vieira Santos
```javascript
db.pedidos.find({ "cliente.rm": "558935" })
```

### Dashboard de Vendas
```javascript
db.pedidos.aggregate([
    {
        $facet: {
            total_vendas: [{ $group: { _id: null, total: { $sum: "$total_pedido" } } }],
            por_status: [{ $group: { _id: "$status_pedido", qtd: { $count: {} } } }],
            top_vendedores: [
                { $group: { _id: "$vendedor.nome_ven", vendas: { $sum: "$total_pedido" } } },
                { $sort: { vendas: -1 } },
                { $limit: 3 }
            ]
        }
    }
])
```

### Produtos com Estoque Baixo
```javascript
db.produtos.find({ $expr: { $lt: ["$qtd_estoque", "$qtd_minima"] } })
```

---

## 🎯 Casos de Uso

### 1. Sistema de Vendas
- Gerenciamento de pedidos
- Controle de estoque
- Comissões de vendedores

### 2. Análise de Dados
- Relatórios de vendas
- Performance de vendedores
- Produtos mais vendidos

### 3. Auditoria
- Rastreamento de mudanças
- Histórico de operações
- Compliance

---

## 🔐 Segurança

### Implementado:
- ✅ Índices únicos
- ✅ Validação de tipos
- ✅ Sistema de auditoria

### Recomendado:
- 🔒 Autenticação de usuários
- 🔒 Criptografia de dados sensíveis
- 🔒 Backup automático
- 🔒 Replicação

---

## 📈 Roadmap Futuro

### Fase 1 - Atual ✅
- [x] Conversão básica SQL → MongoDB
- [x] Criação de collections
- [x] Inserção de dados de teste
- [x] Documentação completa

### Fase 2 - Próximos Passos
- [ ] Interface web (Node.js + Express)
- [ ] API REST
- [ ] Dashboard visual
- [ ] Relatórios em PDF

### Fase 3 - Expansão
- [ ] Autenticação JWT
- [ ] Integração com sistemas externos
- [ ] Machine Learning para previsões
- [ ] App mobile

---

## 🛠️ Tecnologias Utilizadas

- **MongoDB 7.0+** - Database NoSQL
- **JavaScript** - Linguagem de scripting
- **MongoDB Shell (mongosh)** - Interface CLI
- **MongoDB Compass** - Interface GUI (opcional)

---

## 📞 Suporte e Contato

**Desenvolvedor:** Lu Vieira Santos  
**RM:** 558935  
**Instituição:** FIAP  
**Curso:** Análise e Desenvolvimento de Sistemas

---

## 📖 Referências

- [MongoDB Documentation](https://docs.mongodb.com/)
- [MongoDB University](https://university.mongodb.com/)
- [MongoDB Best Practices](https://www.mongodb.com/developer/products/mongodb/schema-design-best-practices/)

---

## ⚖️ Licença

Este projeto foi desenvolvido para fins educacionais como parte do curso de Banco de Dados NoSQL da FIAP.

---

## 🙏 Agradecimentos

- FIAP - Pela formação em tecnologia
- MongoDB - Pela excelente documentação
- Comunidade - Pelo suporte e conhecimento compartilhado

---

## 📝 Changelog

### Versão 1.0 (Outubro 2024)
- ✨ Conversão inicial completa
- 📚 Documentação abrangente
- 💻 Exemplos práticos de CRUD
- 🎨 Diagramas e estruturas visuais
- 🚀 Guia rápido de início

---

```
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║            BD2TDSPY - Sistema de Gestão de Pedidos            ║
║               Conversão SQL para MongoDB NoSQL                ║
║                                                                ║
║                  © 2024 - Lu Vieira Santos                    ║
║                       RM: 558935                              ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
```

---

**🎉 Parabéns! Você tem agora um sistema completo de gestão de pedidos em MongoDB!**

Para começar, leia o **QUICK_START.md** e execute o **BD2TDSPY_MongoDB.js**

**Bons estudos e sucesso no seu projeto! 🚀**
