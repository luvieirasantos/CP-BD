# 🚀 Guia Rápido de Início - BD2TDSPY MongoDB

**Desenvolvido por:** RM558935 - Lu Vieira Santos

---

## ⚡ Início Rápido em 3 Passos

### 1️⃣ Instalar MongoDB (se ainda não tiver)

**Windows:**
```bash
# Baixar de: https://www.mongodb.com/try/download/community
# Ou via Chocolatey:
choco install mongodb
```

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
```

**Linux (Ubuntu/Debian):**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

---

### 2️⃣ Executar o Script de Criação

**Opção A - Via MongoDB Shell:**
```bash
# Iniciar MongoDB Shell
mongosh

# Executar o script
load("BD2TDSPY_MongoDB.js")
```

**Opção B - Via linha de comando:**
```bash
mongosh < BD2TDSPY_MongoDB.js
```

**Opção C - Via MongoDB Compass:**
1. Abra o MongoDB Compass
2. Conecte em `mongodb://localhost:27017`
3. Abra o MongoSH (ícone >_ na parte inferior)
4. Copie e cole o conteúdo de `BD2TDSPY_MongoDB.js`
5. Pressione Enter

---

### 3️⃣ Verificar a Instalação

```javascript
// No MongoDB Shell
use BD2TDSPY

// Listar collections
show collections

// Contar documentos
db.clientes.countDocuments()
db.pedidos.countDocuments()

// Ver o cliente Lu Vieira Santos
db.clientes.findOne({ rm: "558935" })
```

---

## 📋 Estrutura dos Arquivos

```
📦 Projeto BD2TDSPY
├── 📄 BD2TDSPY_MongoDB.js         # Script principal de criação
├── 📄 README_BD2TDSPY.md          # Documentação completa
├── 📄 CRUD_Operations_MongoDB.js  # Exemplos de operações
└── 📄 QUICK_START.md              # Este guia rápido
```

---

## 🎯 Primeiras Consultas

### Consultar pedidos de Lu Vieira Santos (RM558935)
```javascript
use BD2TDSPY
db.pedidos.find({ "cliente.rm": "558935" }).pretty()
```

### Ver todos os clientes
```javascript
db.clientes.find().pretty()
```

### Ver produtos disponíveis
```javascript
db.produtos.find().pretty()
```

### Ver estatísticas de vendas
```javascript
db.pedidos.aggregate([
    {
        $group: {
            _id: null,
            total_pedidos: { $count: {} },
            valor_total: { $sum: "$total_pedido" }
        }
    }
])
```

---

## 🔧 Comandos Úteis

### Navegação Básica
```javascript
// Mostrar databases
show dbs

// Usar o database
use BD2TDSPY

// Mostrar collections
show collections

// Ver estatísticas
db.stats()
```

### Criar um Novo Pedido
```javascript
db.pedidos.insertOne({
    num_pedido: 120,
    data_pedido: new Date(),
    pr_entrega: 5,
    total_pedido: 3500.00,
    status_pedido: "ABERTO",
    cliente: {
        cod_clie: 1,
        nome_clie: "Lu Vieira Santos",
        rm: "558935"
    },
    vendedor: {
        cod_ven: 1,
        nome_ven: "Ana Paula Rodrigues"
    },
    itens: [
        {
            cod_prod: 1,
            descricao: "Notebook Dell Inspiron 15",
            val_unit: 3500.00,
            quant: 1,
            total_item: 3500.00
        }
    ],
    pagamentos: []
})
```

### Buscar e Atualizar
```javascript
// Buscar pedido
db.pedidos.findOne({ num_pedido: 120 })

// Adicionar pagamento ao pedido
db.pedidos.updateOne(
    { num_pedido: 120 },
    {
        $push: {
            pagamentos: {
                id_forma: 4,
                forma_descricao: "PIX",
                valor_pago: 3500.00,
                data_pagamento: new Date()
            }
        },
        $set: { status_pedido: "PAGO" }
    }
)
```

---

## 📊 Consultas Essenciais

### 1. Dashboard de Vendas
```javascript
db.pedidos.aggregate([
    {
        $facet: {
            total_vendas: [
                { $group: { _id: null, total: { $sum: "$total_pedido" } } }
            ],
            por_status: [
                { $group: { _id: "$status_pedido", qtd: { $count: {} } } }
            ],
            top_vendedores: [
                {
                    $group: {
                        _id: "$vendedor.nome_ven",
                        vendas: { $sum: "$total_pedido" }
                    }
                },
                { $sort: { vendas: -1 } },
                { $limit: 3 }
            ]
        }
    }
])
```

