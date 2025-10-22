// ============================================
// CONVERSÃO DE BANCO RELACIONAL PARA MONGODB
// Database: BD2TDSPY
// RM: 558935 - Nome: Lu Vieira Santos
// ============================================

// Conectar ou criar o database
use BD2TDSPY

// Limpar collections existentes (se houver)
db.clientes.drop()
db.vendedores.drop()
db.produtos.drop()
db.pedidos.drop()
db.formas_pagamento.drop()
db.audit_mov.drop()

print("Database BD2TDSPY criado e collections limpas!")

// ============================================
// COLLECTION: clientes
// Equivalente à tabela CLIENTE
// ============================================

db.clientes.insertMany([
    {
        _id: 1,
        cod_clie: 1,
        nome_clie: "Lu Vieira Santos",
        rm: "558935",
        endereco: "Rua das Flores, 123",
        cidade: "São Paulo",
        cep: "01310100",
        uf: "SP",
        cnpj: "12345678000190",
        ie: "123456789012"
    },
    {
        _id: 2,
        cod_clie: 2,
        nome_clie: "Mariana Costa Silva",
        endereco: "Av. Paulista, 1500",
        cidade: "São Paulo",
        cep: "01310200",
        uf: "SP",
        cnpj: "23456789000191",
        ie: "234567890123"
    },
    {
        _id: 3,
        cod_clie: 3,
        nome_clie: "Ricardo Almeida Ferreira",
        endereco: "Rua Augusta, 2500",
        cidade: "São Paulo",
        cep: "01412000",
        uf: "SP",
        cnpj: "34567890000192",
        ie: "345678901234"
    },
    {
        _id: 4,
        cod_clie: 4,
        nome_clie: "Juliana Rocha Martins",
        endereco: "Rua Oscar Freire, 800",
        cidade: "São Paulo",
        cep: "01426000",
        uf: "SP",
        cnpj: "45678901000193",
        ie: "456789012345"
    },
    {
        _id: 5,
        cod_clie: 5,
        nome_clie: "Fernando Souza Lima",
        endereco: "Av. Faria Lima, 3000",
        cidade: "São Paulo",
        cep: "01452000",
        uf: "SP",
        cnpj: "56789012000194",
        ie: "567890123456"
    },
    {
        _id: 6,
        cod_clie: 6,
        nome_clie: "Patricia Santos Oliveira",
        endereco: "Rua Haddock Lobo, 500",
        cidade: "São Paulo",
        cep: "01414000",
        uf: "SP",
        cnpj: "67890123000195",
        ie: "678901234567"
    },
    {
        _id: 7,
        cod_clie: 7,
        nome_clie: "Carlos Eduardo Mendes",
        endereco: "Av. Brigadeiro Faria Lima, 2000",
        cidade: "São Paulo",
        cep: "01451000",
        uf: "SP",
        cnpj: "78901234000196",
        ie: "789012345678"
    },
    {
        _id: 8,
        cod_clie: 8,
        nome_clie: "Amanda Cristina Barbosa",
        endereco: "Rua da Consolação, 1200",
        cidade: "São Paulo",
        cep: "01302000",
        uf: "SP",
        cnpj: "89012345000197",
        ie: "890123456789"
    },
    {
        _id: 9,
        cod_clie: 9,
        nome_clie: "Roberto Silva Junior",
        endereco: "Av. Rebouças, 3500",
        cidade: "São Paulo",
        cep: "05401000",
        uf: "SP",
        cnpj: "90123456000198",
        ie: "901234567890"
    },
    {
        _id: 10,
        cod_clie: 10,
        nome_clie: "Camila Rodrigues Pereira",
        endereco: "Rua Estados Unidos, 1500",
        cidade: "São Paulo",
        cep: "01427000",
        uf: "SP",
        cnpj: "01234567000199",
        ie: "012345678901"
    }
])

print("Collection 'clientes' criada com 10 registros!")

