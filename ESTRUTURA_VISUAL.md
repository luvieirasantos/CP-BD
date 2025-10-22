# 🗂️ Estrutura Visual do Banco BD2TDSPY

**RM:** 558935 - Lu Vieira Santos

---

## 📊 Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE: BD2TDSPY                        │
└─────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┴─────────────┐
                │                           │
        ┌───────▼────────┐          ┌──────▼────────┐
        │   COLLECTIONS  │          │    ÍNDICES    │
        └───────┬────────┘          └───────────────┘
                │
    ┌───────────┼───────────────────────────┐
    │           │                           │
┌───▼───┐  ┌───▼────┐  ┌───────▼──────┐  ┌▼──────────┐
│clientes│  │pedidos │  │vendedores    │  │produtos   │
└────────┘  └────────┘  └──────────────┘  └───────────┘
    │           │            │                  │
    │           │            │                  │
┌───▼───────────▼────────────▼──────────────────▼────┐
│          formas_pagamento & audit_mov              │
└────────────────────────────────────────────────────┘
```

---

## 🗄️ COLLECTIONS - Estrutura Detalhada

### 1️⃣ Collection: **clientes** (10 documentos)

```javascript
{
    _id: ObjectId,
    cod_clie: Number,        // Código único do cliente
    nome_clie: String,       // Nome completo
    rm: String,              // Registro de matrícula (quando aplicável)
    endereco: String,        // Endereço completo
    cidade: String,          // Cidade
    cep: String(8),          // CEP (8 dígitos)
    uf: String(2),           // Estado (2 letras)
    cnpj: String(14),        // CNPJ (14 dígitos)
    ie: String(12)           // Inscrição estadual
}
```

**Índices:**
- `cod_clie` (único)
- `nome_clie`
- `cnpj`
- `cidade`

**Cliente Principal:**
```javascript
{
    cod_clie: 1,
    nome_clie: "Lu Vieira Santos",
    rm: "558935",  // ⭐ Cliente Principal
    // ...
}
```

---

### 2️⃣ Collection: **vendedores** (8 documentos)

```javascript
{
    _id: ObjectId,
    cod_ven: Number,         // Código único do vendedor
    nome_ven: String,        // Nome completo
    salario_fixo: Decimal,   // Salário mensal fixo
    comissao: Decimal        // Percentual de comissão
}
```

**Índices:**
- `cod_ven` (único)
- `nome_ven`

**Exemplo:**
```javascript
{
    cod_ven: 1,
    nome_ven: "Ana Paula Rodrigues",
    salario_fixo: 3500.00,
    comissao: 5.50
}
```

---

### 3️⃣ Collection: **produtos** (15 documentos)

```javascript
{
    _id: ObjectId,
    cod_prod: Number,        // Código único do produto
    unidade: String,         // Unidade (UN, CX, KG, etc)
    descricao: String,       // Descrição completa
    val_unit: Decimal,       // Valor unitário
    qtd_estoque: Number,     // Quantidade em estoque
    qtd_minima: Number       // Quantidade mínima
}
```

**Índices:**
- `cod_prod` (único)
- `descricao`
- `qtd_estoque`

**Exemplo:**
```javascript
{
    cod_prod: 1,
    unidade: "UN",
    descricao: "Notebook Dell Inspiron 15",
    val_unit: 3500.00,
    qtd_estoque: 25,
    qtd_minima: 5
}
```

---

### 4️⃣ Collection: **formas_pagamento** (6 documentos)

```javascript
{
    _id: ObjectId,
    id_forma: Number,        // Código da forma
    descricao: String        // Nome da forma de pagamento
}
```

**Índices:**
- `id_forma` (único)

**Formas disponíveis:**
1. Dinheiro
2. Cartão de Crédito
3. Cartão de Débito
4. PIX
5. Boleto Bancário
6. Transferência Bancária

---

### 5️⃣ Collection: **pedidos** (10 documentos) ⭐ PRINCIPAL

**Estrutura Desnormalizada (com subdocumentos):**

```javascript
{
    _id: ObjectId,
    num_pedido: Number,           // Número único do pedido
    data_pedido: ISODate,         // Data de criação
    pr_entrega: Number,           // Prazo de entrega (dias)
    total_pedido: Decimal,        // Valor total
    status_pedido: String,        // Status atual
    
    // 📦 SUBDOCUMENTO: Dados do Cliente (referência)
    cliente: {
        cod_clie: Number,
        nome_clie: String,
        rm: String              // Opcional
    },
    
    // 👤 SUBDOCUMENTO: Dados do Vendedor (referência)
    vendedor: {
        cod_ven: Number,
        nome_ven: String
    },
    
    // 📋 ARRAY DE SUBDOCUMENTOS: Itens do Pedido
    itens: [
        {
            cod_prod: Number,
            descricao: String,
            unidade: String,
            val_unit: Decimal,
            quant: Number,
            total_item: Decimal
        }
    ],
    
    // 💳 ARRAY DE SUBDOCUMENTOS: Pagamentos
    pagamentos: [
        {
            id_forma: Number,
            forma_descricao: String,
            valor_pago: Decimal,
            data_pagamento: ISODate
        }
    ]
}
```

**Índices:**
- `num_pedido` (único)
- `cliente.cod_clie`
- `vendedor.cod_ven`
- `data_pedido` (descendente)
- `status_pedido`

**Status possíveis:**
- `ABERTO` - Pedido criado, sem pagamento
- `PROCESSANDO` - Pedido em processamento
- `EM TRANSITO` - Pedido enviado
- `ENTREGUE` - Pedido entregue ao cliente

---

### 6️⃣ Collection: **audit_mov** (8 documentos)

```javascript
{
    _id: ObjectId,
    dt_evento: ISODate,          // Data/hora do evento
    tp_evento: String,           // Tipo: INSERT, UPDATE, DELETE
    tb_origem: String,           // Collection de origem
    id_registro: Number,         // ID do registro afetado
    vlr_anterior: Decimal,       // Valor anterior (opcional)
    vlr_novo: Decimal,           // Valor novo (opcional)
    observacao: String           // Observação adicional
}
```

**Índices:**
- `dt_evento` (descendente)
- `tp_evento`
- `tb_origem`

---

## 🔄 Fluxo de Dados

### Criação de um Pedido Completo:

```
┌──────────────┐
│   CLIENTE    │
│  (Lu Vieira) │
└──────┬───────┘
       │
       │ faz pedido
       ▼
