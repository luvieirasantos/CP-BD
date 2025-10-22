# Conversão de Banco de Dados Relacional para MongoDB
## Database: BD2TDSPY

**Desenvolvido por:** RM558935 - Lu Vieira Santos

---

## 📋 Visão Geral

Este projeto converte um sistema de banco de dados relacional (Oracle SQL) para NoSQL (MongoDB), mantendo a integridade dos dados e aplicando as melhores práticas de modelagem NoSQL.

---

## 🗂️ Estrutura das Collections

### 1. **clientes**
Equivalente à tabela `CLIENTE` do banco relacional.

**Campos:**
- `_id`: Identificador único no MongoDB
- `cod_clie`: Código do cliente
- `nome_clie`: Nome completo do cliente
- `rm`: Registro de matrícula (quando aplicável)
- `endereco`: Endereço completo
- `cidade`: Cidade
- `cep`: Código postal
- `uf`: Unidade federativa
- `cnpj`: CNPJ da empresa
- `ie`: Inscrição estadual

**Total de registros:** 10 clientes

---

### 2. **vendedores**
Equivalente à tabela `VENDEDOR` do banco relacional.

**Campos:**
- `_id`: Identificador único no MongoDB
- `cod_ven`: Código do vendedor
- `nome_ven`: Nome completo do vendedor
- `salario_fixo`: Salário fixo mensal
- `comissao`: Percentual de comissão

**Total de registros:** 8 vendedores

---

### 3. **produtos**
Equivalente à tabela `PRODUTO` do banco relacional.

**Campos:**
- `_id`: Identificador único no MongoDB
- `cod_prod`: Código do produto
- `unidade`: Unidade de medida (UN, CX, etc)
- `descricao`: Descrição completa do produto
- `val_unit`: Valor unitário
- `qtd_estoque`: Quantidade em estoque
- `qtd_minima`: Quantidade mínima para reposição

**Total de registros:** 15 produtos

---

### 4. **pedidos**
Equivalente às tabelas `PEDIDO` + `ITEM_PEDIDO` + `PEDIDO_PAGAMENTO` do banco relacional.

**Importante:** No MongoDB, aplicamos o conceito de **desnormalização**. Os itens do pedido e os pagamentos são armazenados como documentos embarcados dentro do pedido principal.

**Estrutura:**
```json
{
  "_id": 1,
  "num_pedido": 101,
  "data_pedido": ISODate,
  "pr_entrega": 5,
  "total_pedido": 7700.00,
  "status_pedido": "ENTREGUE",
  "cliente": {
    "cod_clie": 1,
    "nome_clie": "Lu Vieira Santos",
    "rm": "558935"
  },
  "vendedor": {
    "cod_ven": 1,
    "nome_ven": "Ana Paula Rodrigues"
  },
  "itens": [
    {
      "cod_prod": 1,
      "descricao": "Notebook Dell Inspiron 15",
      "val_unit": 3500.00,
      "quant": 2,
      "total_item": 7000.00
    }
  ],
  "pagamentos": [
    {
      "id_forma": 4,
      "forma_descricao": "PIX",
      "valor_pago": 7700.00,
      "data_pagamento": ISODate
    }
  ]
}
```

**Total de registros:** 10 pedidos completos

---

### 5. **formas_pagamento**
Equivalente à tabela `FORMA_PAGAMENTO` do banco relacional.

**Formas disponíveis:**
1. Dinheiro
2. Cartão de Crédito
3. Cartão de Débito
4. PIX
5. Boleto Bancário
6. Transferência Bancária

**Total de registros:** 6 formas de pagamento

---

### 6. **audit_mov**
Equivalente à tabela `AUDIT_MOV` do banco relacional.

Registra todos os eventos de auditoria (INSERT, UPDATE, DELETE) das outras collections.

**Total de registros:** 8 eventos de auditoria

---

## 🔑 Índices Criados

### clientes
- `cod_clie` (único)
- `nome_clie`
- `cnpj`
- `cidade`

### vendedores
- `cod_ven` (único)
- `nome_ven`

### produtos
- `cod_prod` (único)
- `descricao`
- `qtd_estoque`

### pedidos
- `num_pedido` (único)
- `cliente.cod_clie`
- `vendedor.cod_ven`
- `data_pedido` (descendente)
- `status_pedido`

### formas_pagamento
- `id_forma` (único)

### audit_mov
- `dt_evento` (descendente)
- `tp_evento`
- `tb_origem`

---

## 🚀 Como Executar

### Pré-requisitos
- MongoDB instalado (versão 4.4 ou superior)
- MongoDB Shell (mongosh) ou MongoDB Compass

### Opção 1: Via MongoDB Shell
```bash
# Conectar ao MongoDB
mongosh

# Executar o script
load("BD2TDSPY_MongoDB.js")
```

### Opção 2: Via linha de comando
```bash
mongosh < BD2TDSPY_MongoDB.js
```

### Opção 3: Via MongoDB Compass
1. Abra o MongoDB Compass
2. Conecte-se ao seu servidor MongoDB
3. Abra o MongoSH no Compass
4. Copie e cole o conteúdo do arquivo `BD2TDSPY_MongoDB.js`
5. Execute o script

---

## 📊 Consultas de Exemplo