// ============================================
// COLLECTION: vendedores
// Equivalente à tabela VENDEDOR
// ============================================

db.vendedores.insertMany([
    {
        _id: 1,
        cod_ven: 1,
        nome_ven: "Ana Paula Rodrigues",
        salario_fixo: 3500.00,
        comissao: 5.50
    },
    {
        _id: 2,
        cod_ven: 2,
        nome_ven: "Bruno Henrique Costa",
        salario_fixo: 4200.00,
        comissao: 6.00
    },
    {
        _id: 3,
        cod_ven: 3,
        nome_ven: "Carla Fernanda Lima",
        salario_fixo: 3800.00,
        comissao: 5.75
    },
    {
        _id: 4,
        cod_ven: 4,
        nome_ven: "Daniel Augusto Silva",
        salario_fixo: 4500.00,
        comissao: 6.25
    },
    {
        _id: 5,
        cod_ven: 5,
        nome_ven: "Eliana Cristina Santos",
        salario_fixo: 3900.00,
        comissao: 5.80
    },
    {
        _id: 6,
        cod_ven: 6,
        nome_ven: "Fabio Roberto Alves",
        salario_fixo: 4100.00,
        comissao: 6.10
    },
    {
        _id: 7,
        cod_ven: 7,
        nome_ven: "Gabriela Moreira Souza",
        salario_fixo: 3700.00,
        comissao: 5.60
    },
    {
        _id: 8,
        cod_ven: 8,
        nome_ven: "Henrique Martins Oliveira",
        salario_fixo: 4300.00,
        comissao: 6.15
    }
])

print("Collection 'vendedores' criada com 8 registros!")

// ============================================
// COLLECTION: produtos
// Equivalente à tabela PRODUTO
// ============================================

db.produtos.insertMany([
    {
        _id: 1,
        cod_prod: 1,
        unidade: "UN",
        descricao: "Notebook Dell Inspiron 15",
        val_unit: 3500.00,
        qtd_estoque: 25,
        qtd_minima: 5
    },
    {
        _id: 2,
        cod_prod: 2,
        unidade: "UN",
        descricao: "Mouse Logitech MX Master",
        val_unit: 350.00,
        qtd_estoque: 80,
        qtd_minima: 15
    },
    {
        _id: 3,
        cod_prod: 3,
        unidade: "UN",
        descricao: "Teclado Mecânico Corsair K70",
        val_unit: 650.00,
        qtd_estoque: 45,
        qtd_minima: 10
    },
    {
        _id: 4,
        cod_prod: 4,
        unidade: "UN",
        descricao: "Monitor LG UltraWide 29\"",
        val_unit: 1800.00,
        qtd_estoque: 30,
        qtd_minima: 8
    },
    {
        _id: 5,
        cod_prod: 5,
        unidade: "UN",
        descricao: "Webcam Logitech C920",
        val_unit: 450.00,
        qtd_estoque: 60,
        qtd_minima: 12
    },
    {
        _id: 6,
        cod_prod: 6,
        unidade: "UN",
        descricao: "Headset HyperX Cloud II",
        val_unit: 550.00,
        qtd_estoque: 40,
        qtd_minima: 10
    },
    {
        _id: 7,
        cod_prod: 7,
        unidade: "UN",
        descricao: "SSD Samsung 1TB",
        val_unit: 800.00,
        qtd_estoque: 70,
        qtd_minima: 15
    },
    {
        _id: 8,
        cod_prod: 8,
        unidade: "UN",
        descricao: "Memória RAM DDR4 16GB",
        val_unit: 400.00,
        qtd_estoque: 100,
        qtd_minima: 20
    },
    {
        _id: 9,
        cod_prod: 9,
        unidade: "UN",
        descricao: "Hub USB 3.0 7 Portas",
        val_unit: 150.00,
        qtd_estoque: 55,
        qtd_minima: 12
    },
    {
        _id: 10,
        cod_prod: 10,
        unidade: "UN",
        descricao: "Mousepad Gamer RGB",
        val_unit: 120.00,
        qtd_estoque: 90,
        qtd_minima: 18
    },
    {
        _id: 11,
        cod_prod: 11,
        unidade: "UN",
        descricao: "Cadeira Gamer DXRacer",
        val_unit: 1500.00,
        qtd_estoque: 15,
        qtd_minima: 3
    },
    {
        _id: 12,
        cod_prod: 12,
        unidade: "UN",
        descricao: "Impressora HP LaserJet Pro",
        val_unit: 2200.00,
        qtd_estoque: 20,
        qtd_minima: 5
    },
    {
        _id: 13,
        cod_prod: 13,
        unidade: "CX",
        descricao: "Cabo HDMI 2.0 (Caixa com 10)",
        val_unit: 250.00,
        qtd_estoque: 40,
        qtd_minima: 8
    },
    {
        _id: 14,
        cod_prod: 14,
        unidade: "UN",
        descricao: "Roteador TP-Link AC1750",
        val_unit: 380.00,
        qtd_estoque: 35,
        qtd_minima: 7
    },
    {
        _id: 15,
        cod_prod: 15,
        unidade: "UN",
        descricao: "No-break APC 1500VA",
        val_unit: 950.00,
        qtd_estoque: 25,
        qtd_minima: 5
    }
])