┌──────────────┐      ┌──────────────┐
│   VENDEDOR   │──────│   PRODUTOS   │
│ (Ana Paula)  │ usa  │ (Notebook)   │
└──────┬───────┘      └──────┬───────┘
       │                     │
       │                     │
       └─────┬───────────────┘
             │
             ▼
     ┌───────────────┐
     │    PEDIDO     │
     │  num: 101     │
     │  total: 7700  │
     └───────┬───────┘
             │
     ┌───────┴────────┐
     │                │
┌────▼──────┐  ┌─────▼────────┐
│   ITENS   │  │  PAGAMENTOS  │
│ (embedded)│  │  (embedded)  │
└───────────┘  └──────────────┘
```

---

## 📈 Relacionamentos no MongoDB

### Diferença: SQL vs MongoDB

**SQL (Normalizado):**
```
CLIENTE (1) ──────< (N) PEDIDO
VENDEDOR (1) ─────< (N) PEDIDO
PEDIDO (1) ───────< (N) ITEM_PEDIDO
PRODUTO (1) ──────< (N) ITEM_PEDIDO
PEDIDO (1) ───────< (N) PEDIDO_PAGAMENTO
FORMA_PAGAMENTO (1) <──── (N) PEDIDO_PAGAMENTO
```

**MongoDB (Desnormalizado):**
```
PEDIDOS {
    cliente: { dados_cliente },
    vendedor: { dados_vendedor },
    itens: [
        { produto_1 },
        { produto_2 }
    ],
    pagamentos: [
        { pagamento_1 },
        { pagamento_2 }
    ]
}
```

---

## 🎯 Vantagens da Estrutura MongoDB

### ✅ Performance
- **1 query** em vez de múltiplos JOINs
- Dados relacionados juntos
- Redução de latência

### ✅ Escalabilidade
- Sharding natural por pedido
- Distribuição horizontal simples

### ✅ Flexibilidade
- Esquema dinâmico
- Fácil adicionar novos campos
- Evolução sem downtime

### ✅ Simplicidade
- Estrutura de dados próxima ao domínio
- Código mais limpo na aplicação
- Menos complexidade no ORM

---

## 📊 Estatísticas do Database

```javascript
{
    "database": "BD2TDSPY",
    "collections": 6,
    "total_documentos": 51,
    "tamanho_estimado": "~100KB",
    
    "distribuicao": {
        "clientes": 10,      // 19.6%
        "vendedores": 8,     // 15.7%
        "produtos": 15,      // 29.4%
        "pedidos": 10,       // 19.6%
        "formas_pagamento": 6,  // 11.8%
        "audit_mov": 8       // 15.7%
    }
}
```

---

## 🔐 Segurança e Boas Práticas

### ✅ Implementado:
- Índices únicos em campos-chave
- Validação de tipos via Schema
- Auditoria de operações

### 📝 Recomendado adicionar:
- Autenticação de usuários
- Criptografia de dados sensíveis (CNPJ, IE)
- Backup automático diário
- Replicação para alta disponibilidade

---

## 🚀 Crescimento Futuro

### Escalabilidade Planejada:

```
Atual: 51 documentos
       ↓
Ano 1: ~10,000 documentos
       ↓
Ano 3: ~100,000 documentos
       ↓
Ano 5: ~1,000,000+ documentos

Soluções:
- Sharding por região/cliente
- Índices compostos
- Agregações otimizadas
- Cache com Redis
```

---

## 📚 Recursos Adicionais

### Arquivos do Projeto:
1. **BD2TDSPY_MongoDB.js** - Script de criação
2. **CRUD_Operations_MongoDB.js** - Exemplos de uso
3. **README_BD2TDSPY.md** - Documentação completa
4. **QUICK_START.md** - Guia rápido
5. **ESTRUTURA_VISUAL.md** - Este arquivo

---

**Desenvolvido por:** Lu Vieira Santos (RM558935)  
**Database:** BD2TDSPY  
**Versão:** 1.0  
**Data:** Outubro 2024

---

```
╔════════════════════════════════════════════════╗
║  BD2TDSPY - Sistema de Gestão de Pedidos      ║
║  MongoDB NoSQL Database                       ║
║  © 2024 - Lu Vieira Santos (RM558935)        ║
╚════════════════════════════════════════════════╝
```
