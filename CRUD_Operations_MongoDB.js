// ============================================
// OPERAÇÕES CRUD - BD2TDSPY
// Exemplos práticos de operações no MongoDB
// RM: 558935 - Lu Vieira Santos
// ============================================

use BD2TDSPY

print("======================================")
print("EXEMPLOS DE OPERAÇÕES CRUD NO MONGODB")
print("======================================\n")

// ============================================
// CREATE - INSERIR DADOS
// ============================================

print("1. OPERAÇÕES DE INSERÇÃO (CREATE)\n")

// Inserir um novo cliente
print("1.1. Inserir novo cliente:")
db.clientes.insertOne({
    cod_clie: 11,
    nome_clie: "Maria Fernanda Oliveira",
    endereco: "Av. Brasil, 1000",
    cidade: "Rio de Janeiro",
    cep: "20000000",
    uf: "RJ",
    cnpj: "11223344000155",
    ie: "111222333444"
})
print("Cliente inserido com sucesso!\n")

// Inserir múltiplos produtos
print("1.2. Inserir múltiplos produtos:")
db.produtos.insertMany([
    {
        cod_prod: 16,
        unidade: "UN",
        descricao: "Microfone Blue Yeti",
        val_unit: 850.00,
        qtd_estoque: 20,
        qtd_minima: 5
    },
    {
        cod_prod: 17,
        unidade: "UN",
        descricao: "Webcam Razer Kiyo",
        val_unit: 680.00,
        qtd_estoque: 15,
        qtd_minima: 3
    }
])
print("Produtos inseridos com sucesso!\n")

// Inserir um novo pedido completo
print("1.3. Inserir novo pedido completo:")
db.pedidos.insertOne({
    num_pedido: 111,
    data_pedido: new Date(),
    pr_entrega: 5,
    total_pedido: 1700.00,
    status_pedido: "ABERTO",
    cliente: {
        cod_clie: 11,
        nome_clie: "Maria Fernanda Oliveira"
    },
    vendedor: {
        cod_ven: 1,
        nome_ven: "Ana Paula Rodrigues"
    },
    itens: [
        {
            cod_prod: 16,
            descricao: "Microfone Blue Yeti",
            unidade: "UN",
            val_unit: 850.00,
            quant: 2,
            total_item: 1700.00
        }
    ],
    pagamentos: []
})
print("Pedido inserido com sucesso!\n")

// ============================================
// READ - CONSULTAR DADOS
// ============================================

print("\n2. OPERAÇÕES DE CONSULTA (READ)\n")

// Buscar um cliente específico
print("2.1. Buscar cliente por código:")
db.clientes.findOne({ cod_clie: 1 })

// Buscar clientes por cidade
print("\n2.2. Buscar clientes de São Paulo:")
db.clientes.find({ cidade: "São Paulo" }).limit(3)

// Buscar produtos com preço maior que 500
print("\n2.3. Buscar produtos com valor acima de R$ 500:")
db.produtos.find({ val_unit: { $gt: 500 } })

// Buscar pedidos com status específico
print("\n2.4. Buscar pedidos ENTREGUE:")
db.pedidos.find({ 
    status_pedido: "ENTREGUE" 
}).limit(2)

// Buscar pedidos de um cliente específico
print("\n2.5. Buscar pedidos de Lu Vieira Santos (RM558935):")
db.pedidos.find({ 
    "cliente.rm": "558935" 
})

// Buscar com projeção (selecionar apenas campos específicos)
print("\n2.6. Buscar apenas nome e cidade dos clientes:")
db.clientes.find(
    {},
    { nome_clie: 1, cidade: 1, _id: 0 }
).limit(3)

// Buscar com ordenação
print("\n2.7. Buscar produtos ordenados por preço (decrescente):")
db.produtos.find().sort({ val_unit: -1 }).limit(5)

// Buscar com múltiplos critérios
print("\n2.8. Buscar pedidos entregues em outubro 2024:")
db.pedidos.find({
    status_pedido: "ENTREGUE",
    data_pedido: {
        $gte: new Date("2024-10-01"),
        $lt: new Date("2024-11-01")
    }
})

// Buscar usando regex (busca parcial)
print("\n2.9. Buscar produtos que contenham 'Mouse':")
db.produtos.find({ 
    descricao: /Mouse/i 
})

// ============================================
// UPDATE - ATUALIZAR DADOS
// ============================================

print("\n3. OPERAÇÕES DE ATUALIZAÇÃO (UPDATE)\n")

// Atualizar um único documento
print("3.1. Atualizar salário de um vendedor:")
db.vendedores.updateOne(
    { cod_ven: 1 },
    { $set: { salario_fixo: 4000.00 } }
)
print("Salário atualizado!\n")

// Atualizar múltiplos documentos
print("3.2. Aumentar 10% no preço de todos os produtos:")
db.produtos.updateMany(
    {},
    { $mul: { val_unit: 1.1 } }
)
print("Preços atualizados!\n")