print("Collection 'produtos' criada com 15 registros!")

// ============================================
// COLLECTION: formas_pagamento
// Equivalente à tabela FORMA_PAGAMENTO
// ============================================

db.formas_pagamento.insertMany([
    {
        _id: 1,
        id_forma: 1,
        descricao: "Dinheiro"
    },
    {
        _id: 2,
        id_forma: 2,
        descricao: "Cartão de Crédito"
    },
    {
        _id: 3,
        id_forma: 3,
        descricao: "Cartão de Débito"
    },
    {
        _id: 4,
        id_forma: 4,
        descricao: "PIX"
    },
    {
        _id: 5,
        id_forma: 5,
        descricao: "Boleto Bancário"
    },
    {
        _id: 6,
        id_forma: 6,
        descricao: "Transferência Bancária"
    }
])

print("Collection 'formas_pagamento' criada com 6 registros!")

// ============================================
// COLLECTION: pedidos
// Equivalente à tabela PEDIDO + ITEM_PEDIDO + PEDIDO_PAGAMENTO
// No MongoDB, é melhor desnormalizar e incluir os itens e pagamentos dentro do pedido
// ============================================

db.pedidos.insertMany([
    {
        _id: 1,
        num_pedido: 101,
        data_pedido: new Date("2024-10-01"),
        pr_entrega: 5,
        total_pedido: 7700.00,
        status_pedido: "ENTREGUE",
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
                unidade: "UN",
                val_unit: 3500.00,
                quant: 2,
                total_item: 7000.00
            },
            {
                cod_prod: 2,
                descricao: "Mouse Logitech MX Master",
                unidade: "UN",
                val_unit: 350.00,
                quant: 2,
                total_item: 700.00
            }
        ],
        pagamentos: [
            {
                id_forma: 4,
                forma_descricao: "PIX",
                valor_pago: 7700.00,
                data_pagamento: new Date("2024-10-01")
            }
        ]
    },
    {
        _id: 2,
        num_pedido: 102,
        data_pedido: new Date("2024-10-03"),
        pr_entrega: 3,
        total_pedido: 5200.00,
        status_pedido: "ENTREGUE",
        cliente: {
            cod_clie: 2,
            nome_clie: "Mariana Costa Silva"
        },
        vendedor: {
            cod_ven: 2,
            nome_ven: "Bruno Henrique Costa"
        },
        itens: [
            {
                cod_prod: 4,
                descricao: "Monitor LG UltraWide 29\"",
                unidade: "UN",
                val_unit: 1800.00,
                quant: 2,
                total_item: 3600.00
            },
            {
                cod_prod: 7,
                descricao: "SSD Samsung 1TB",
                unidade: "UN",
                val_unit: 800.00,
                quant: 2,
                total_item: 1600.00
            }
        ],
        pagamentos: [
            {
                id_forma: 2,
                forma_descricao: "Cartão de Crédito",
                valor_pago: 5200.00,
                data_pagamento: new Date("2024-10-03")
            }
        ]
    },
    {
        _id: 3,
        num_pedido: 103,
        data_pedido: new Date("2024-10-05"),
        pr_entrega: 7,
        total_pedido: 3500.00,
        status_pedido: "EM TRANSITO",
        cliente: {
            cod_clie: 3,
            nome_clie: "Ricardo Almeida Ferreira"
        },
        vendedor: {
            cod_ven: 3,
            nome_ven: "Carla Fernanda Lima"
        },
        itens: [
            {
                cod_prod: 11,
                descricao: "Cadeira Gamer DXRacer",
                unidade: "UN",
                val_unit: 1500.00,
                quant: 2,
                total_item: 3000.00
            },
            {
                cod_prod: 10,
                descricao: "Mousepad Gamer RGB",
                unidade: "UN",
                val_unit: 120.00,
                quant: 3,
                total_item: 360.00
            },
            {
                cod_prod: 9,
                descricao: "Hub USB 3.0 7 Portas",
                unidade: "UN",
                val_unit: 150.00,
                quant: 1,
                total_item: 150.00
            }
        ],
        pagamentos: [
            {
                id_forma: 5,
                forma_descricao: "Boleto Bancário",
                valor_pago: 3500.00,
                data_pagamento: new Date("2024-10-06")
            }
        ]
    },
    {
        _id: 4,
        num_pedido: 104,
        data_pedido: new Date("2024-10-07"),
        pr_entrega: 4,
        total_pedido: 2850.00,
        status_pedido: "PROCESSANDO",
        cliente: {
            cod_clie: 4,
            nome_clie: "Juliana Rocha Martins"
        },
        vendedor: {
            cod_ven: 4,
            nome_ven: "Daniel Augusto Silva"
        },
        itens: [
            {
                cod_prod: 3,
                descricao: "Teclado Mecânico Corsair K70",
                unidade: "UN",
                val_unit: 650.00,
                quant: 2,
                total_item: 1300.00
            },
            {
                cod_prod: 6,
                descricao: "Headset HyperX Cloud II",
                unidade: "UN",
                val_unit: 550.00,
                quant: 2,
                total_item: 1100.00
            },
            {
                cod_prod: 5,
                descricao: "Webcam Logitech C920",
                unidade: "UN",
                val_unit: 450.00,
                quant: 1,
                total_item: 450.00
            }
        ],
        pagamentos: [
            {
                id_forma: 2,
                forma_descricao: "Cartão de Crédito",
                valor_pago: 2850.00,
                data_pagamento: new Date("2024-10-07")
            }
        ]
    },
    {
        _id: 5,
        num_pedido: 105,
        data_pedido: new Date("2024-10-10"),
        pr_entrega: 6,
        total_pedido: 4580.00,
        status_pedido: "ABERTO",
        cliente: {
            cod_clie: 5,
            nome_clie: "Fernando Souza Lima"
        },
        vendedor: {
            cod_ven: 5,
            nome_ven: "Eliana Cristina Santos"
        },
        itens: [
            {
                cod_prod: 12,
                descricao: "Impressora HP LaserJet Pro",
                unidade: "UN",
                val_unit: 2200.00,
                quant: 2,
                total_item: 4400.00
            },
            {
                cod_prod: 14,
                descricao: "Roteador TP-Link AC1750",
                unidade: "UN",
                val_unit: 380.00,
                quant: 1,
                total_item: 380.00
            }
        ],
        pagamentos: []
    },
    {
        _id: 6,
        num_pedido: 106,
        data_pedido: new Date("2024-10-12"),
        pr_entrega: 5,
        total_pedido: 2000.00,
        status_pedido: "ENTREGUE",
        cliente: {
            cod_clie: 6,
            nome_clie: "Patricia Santos Oliveira"
        },
        vendedor: {
            cod_ven: 6,
            nome_ven: "Fabio Roberto Alves"
        },
        itens: [
            {
                cod_prod: 8,
                descricao: "Memória RAM DDR4 16GB",
                unidade: "UN",
                val_unit: 400.00,
                quant: 5,
                total_item: 2000.00
            }
        ],
        pagamentos: [
            {
                id_forma: 4,
                forma_descricao: "PIX",
                valor_pago: 2000.00,
                data_pagamento: new Date("2024-10-12")
            }
        ]
    },
    {
        _id: 7,
        num_pedido: 107,
        data_pedido: new Date("2024-10-14"),
        pr_entrega: 8,
        total_pedido: 2850.00,
        status_pedido: "EM TRANSITO",
        cliente: {
            cod_clie: 7,
            nome_clie: "Carlos Eduardo Mendes"
        },
        vendedor: {
            cod_ven: 7,
            nome_ven: "Gabriela Moreira Souza"
        },
        itens: [
            {
                cod_prod: 15,
                descricao: "No-break APC 1500VA",
                unidade: "UN",
                val_unit: 950.00,
                quant: 3,
                total_item: 2850.00
            }
        ],
        pagamentos: [
            {
                id_forma: 6,
                forma_descricao: "Transferência Bancária",
                valor_pago: 2850.00,
                data_pagamento: new Date("2024-10-15")
            }
        ]
    },
    {
        _id: 8,
        num_pedido: 108,
        data_pedido: new Date("2024-10-16"),
        pr_entrega: 3,
        total_pedido: 1450.00,
        status_pedido: "PROCESSANDO",
        cliente: {
            cod_clie: 8,
            nome_clie: "Amanda Cristina Barbosa"
        },
        vendedor: {
            cod_ven: 8,
            nome_ven: "Henrique Martins Oliveira"
        },
        itens: [
            {
                cod_prod: 2,
                descricao: "Mouse Logitech MX Master",
                unidade: "UN",
                val_unit: 350.00,
                quant: 2,
                total_item: 700.00
            },
            {
                cod_prod: 13,
                descricao: "Cabo HDMI 2.0 (Caixa com 10)",
                unidade: "CX",
                val_unit: 250.00,
                quant: 3,
                total_item: 750.00
            }
        ],
        pagamentos: [
            {
                id_forma: 3,
                forma_descricao: "Cartão de Débito",
                valor_pago: 1450.00,
                data_pagamento: new Date("2024-10-16")
            }
        ]
    },
    {
        _id: 9,
        num_pedido: 109,
        data_pedido: new Date("2024-10-18"),
        pr_entrega: 5,
        total_pedido: 7500.00,
        status_pedido: "ABERTO",
        cliente: {
            cod_clie: 9,
            nome_clie: "Roberto Silva Junior"
        },
        vendedor: {
            cod_ven: 1,
            nome_ven: "Ana Paula Rodrigues"
        },
        itens: [
            {
                cod_prod: 1,
                descricao: "Notebook Dell Inspiron 15",
                unidade: "UN",
                val_unit: 3500.00,
                quant: 2,
                total_item: 7000.00
            },
            {
                cod_prod: 10,
                descricao: "Mousepad Gamer RGB",
                unidade: "UN",
                val_unit: 120.00,
                quant: 4,
                total_item: 480.00
            }
        ],
        pagamentos: []
    },
    {
        _id: 10,
        num_pedido: 110,
        data_pedido: new Date("2024-10-20"),
        pr_entrega: 4,
        total_pedido: 3100.00,
        status_pedido: "ENTREGUE",
        cliente: {
            cod_clie: 10,
            nome_clie: "Camila Rodrigues Pereira"
        },
        vendedor: {
            cod_ven: 2,
            nome_ven: "Bruno Henrique Costa"
        },
        itens: [
            {
                cod_prod: 7,
                descricao: "SSD Samsung 1TB",
                unidade: "UN",
                val_unit: 800.00,
                quant: 3,
                total_item: 2400.00
            },
            {
                cod_prod: 3,
                descricao: "Teclado Mecânico Corsair K70",
                unidade: "UN",
                val_unit: 650.00,
                quant: 1,
                total_item: 650.00
            },
            {
                cod_prod: 9,
                descricao: "Hub USB 3.0 7 Portas",
                unidade: "UN",
                val_unit: 150.00,
                quant: 1,
                total_item: 150.00
            }
        ],
        pagamentos: [
            {
                id_forma: 4,
                forma_descricao: "PIX",
                valor_pago: 3100.00,
                data_pagamento: new Date("2024-10-20")
            }
        ]
    }
])