### 1. Buscar pedidos de Lu Vieira Santos (RM558935)
```javascript
db.pedidos.find({ "cliente.rm": "558935" })
```

### 2. Listar produtos com estoque abaixo do mínimo
```javascript
db.produtos.find({ 
    $expr: { $lt: ["$qtd_estoque", "$qtd_minima"] } 
})
```

### 3. Total de vendas por vendedor
```javascript
db.pedidos.aggregate([
    {
        $group: {
            _id: "$vendedor.cod_ven",
            nome_vendedor: { $first: "$vendedor.nome_ven" },
            total_vendas: { $sum: "$total_pedido" },
            quantidade_pedidos: { $count: {} }
        }
    },
    { $sort: { total_vendas: -1 } }
])
```

### 4. Produtos mais vendidos
```javascript
db.pedidos.aggregate([
    { $unwind: "$itens" },
    {
        $group: {
            _id: "$itens.cod_prod",
            descricao: { $first: "$itens.descricao" },
            quantidade_total: { $sum: "$itens.quant" },
            valor_total: { $sum: "$itens.total_item" }
        }
    },
    { $sort: { quantidade_total: -1 } },
    { $limit: 5 }
])
```

### 5. Formas de pagamento mais utilizadas
```javascript
db.pedidos.aggregate([
    { $unwind: "$pagamentos" },
    {
        $group: {
            _id: "$pagamentos.id_forma",
            forma_pagamento: { $first: "$pagamentos.forma_descricao" },
            quantidade_uso: { $count: {} },
            valor_total: { $sum: "$pagamentos.valor_pago" }
        }
    },
    { $sort: { quantidade_uso: -1 } }
])
```

### 6. Buscar pedidos por status
```javascript
db.pedidos.find({ status_pedido: "ENTREGUE" })
```

### 7. Buscar cliente por nome
```javascript
db.clientes.find({ 
    nome_clie: /Lu Vieira/i 
})
```

### 8. Atualizar status de um pedido
```javascript
db.pedidos.updateOne(
    { num_pedido: 105 },
    { 
        $set: { status_pedido: "ENTREGUE" },
        $push: { 
            pagamentos: {
                id_forma: 4,
                forma_descricao: "PIX",
                valor_pago: 4580.00,
                data_pagamento: new Date()
            }
        }
    }
)
```

---

## 🔄 Principais Diferenças: Relacional vs NoSQL

### Normalização vs Desnormalização

**Banco Relacional:**
- Dados distribuídos em múltiplas tabelas
- Relacionamentos via chaves estrangeiras
- Necessita de JOINs para consultas complexas
- Exemplo: 3 tabelas (PEDIDO, ITEM_PEDIDO, PEDIDO_PAGAMENTO)

**MongoDB:**
- Dados relacionados armazenados juntos
- Documentos embarcados (embedded documents)
- Consultas mais rápidas sem JOINs
- Exemplo: 1 collection (pedidos) com itens e pagamentos embarcados

### Triggers vs Application Logic

**Banco Relacional:**
- Triggers para auditoria automática
- Lógica no banco de dados

**MongoDB:**
- Lógica de auditoria na aplicação
- Change Streams para monitoramento em tempo real
- Maior flexibilidade

### Packages vs Application Services

**Banco Relacional:**
- Packages com procedures e functions
- Lógica de negócio no banco

**MongoDB:**
- Lógica de negócio na camada de aplicação
- Aggregation Framework para operações complexas

---

## 🎯 Benefícios da Conversão

1. **Performance:** Menos operações de JOIN
2. **Escalabilidade:** Fácil distribuição horizontal (sharding)
3. **Flexibilidade:** Esquema dinâmico
4. **Desenvolvimento:** Estrutura de dados mais próxima dos objetos da aplicação
5. **Agilidade:** Mudanças de esquema sem downtime

---

## 📝 Observações Importantes

1. **Cliente Principal:** Lu Vieira Santos (RM558935) está cadastrado como o primeiro cliente
2. **Dados de Teste:** Todos os outros nomes são fictícios para fins de demonstração
3. **Integridade:** Os relacionamentos foram preservados através de referências embarcadas
4. **Datas:** Todas as datas foram convertidas para o tipo ISODate do MongoDB
5. **Valores:** Mantidos com precisão decimal para valores monetários

---

## 🛠️ Manutenção e Backup

### Backup do Database
```bash
mongodump --db BD2TDSPY --out /caminho/backup/
```

### Restore do Database
```bash
mongorestore --db BD2TDSPY /caminho/backup/BD2TDSPY/
```

### Export de uma Collection para JSON
```bash
mongoexport --db BD2TDSPY --collection pedidos --out pedidos.json
```

---

## 👥 Contato

**Desenvolvedor:** Lu Vieira Santos  
**RM:** 558935  
**Database:** BD2TDSPY

---

## 📚 Referências

- [MongoDB Documentation](https://docs.mongodb.com/)
- [MongoDB Aggregation Framework](https://docs.mongodb.com/manual/aggregation/)
- [MongoDB Schema Design Best Practices](https://www.mongodb.com/developer/products/mongodb/schema-design-anti-pattern-summary/)

---

**Data de Criação:** Outubro 2024  
**Versão:** 1.0
