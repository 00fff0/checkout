export default {
  checkout: {
    // 左侧面板
    payment: "Pagamento:",
    convert_into: "Converter em",
    security_info: "O seu pagamento está protegido com encriptação SSL",
    order_no: "Nº do pedido",
    powered_by: "Powered by",
    terms: "Termos",
    privacy: "Privacidade",

    // 支付方式
    payment_methods: "Métodos de pagamento",

    // 银行卡信息
    bank_card_info: "Informações do cartão",
    card_number: "Número do cartão",
    cvv: "CVV",
    cvv_tip: "O CVV são os últimos 3 dígitos no verso do seu cartão Visa, MasterCard ou JCB.",
    what: "O quê?",

    // 账单地址
    billing_address: "Endereço de cobrança",
    first_name: "Nome",
    last_name: "Sobrenome",
    country_or_region: "País ou região",
    street: "Rua",
    city_town: "Cidade",
    state_province: "Estado/Província",
    zip_code: "Código postal",
    email: "E-mail",
    phone: "Telefone",

    // USDT支付
    network: "Rede",
    qr_code: "Código QR",
    payment_completed: "Pagamento concluído",
    usdt_notice_1: "Por favor, envie USDT para este endereço apenas através da rede TRC20. Moedas enviadas para a rede errada provavelmente serão perdidas para sempre.",
    usdt_notice_2: "Pode haver um atraso de alguns minutos após a transferência de fundos na blockchain.",
    usdt_notice_3: "Por favor, transfira {amount} USDT para o endereço dentro de 30 minutos",

    // SEPA/银行转账
    bank_details_title: "Use os dados bancários abaixo para fazer a transferência",
    receiving_account: "Conta beneficiária",
    additional_info: "Informações adicionais",
    sepa_notice_1: "Certifique-se de que o nome do remetente corresponde ao seu nome verificado no KYC.",
    sepa_notice_2: "As taxas de transferência são por conta do remetente. O pedido será confirmado com base no valor efetivamente recebido.",
    sepa_notice_3: "As transferências são normalmente concluídas em 0-3 dias úteis.",

    // 银行转账
    payment_account: "Conta de pagamento",
    bank_name: "Nome do banco",
    bank_account_number: "Número da conta bancária",
    name: "Nome",
    transferred: "Transferido",
    bank_transfer_notice: "Use a sua conta de pagamento para transferir o dinheiro para a conta beneficiária. O dinheiro não será transferido automaticamente pela plataforma.",

    // PER Transfer
    per_transfer_info: "Informações de transferência PER",
    identification_type: "Tipo de identificação",
    id_number: "Número de identificação",

    // 按钮
    make_payment: "EFETUAR PAGAMENTO",
    processing: "A processar...",

    // 提示信息
    payment_notice: "Devido à taxa de câmbio, o valor apresentado no seu extrato pode diferir ligeiramente do preço real.",
    copy_success: "Copiado com sucesso",

    // 验证错误
    first_name_empty: "O nome não pode estar vazio",
    last_name_empty: "O sobrenome não pode estar vazio",
    first_name_invalid: "O nome não pode conter números ou o símbolo @",
    last_name_invalid: "O sobrenome não pode conter números ou o símbolo @",
    email_empty: "O e-mail não pode estar vazio",
    email_invalid: "Por favor, introduza um endereço de e-mail válido",
    phone_empty: "O telefone não pode estar vazio",
    id_type_empty: "Selecione um tipo de identificação",
    id_number_empty: "O número de identificação não pode estar vazio",
    bank_name_required: "Por favor, introduza o nome do banco.",
    bank_account_required: "Por favor, introduza um número de conta bancária.",
    name_required: "Por favor, introduza um nome.",
    verification_required: "Por favor, complete a verificação primeiro.",
    payment_failed: "Pagamento falhou, por favor tente novamente",
    payment_processing_failed: "Processamento do pagamento falhou",
    google_pay_loading: "O Google Pay ainda está a carregar, tente novamente mais tarde",

    // 结果页面
    payment_successful: "Pagamento bem-sucedido",
    payment_failed_result: "Pagamento falhou",
    payment_processing: "A processar pagamento...",
    confirm: "Confirmar",
    transaction_completed: "Transação concluída",
    transaction_failed: "Transação falhou",
    transaction_processing: "Transação em processamento",
    not_paid_in_time: "Não pagou dentro do tempo especificado",
    transaction_confirm_time: "A transação deverá ser confirmada dentro de 3 minutos",
    view_on_browser: "Ver no navegador",
    link_expired: "Desculpe, este link já foi utilizado",

    // 错误页面
    return: "Voltar",

    // 银行转账页面
    basic_information: "Informações básicas",
    bank_country: "País do banco",
    bank_account_currency: "Moeda da conta",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Os seus dados de pagamento serão encriptados de forma segura com SSL VeriSign de 128 bits.",

    // SEPA 银行转账标签
    receiver_name: "Nome do beneficiário",
    iban: "IBAN",
    bic: "BIC",
    reference: "Referência",
    reference_tip: "(Por favor, certifique-se de usar a referência correta para a transferência, caso contrário a transferência irá falhar.)",

    // 支付方式名称
    pay_bank_card: "Cartão bancário",
    pay_alipay: "Alipay",
    pay_unionpay: "UnionPay",
    pay_wechat: "WeChat",
    pay_usdt: "USDT",
    pay_pix: "PIX",
    pay_gcash: "GCash",
    pay_sepa: "SEPA",
    pay_bpi: "BPI",
    pay_truemoney: "TrueMoney",
    pay_rabbit_line: "Rabbit-line Pay",
    pay_touch_n_go: "Touch n Go",
    pay_boost: "Boost",
    pay_dana: "DANA",
    pay_spei: "SPEI",
    pay_pse: "PSE",
    pay_per_transfer: "Transferência PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Cartão de cidadão (CC)",
    id_type_ce: "Cartão de estrangeiro (CE)",
    id_type_tin: "Número de identificação fiscal (TIN)",
    id_type_pas: "Passaporte (PAS)",
    id_type_par: "Certificado de saída (PAR)",
    id_type_lmi: "Cartão militar (LMI)",

    // 卡片验证消息
    card_number_empty: "O número do cartão não pode estar vazio",
    exp_date_empty: "A data de validade não pode estar vazia",
    cvv_empty: "O CVV não pode estar vazio",
    country_empty: "O país não pode estar vazio",
    street_empty: "A rua não pode estar vazia",
    city_empty: "A cidade não pode estar vazia",
    state_empty: "O estado não pode estar vazio",
    zip_empty: "O código postal não pode estar vazio",
    invalid_exp_date: "Data de validade inválida",
    invalid_cvv_format: "Formato de CVV inválido",
    invalid_first_name_format: "Formato de nome inválido",
    invalid_last_name_format: "Formato de sobrenome inválido",
    invalid_address_format: "Formato de endereço inválido",
    invalid_email_format: "Formato de e-mail inválido",
    invalid_phone_format: "O número de telefone deve ter 6-15 dígitos",
    invalid_zip_format: "Formato de código postal inválido",
    invalid_city_format: "Formato de cidade inválido",
    invalid_state_format: "Formato de estado/província inválido",

    // VnBankTransfer 组件
    bank_list: "Lista de bancos",
    more_banks: "Mais bancos",
    collapse_list: "Recolher lista",
    virtual_account: "Conta virtual",

    // 组件适配通用
    loading: "A carregar...",
    please_wait: "Por favor aguarde",
    processing_request: "A processar o seu pedido",
    success: "Sucesso",
    failed: "Falhou",
    error: "Erro",
    warning: "Aviso",
    info: "Informação",
    completed: "Concluído",
    pending: "Pendente",
    cancelled: "Cancelado",
    expired: "Expirado",
    timeout: "Tempo esgotado",

    // 通用操作
    cancel: "Cancelar",
    close: "Fechar",
    save: "Guardar",
    submit: "Submeter",
    delete: "Eliminar",
    edit: "Editar",
    add: "Adicionar",
    remove: "Remover",
    search: "Pesquisar",
    filter: "Filtrar",
    sort: "Ordenar",
    refresh: "Atualizar",
    retry: "Tentar novamente",
    back: "Voltar",
    next: "Seguinte",
    previous: "Anterior",
    continue: "Continuar",
    finish: "Terminar",
    skip: "Saltar",

    // 通用提示
    required_field: "Este campo é obrigatório",
    invalid_input: "Entrada inválida",
    please_select: "Por favor selecione",
    please_enter: "Por favor introduza",
    no_data: "Sem dados disponíveis",
    no_results: "Sem resultados",
    operation_success: "Operação bem-sucedida",
    operation_failed: "Operação falhou",
    save_success: "Guardado com sucesso",
    save_failed: "Falha ao guardar",
    delete_success: "Eliminado com sucesso",
    delete_failed: "Falha ao eliminar",
    update_success: "Atualizado com sucesso",
    update_failed: "Falha ao atualizar",

    // 确认对话框
    confirm_delete: "Tem a certeza de que deseja eliminar?",
    confirm_cancel: "Tem a certeza de que deseja cancelar?",
    confirm_submit: "Tem a certeza de que deseja submeter?",
    cannot_undo: "Esta ação não pode ser desfeita",

    // 时间相关
    today: "Hoje",
    yesterday: "Ontem",
    tomorrow: "Amanhã",
    this_week: "Esta semana",
    this_month: "Este mês",
    last_week: "Semana passada",
    last_month: "Mês passado",

    // 数量单位
    total: "Total",
    subtotal: "Subtotal",
    amount: "Valor",
    quantity: "Quantidade",
    price: "Preço",
    discount: "Desconto",
    tax: "Imposto",
    fee: "Taxa",

    // 网络相关
    network_error: "Erro de rede",
    connection_failed: "Falha na ligação",
    request_timeout: "Tempo limite do pedido",
    server_error: "Erro do servidor",
    please_check_network: "Por favor verifique a sua ligação de rede",

    // 表单验证
    too_short: "Demasiado curto",
    too_long: "Demasiado longo",
    invalid_format: "Formato inválido",
    must_be_number: "Deve ser um número",
    must_be_positive: "Deve ser positivo",
    out_of_range: "Fora do intervalo",

    // 文件操作
    upload: "Carregar",
    download: "Descarregar",
    file: "Ficheiro",
    image: "Imagem",
    document: "Documento",
    attachment: "Anexo",
    select_file: "Selecionar ficheiro",
    file_too_large: "Ficheiro demasiado grande",
    invalid_file_type: "Tipo de ficheiro inválido",
    upload_success: "Carregamento bem-sucedido",
    upload_failed: "Falha no carregamento",

    // 分页
    page: "Página",
    per_page: "Por página",
    first_page: "Primeira página",
    last_page: "Última página",
    showing: "A mostrar",
    of: "de",
    items: "itens",

    // 状态标签
    active: "Ativo",
    inactive: "Inativo",
    enabled: "Ativado",
    disabled: "Desativado",
    online: "Online",
    offline: "Offline",
    available: "Disponível",
    unavailable: "Indisponível",
    in_stock: "Em stock",
    out_of_stock: "Esgotado",

    // 通知消息
    notification: "Notificação",
    message: "Mensagem",
    alert: "Alerta",
    reminder: "Lembrete",
    new_message: "Nova mensagem",
    no_notifications: "Sem notificações",
    mark_as_read: "Marcar como lida",
    mark_all_read: "Marcar todas como lidas",

    // 权限相关
    permission_denied: "Permissão negada",
    access_denied: "Acesso negado",
    unauthorized: "Não autorizado",
    forbidden: "Proibido",
    not_found: "Não encontrado",
    page_not_found: "Página não encontrada",

    // 数据操作
    view: "Ver",
    view_details: "Ver detalhes",
    show_more: "Mostrar mais",
    show_less: "Mostrar menos",
    expand: "Expandir",
    collapse: "Recolher",
    select_all: "Selecionar tudo",
    deselect_all: "Desselecionar tudo",
    clear: "Limpar",
    reset: "Reiniciar",
    apply: "Aplicar",

    // 导出导入
    export: "Exportar",
    import: "Importar",
    export_csv: "Exportar CSV",
    export_excel: "Exportar Excel",
    export_pdf: "Exportar PDF",
    print: "Imprimir",

    // 其他常用
    yes: "Sim",
    no: "Não",
    ok: "OK",
    done: "Concluído",
    all: "Todos",
    none: "Nenhum",
    other: "Outro",
    optional: "Opcional",
    required: "Obrigatório",
    default: "Predefinido",
    custom: "Personalizado",
    auto: "Automático",
    manual: "Manual"
  }
}