print("Collection 'pedidos' criada com 10 registros (incluindo itens e pagamentos)!")

// ============================================
// COLLECTION: audit_mov
// Equivalente à tabela AUDIT_MOV
// Para simular os logs de auditoria
// ============================================

db.audit_mov.insertMany([
    {
        _id: 1,
        dt_evento: new Date("2024-10-01T10:30:00"),
        tp_evento: "INSERT",
        tb_origem: "CLIENTE",
        id_registro: 1,
        vlr_anterior: null,
        vlr_novo: null,
        observacao: "Cliente Lu Vieira Santos cadastrado"
    },
    {
        _id: 2,
        dt_evento: new Date("2024-10-01T11:00:00"),
        tp_evento: "INSERT",
        tb_origem: "PEDIDO",
        id_registro: 101,
        vlr_anterior: null,
        vlr_novo: 7700.00,
        observacao: "Pedido 101 criado"
    },
    {
        _id: 3,
        dt_evento: new Date("2024-10-03T09:15:00"),
        tp_evento: "INSERT",
        tb_origem: "PEDIDO",
        id_registro: 102,
        vlr_anterior: null,
        vlr_novo: 5200.00,
        observacao: "Pedido 102 criado"
    },
    {
        _id: 4,
        dt_evento: new Date("2024-10-05T14:20:00"),
        tp_evento: "UPDATE",
        tb_origem: "PRODUTO",
        id_registro: 1,
        vlr_anterior: 3500.00,
        vlr_novo: 3500.00,
        observacao: "Atualização de estoque"
    },
    {
        _id: 5,
        dt_evento: new Date("2024-10-07T16:45:00"),
        tp_evento: "UPDATE",
        tb_origem: "VENDEDOR",
        id_registro: 1,
        vlr_anterior: 3500.00,
        vlr_novo: 3800.00,
        observacao: "Aumento de salário"
    },
    {
        _id: 6,
        dt_evento: new Date("2024-10-10T10:00:00"),
        tp_evento: "INSERT",
        tb_origem: "PEDIDO",
        id_registro: 105,
        vlr_anterior: null,
        vlr_novo: 4580.00,
        observacao: "Pedido 105 criado"
    },
    {
        _id: 7,
        dt_evento: new Date("2024-10-12T13:30:00"),
        tp_evento: "UPDATE",
        tb_origem: "PEDIDO",
        id_registro: 101,
        vlr_anterior: 7700.00,
        vlr_novo: 7700.00,
        observacao: "Status alterado para ENTREGUE"
    },
    {
        _id: 8,
        dt_evento: new Date("2024-10-14T15:00:00"),
        tp_evento: "INSERT",
        tb_origem: "PEDIDO_PAGAMENTO",
        id_registro: 107,
        vlr_anterior: null,
        vlr_novo: 2850.00,
        observacao: "Pagamento registrado"
    }
])