### 2. Relatório de Estoque
```javascript
db.produtos.aggregate([
    {
        $project: {
            descricao: 1,
            qtd_estoque: 1,
            qtd_minima: 1,
            status: {
                $cond: {
                    if: { $lt: ["$qtd_estoque", "$qtd_minima"] },
                    then: "CRÍTICO",
                    else: "OK"
                }
            }
        }
    },
    { $match: { status: "CRÍTICO" } }
])
```

### 3. Análise de Clientes
```javascript
db.pedidos.aggregate([
    {
        $group: {
            _id: "$cliente.cod_clie",
            nome: { $first: "$cliente.nome_clie" },
            total_pedidos: { $count: {} },
            total_gasto: { $sum: "$total_pedido" },
            ticket_medio: { $avg: "$total_pedido" }
        }
    },
    { $sort: { total_gasto: -1 } }
])
```

---

## 🛠️ Ferramentas Recomendadas

### MongoDB Compass (GUI)
- Download: https://www.mongodb.com/try/download/compass
- Interface visual para gerenciar dados
- Útil para iniciantes

### MongoDB Shell (mongosh)
- Incluído com MongoDB
- Interface de linha de comando
- Ideal para scripts e automação

### Studio 3T (IDE Completo)
- Download: https://studio3t.com/download/
- IDE profissional para MongoDB
- Versão gratuita disponível

---

## 🔍 Verificar se Está Funcionando

Execute este comando para verificar tudo:

```javascript
use BD2TDSPY

// Verificação completa
const verificacao = {
    database: db.getName(),
    collections: db.getCollectionNames(),
    contagens: {
        clientes: db.clientes.countDocuments(),
        vendedores: db.vendedores.countDocuments(),
        produtos: db.produtos.countDocuments(),
        pedidos: db.pedidos.countDocuments(),
        formas_pagamento: db.formas_pagamento.countDocuments()
    },
    cliente_principal: db.clientes.findOne({ rm: "558935" })
}

printjson(verificacao)
```

**Resultado Esperado:**
```json
{
    "database": "BD2TDSPY",
    "collections": [
        "clientes",
        "vendedores", 
        "produtos",
        "pedidos",
        "formas_pagamento",
        "audit_mov"
    ],
    "contagens": {
        "clientes": 10,
        "vendedores": 8,
        "produtos": 15,
        "pedidos": 10,
        "formas_pagamento": 6
    },
    "cliente_principal": {
        "_id": 1,
        "cod_clie": 1,
        "nome_clie": "Lu Vieira Santos",
        "rm": "558935",
        ...
    }
}
```

---

## ❓ Solução de Problemas

### Problema: MongoDB não inicia
```bash
# Linux/macOS
sudo systemctl start mongod
sudo systemctl status mongod

# Windows
net start MongoDB
```

### Problema: Conexão recusada
```bash
# Verificar se está rodando
mongosh --eval "db.version()"

# Verificar porta
netstat -an | grep 27017
```

### Problema: Database não foi criado
```bash
# Verificar databases
mongosh --eval "show dbs"

# Se não aparecer, executar novamente
mongosh < BD2TDSPY_MongoDB.js
```

---

## 📚 Próximos Passos

1. ✅ **Explorar os dados** - Use MongoDB Compass
2. ✅ **Testar operações CRUD** - Veja `CRUD_Operations_MongoDB.js`
3. ✅ **Ler a documentação completa** - Veja `README_BD2TDSPY.md`
4. ✅ **Criar suas próprias consultas** - Pratique com aggregations
5. ✅ **Integrar com uma aplicação** - Node.js, Python, Java, etc.

---

## 🔗 Links Úteis

- 📖 [MongoDB Manual](https://docs.mongodb.com/manual/)
- 🎓 [MongoDB University](https://university.mongodb.com/) - Cursos gratuitos
- 💬 [MongoDB Community Forums](https://www.mongodb.com/community/forums/)
- 📺 [MongoDB YouTube Channel](https://www.youtube.com/c/MongoDBofficial)

---

## 📞 Suporte

**Desenvolvedor:** Lu Vieira Santos  
**RM:** 558935  
**Database:** BD2TDSPY  
**Versão:** 1.0

---

## ✨ Dica Final

Para uma experiência completa:

1. Execute `BD2TDSPY_MongoDB.js` para criar o database
2. Abra MongoDB Compass para visualizar os dados
3. Execute `CRUD_Operations_MongoDB.js` para aprender operações
4. Leia `README_BD2TDSPY.md` para documentação completa

**Boa sorte com seu projeto MongoDB! 🚀**

---

*Última atualização: Outubro 2024*