// Atualizar e adicionar item a array
print("3.3. Adicionar pagamento a um pedido:")
db.pedidos.updateOne(
    { num_pedido: 111 },
    {
        $push: {
            pagamentos: {
                id_forma: 4,
                forma_descricao: "PIX",
                valor_pago: 1700.00,
                data_pagamento: new Date()
            }
        },
        $set: { status_pedido: "PROCESSANDO" }
    }
)
print("Pagamento adicionado ao pedido!\n")

// Incrementar valor
print("3.4. Atualizar estoque de produto (adicionar 10 unidades):")
db.produtos.updateOne(
    { cod_prod: 1 },
    { $inc: { qtd_estoque: 10 } }
)
print("Estoque atualizado!\n")

// Atualizar subdocumento
print("3.5. Atualizar endereço de cliente:")
db.clientes.updateOne(
    { cod_clie: 1 },
    { 
        $set: { 
            endereco: "Rua das Flores, 456",
            cep: "01310150"
        } 
    }
)
print("Endereço atualizado!\n")

// Remover campo de documento
print("3.6. Remover campo 'rm' de um cliente:")
db.clientes.updateOne(
    { cod_clie: 11 },
    { $unset: { rm: "" } }
)
print("Campo removido!\n")

// Renomear campo
print("3.7. Renomear campo em um vendedor:")
db.vendedores.updateOne(
    { cod_ven: 1 },
    { $rename: { "comissao": "percentual_comissao" } }
)
print("Campo renomeado! (Revertendo...)")
db.vendedores.updateOne(
    { cod_ven: 1 },
    { $rename: { "percentual_comissao": "comissao" } }
)

// ============================================
// DELETE - EXCLUIR DADOS
// ============================================

print("\n4. OPERAÇÕES DE EXCLUSÃO (DELETE)\n")

// Excluir um documento
print("4.1. Excluir um produto específico:")
db.produtos.deleteOne({ cod_prod: 17 })
print("Produto excluído!\n")

// Excluir múltiplos documentos
print("4.2. Excluir pedidos com status CANCELADO:")
db.pedidos.deleteMany({ status_pedido: "CANCELADO" })
print("Pedidos cancelados excluídos!\n")

// ============================================
// OPERAÇÕES AVANÇADAS
// ============================================

print("\n5. OPERAÇÕES AVANÇADAS\n")

// Contar documentos
print("5.1. Contar total de clientes:")
print("Total: " + db.clientes.countDocuments())

// Contar com filtro
print("\n5.2. Contar pedidos entregues:")
print("Total: " + db.pedidos.countDocuments({ status_pedido: "ENTREGUE" }))

// Distinct - valores únicos
print("\n5.3. Listar todas as cidades (únicas) dos clientes:")
db.clientes.distinct("cidade")

// Aggregation - Calcular total de vendas
print("\n5.4. Total de vendas realizadas:")
db.pedidos.aggregate([
    {
        $group: {
            _id: null,
            total_geral: { $sum: "$total_pedido" },
            quantidade_pedidos: { $count: {} }
        }
    }
])

// Aggregation - Média de preços dos produtos
print("\n5.5. Preço médio dos produtos:")
db.produtos.aggregate([
    {
        $group: {
            _id: null,
            preco_medio: { $avg: "$val_unit" },
            preco_minimo: { $min: "$val_unit" },
            preco_maximo: { $max: "$val_unit" }
        }
    }
])

// Aggregation - Vendas por vendedor
print("\n5.6. Ranking de vendedores:")
db.pedidos.aggregate([
    {
        $group: {
            _id: "$vendedor.cod_ven",
            nome: { $first: "$vendedor.nome_ven" },
            total_vendas: { $sum: "$total_pedido" },
            qtd_pedidos: { $count: {} }
        }
    },
    { $sort: { total_vendas: -1 } }
])

// Aggregation - Produtos mais vendidos
print("\n5.7. Top 5 produtos mais vendidos:")
db.pedidos.aggregate([
    { $unwind: "$itens" },
    {
        $group: {
            _id: "$itens.cod_prod",
            produto: { $first: "$itens.descricao" },
            quantidade_vendida: { $sum: "$itens.quant" },
            receita_total: { $sum: "$itens.total_item" }
        }
    },
    { $sort: { quantidade_vendida: -1 } },
    { $limit: 5 }
])

// Aggregation - Análise de formas de pagamento
print("\n5.8. Análise de formas de pagamento:")
db.pedidos.aggregate([
    { $unwind: "$pagamentos" },
    {
        $group: {
            _id: "$pagamentos.forma_descricao",
            quantidade: { $count: {} },
            valor_total: { $sum: "$pagamentos.valor_pago" },
            valor_medio: { $avg: "$pagamentos.valor_pago" }
        }
    },
    { $sort: { valor_total: -1 } }
])