print("Collection 'audit_mov' criada com 8 registros!")

// ============================================
// CRIAÇÃO DE ÍNDICES PARA OTIMIZAÇÃO
// ============================================

// Índices para clientes
db.clientes.createIndex({ cod_clie: 1 }, { unique: true })
db.clientes.createIndex({ nome_clie: 1 })
db.clientes.createIndex({ cnpj: 1 })
db.clientes.createIndex({ cidade: 1 })

// Índices para vendedores
db.vendedores.createIndex({ cod_ven: 1 }, { unique: true })
db.vendedores.createIndex({ nome_ven: 1 })

// Índices para produtos
db.produtos.createIndex({ cod_prod: 1 }, { unique: true })
db.produtos.createIndex({ descricao: 1 })
db.produtos.createIndex({ qtd_estoque: 1 })

// Índices para pedidos
db.pedidos.createIndex({ num_pedido: 1 }, { unique: true })
db.pedidos.createIndex({ "cliente.cod_clie": 1 })
db.pedidos.createIndex({ "vendedor.cod_ven": 1 })
db.pedidos.createIndex({ data_pedido: -1 })
db.pedidos.createIndex({ status_pedido: 1 })

// Índices para formas de pagamento
db.formas_pagamento.createIndex({ id_forma: 1 }, { unique: true })

// Índices para auditoria
db.audit_mov.createIndex({ dt_evento: -1 })
db.audit_mov.createIndex({ tp_evento: 1 })
db.audit_mov.createIndex({ tb_origem: 1 })

print("Índices criados com sucesso!")

// ============================================
// CONSULTAS DE EXEMPLO
// ============================================

print("\n========================================")
print("EXEMPLOS DE CONSULTAS")
print("========================================\n")

// 1. Buscar todos os pedidos de Lu Vieira Santos (RM558935)
print("1. Pedidos de Lu Vieira Santos:")
db.pedidos.find({ "cliente.rm": "558935" }).pretty()

// 2. Buscar produtos com estoque baixo (abaixo do mínimo)
print("\n2. Produtos com estoque baixo:")
db.produtos.find({ 
    $expr: { $lt: ["$qtd_estoque", "$qtd_minima"] } 
})

// 3. Total de vendas por vendedor
print("\n3. Total de vendas por vendedor:")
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

// 4. Pedidos por status
print("\n4. Quantidade de pedidos por status:")
db.pedidos.aggregate([
    {
        $group: {
            _id: "$status_pedido",
            quantidade: { $count: {} }
        }
    }
])

// 5. Produtos mais vendidos
print("\n5. Produtos mais vendidos:")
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