// Lookup - Simular JOIN (embora não seja necessário com nosso modelo)
print("\n5.9. Exemplo de lookup (JOIN):")
db.pedidos.aggregate([
    {
        $lookup: {
            from: "clientes",
            localField: "cliente.cod_clie",
            foreignField: "cod_clie",
            as: "detalhes_cliente"
        }
    },
    { $limit: 1 }
])

// ============================================
// TRANSAÇÕES (MongoDB 4.0+)
// ============================================

print("\n6. EXEMPLO DE TRANSAÇÃO\n")

print("6.1. Criar pedido com transação (garantindo consistência):")
const session = db.getMongo().startSession()
session.startTransaction()

try {
    // Criar pedido
    db.pedidos.insertOne({
        num_pedido: 112,
        data_pedido: new Date(),
        pr_entrega: 3,
        total_pedido: 2100.00,
        status_pedido: "PROCESSANDO",
        cliente: {
            cod_clie: 1,
            nome_clie: "Lu Vieira Santos",
            rm: "558935"
        },
        vendedor: {
            cod_ven: 2,
            nome_ven: "Bruno Henrique Costa"
        },
        itens: [
            {
                cod_prod: 3,
                descricao: "Teclado Mecânico Corsair K70",
                val_unit: 650.00,
                quant: 3,
                total_item: 1950.00
            }
        ],
        pagamentos: []
    }, { session })
    
    // Atualizar estoque
    db.produtos.updateOne(
        { cod_prod: 3 },
        { $inc: { qtd_estoque: -3 } },
        { session }
    )
    
    // Registrar auditoria
    db.audit_mov.insertOne({
        dt_evento: new Date(),
        tp_evento: "INSERT",
        tb_origem: "PEDIDO",
        id_registro: 112,
        vlr_novo: 2100.00,
        observacao: "Pedido 112 criado via transação"
    }, { session })
    
    session.commitTransaction()
    print("Transação concluída com sucesso!\n")
} catch (error) {
    session.abortTransaction()
    print("Erro na transação: " + error + "\n")
} finally {
    session.endSession()
}

// ============================================
// ÍNDICES E PERFORMANCE
// ============================================

print("\n7. GERENCIAMENTO DE ÍNDICES\n")

print("7.1. Listar índices da collection pedidos:")
db.pedidos.getIndexes()

print("\n7.2. Criar novo índice:")
db.pedidos.createIndex({ "cliente.nome_clie": 1 })

print("\n7.3. Verificar plano de execução de uma query:")
db.pedidos.find({ 
    status_pedido: "ENTREGUE" 
}).explain("executionStats")

print("\n7.4. Remover índice:")
db.pedidos.dropIndex({ "cliente.nome_clie": 1 })

// ============================================
// VALIDAÇÃO DE SCHEMA
// ============================================

print("\n8. ADICIONAR VALIDAÇÃO DE SCHEMA\n")

print("8.1. Adicionar regras de validação para clientes:")
db.runCommand({
    collMod: "clientes",
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["cod_clie", "nome_clie"],
            properties: {
                cod_clie: {
                    bsonType: "int",
                    description: "Código do cliente é obrigatório"
                },
                nome_clie: {
                    bsonType: "string",
                    minLength: 3,
                    description: "Nome deve ter pelo menos 3 caracteres"
                },
                cnpj: {
                    bsonType: "string",
                    pattern: "^[0-9]{14}$",
                    description: "CNPJ deve ter 14 dígitos"
                }
            }
        }
    },
    validationLevel: "moderate",
    validationAction: "warn"
})
print("Validação adicionada!\n")

// ============================================
// BACKUP E EXPORT
// ============================================

print("\n9. COMANDOS DE BACKUP (executar no terminal)\n")

print("9.1. Backup completo do database:")
print("mongodump --db BD2TDSPY --out /backup/path/\n")

print("9.2. Restore do database:")
print("mongorestore --db BD2TDSPY /backup/path/BD2TDSPY/\n")

print("9.3. Export de collection para JSON:")
print("mongoexport --db BD2TDSPY --collection pedidos --out pedidos.json\n")

print("9.4. Import de JSON para collection:")
print("mongoimport --db BD2TDSPY --collection pedidos --file pedidos.json\n")

// ============================================
// MONITORAMENTO
// ============================================

print("\n10. COMANDOS DE MONITORAMENTO\n")

print("10.1. Estatísticas do database:")
db.stats()

print("\n10.2. Estatísticas de uma collection:")
db.pedidos.stats()

print("\n10.3. Verificar operações em andamento:")
db.currentOp()

print("\n10.4. Listar todas as collections:")
db.getCollectionNames()

print("\n========================================")
print("OPERAÇÕES CRUD CONCLUÍDAS!")
print("========================================\n")
print("Você agora tem exemplos de:")
print("- CREATE (Inserção)")
print("- READ (Consulta)")
print("- UPDATE (Atualização)")
print("- DELETE (Exclusão)")
print("- Aggregations (Consultas complexas)")
print("- Transações")
print("- Índices")
print("- Validação")
print("- Backup")
print("- Monitoramento")
print("\n========================================")