// 6. Formas de pagamento mais utilizadas
print("\n6. Formas de pagamento mais utilizadas:")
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

// 7. Clientes com mais pedidos
print("\n7. Clientes com mais pedidos:")
db.pedidos.aggregate([
    {
        $group: {
            _id: "$cliente.cod_clie",
            nome_cliente: { $first: "$cliente.nome_clie" },
            quantidade_pedidos: { $count: {} },
            valor_total: { $sum: "$total_pedido" }
        }
    },
    { $sort: { quantidade_pedidos: -1 } },
    { $limit: 5 }
])

// 8. Histórico de auditoria recente
print("\n8. Últimos 5 eventos de auditoria:")
db.audit_mov.find().sort({ dt_evento: -1 }).limit(5)

print("\n========================================")
print("CONVERSÃO CONCLUÍDA COM SUCESSO!")
print("========================================")
print("\nDatabase: BD2TDSPY")
print("Collections criadas:")
print("  - clientes (10 registros)")
print("  - vendedores (8 registros)")
print("  - produtos (15 registros)")
print("  - pedidos (10 registros com itens e pagamentos)")
print("  - formas_pagamento (6 registros)")
print("  - audit_mov (8 registros)")
print("\nÍndices criados para otimização de consultas")
print("Cliente principal: RM558935 - Lu Vieira Santos")
print("\n========================================")
