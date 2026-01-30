export default {
  checkout: {
    // 左侧面板
    payment: "Pagamento:",
    convert_into: "Converti in",
    security_info: "Il tuo pagamento è protetto dalla crittografia SSL",
    order_no: "N. ordine",
    powered_by: "Powered by",
    terms: "Termini",
    privacy: "Privacy",

    // 支付方式
    payment_methods: "Metodi di pagamento",

    // 银行卡信息
    bank_card_info: "Informazioni carta",
    card_number: "Numero carta",
    cvv: "CVV",
    cvv_tip: "Il CVV è composto dalle ultime 3 cifre sul retro della tua carta Visa, MasterCard o JCB.",
    what: "Cos'è?",

    // 账单地址
    billing_address: "Indirizzo di fatturazione",
    first_name: "Nome",
    last_name: "Cognome",
    country_or_region: "Paese o regione",
    street: "Indirizzo",
    city_town: "Città",
    state_province: "Provincia",
    zip_code: "CAP",
    email: "E-mail",
    phone: "Telefono",

    // USDT支付
    network: "Rete",
    qr_code: "Codice QR",
    payment_completed: "Pagamento completato",
    usdt_notice_1: "Invia USDT solo a questo indirizzo tramite TRC20. Le monete inviate alla rete sbagliata andranno probabilmente perse per sempre.",
    usdt_notice_2: "Potrebbe verificarsi un ritardo di alcuni minuti dopo il trasferimento dei fondi sulla blockchain.",
    usdt_notice_3: "Trasferisci {amount} USDT all'indirizzo entro 30 minuti",

    // SEPA/银行转账
    bank_details_title: "Utilizza i dati bancari qui sotto per effettuare il bonifico",
    receiving_account: "Conto beneficiario",
    additional_info: "Informazioni aggiuntive",
    sepa_notice_1: "Assicurati che il nome del mittente corrisponda al tuo nome verificato KYC.",
    sepa_notice_2: "Le commissioni di trasferimento sono a carico del mittente. L'ordine sarà confermato in base all'importo effettivamente ricevuto.",
    sepa_notice_3: "I bonifici vengono generalmente completati entro 0-3 giorni lavorativi.",

    // 银行转账
    payment_account: "Conto di pagamento",
    bank_name: "Nome banca",
    bank_account_number: "Numero conto bancario",
    name: "Nome",
    transferred: "Trasferito",
    bank_transfer_notice: "Utilizza il tuo conto di pagamento per trasferire il denaro al conto beneficiario. Il trasferimento non viene effettuato automaticamente dalla piattaforma.",

    // PER Transfer
    per_transfer_info: "Informazioni bonifico PER",
    identification_type: "Tipo di documento",
    id_number: "Numero documento",

    // 按钮
    make_payment: "EFFETTUA PAGAMENTO",
    processing: "Elaborazione in corso...",

    // 提示信息
    payment_notice: "A causa del tasso di cambio, l'importo visualizzato sull'estratto conto potrebbe differire leggermente dal prezzo reale.",
    copy_success: "Copiato con successo",

    // 验证错误
    first_name_empty: "Il nome non può essere vuoto",
    last_name_empty: "Il cognome non può essere vuoto",
    first_name_invalid: "Il nome non può contenere numeri o il simbolo @",
    last_name_invalid: "Il cognome non può contenere numeri o il simbolo @",
    email_empty: "L'e-mail non può essere vuota",
    email_invalid: "Inserisci un indirizzo e-mail valido",
    phone_empty: "Il telefono non può essere vuoto",
    id_type_empty: "Seleziona un tipo di documento",
    id_number_empty: "Il numero documento non può essere vuoto",
    bank_name_required: "Inserisci il nome della banca.",
    bank_account_required: "Inserisci un numero di conto bancario.",
    name_required: "Inserisci un nome.",
    verification_required: "Completa prima la verifica.",
    payment_failed: "Pagamento non riuscito, riprova",
    payment_processing_failed: "Elaborazione pagamento non riuscita",
    google_pay_loading: "Google Pay è ancora in caricamento, riprova più tardi",

    // 结果页面
    payment_successful: "Pagamento riuscito",
    payment_failed_result: "Pagamento non riuscito",
    payment_processing: "Elaborazione pagamento in corso...",
    confirm: "Conferma",
    transaction_completed: "Transazione completata",
    transaction_failed: "Transazione non riuscita",
    transaction_processing: "Transazione in elaborazione",
    not_paid_in_time: "Non hai pagato entro il tempo previsto",
    transaction_confirm_time: "La transazione dovrebbe essere confermata entro 3 minuti",
    view_on_browser: "Visualizza nel browser",
    link_expired: "Spiacenti, questo link è già stato utilizzato",

    // 错误页面
    return: "Indietro",

    // 银行转账页面
    basic_information: "Informazioni di base",
    bank_country: "Paese della banca",
    bank_account_currency: "Valuta del conto",
    swift_bic: "SWIFT/BIC",
    ssl_security: "I tuoi dati di pagamento saranno crittografati in modo sicuro con SSL VeriSign a 128 bit.",

    // SEPA 银行转账标签
    receiver_name: "Nome beneficiario",
    iban: "IBAN",
    bic: "BIC",
    reference: "Causale",
    reference_tip: "(Assicurati di utilizzare il codice causale corretto per effettuare il bonifico, altrimenti il bonifico non andrà a buon fine.)",

    // 支付方式名称
    pay_bank_card: "Carta bancaria",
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
    pay_per_transfer: "Bonifico PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Carta d'identità (CC)",
    id_type_ce: "Carta d'identità straniera (CE)",
    id_type_tin: "Codice fiscale (TIN)",
    id_type_pas: "Passaporto (PAS)",
    id_type_par: "Certificato di espatrio (PAR)",
    id_type_lmi: "Tessera militare (LMI)",

    // 卡片验证消息
    card_number_empty: "Il numero carta non può essere vuoto",
    exp_date_empty: "La data di scadenza non può essere vuota",
    cvv_empty: "Il CVV non può essere vuoto",
    country_empty: "Il paese non può essere vuoto",
    street_empty: "L'indirizzo non può essere vuoto",
    city_empty: "La città non può essere vuota",
    state_empty: "La provincia non può essere vuota",
    zip_empty: "Il CAP non può essere vuoto",
    invalid_exp_date: "Data di scadenza non valida",
    invalid_cvv_format: "Formato CVV non valido",
    invalid_first_name_format: "Formato nome non valido",
    invalid_last_name_format: "Formato cognome non valido",
    invalid_address_format: "Formato indirizzo non valido",
    invalid_email_format: "Formato e-mail non valido",
    invalid_phone_format: "Il numero di telefono deve contenere 6-15 cifre",
    invalid_zip_format: "Formato CAP non valido",
    invalid_city_format: "Formato città non valido",
    invalid_state_format: "Formato provincia non valido",

    // VnBankTransfer 组件
    bank_list: "Elenco banche",
    more_banks: "Altre banche",
    collapse_list: "Comprimi elenco",
    virtual_account: "Conto virtuale",

    // 组件适配通用
    loading: "Caricamento...",
    please_wait: "Attendere prego",
    processing_request: "Elaborazione della richiesta",
    success: "Successo",
    failed: "Non riuscito",
    error: "Errore",
    warning: "Avviso",
    info: "Informazione",
    completed: "Completato",
    pending: "In attesa",
    cancelled: "Annullato",
    expired: "Scaduto",
    timeout: "Tempo scaduto",

    // 通用操作
    cancel: "Annulla",
    close: "Chiudi",
    save: "Salva",
    submit: "Invia",
    delete: "Elimina",
    edit: "Modifica",
    add: "Aggiungi",
    remove: "Rimuovi",
    search: "Cerca",
    filter: "Filtra",
    sort: "Ordina",
    refresh: "Aggiorna",
    retry: "Riprova",
    back: "Indietro",
    next: "Avanti",
    previous: "Precedente",
    continue: "Continua",
    finish: "Termina",
    skip: "Salta",

    // 通用提示
    required_field: "Questo campo è obbligatorio",
    invalid_input: "Input non valido",
    please_select: "Seleziona",
    please_enter: "Inserisci",
    no_data: "Nessun dato disponibile",
    no_results: "Nessun risultato trovato",
    operation_success: "Operazione riuscita",
    operation_failed: "Operazione non riuscita",
    save_success: "Salvato con successo",
    save_failed: "Salvataggio non riuscito",
    delete_success: "Eliminato con successo",
    delete_failed: "Eliminazione non riuscita",
    update_success: "Aggiornato con successo",
    update_failed: "Aggiornamento non riuscito",

    // 确认对话框
    confirm_delete: "Sei sicuro di voler eliminare?",
    confirm_cancel: "Sei sicuro di voler annullare?",
    confirm_submit: "Sei sicuro di voler inviare?",
    cannot_undo: "Questa azione non può essere annullata",

    // 时间相关
    today: "Oggi",
    yesterday: "Ieri",
    tomorrow: "Domani",
    this_week: "Questa settimana",
    this_month: "Questo mese",
    last_week: "Settimana scorsa",
    last_month: "Mese scorso",

    // 数量单位
    total: "Totale",
    subtotal: "Subtotale",
    amount: "Importo",
    quantity: "Quantità",
    price: "Prezzo",
    discount: "Sconto",
    tax: "Imposta",
    fee: "Commissione",

    // 网络相关
    network_error: "Errore di rete",
    connection_failed: "Connessione non riuscita",
    request_timeout: "Timeout della richiesta",
    server_error: "Errore del server",
    please_check_network: "Controlla la connessione di rete",

    // 表单验证
    too_short: "Troppo corto",
    too_long: "Troppo lungo",
    invalid_format: "Formato non valido",
    must_be_number: "Deve essere un numero",
    must_be_positive: "Deve essere positivo",
    out_of_range: "Fuori intervallo",

    // 文件操作
    upload: "Carica",
    download: "Scarica",
    file: "File",
    image: "Immagine",
    document: "Documento",
    attachment: "Allegato",
    select_file: "Seleziona file",
    file_too_large: "Il file è troppo grande",
    invalid_file_type: "Tipo di file non valido",
    upload_success: "Caricamento riuscito",
    upload_failed: "Caricamento non riuscito",

    // 分页
    page: "Pagina",
    per_page: "Per pagina",
    first_page: "Prima pagina",
    last_page: "Ultima pagina",
    showing: "Visualizzazione di",
    of: "di",
    items: "elementi",

    // 状态标签
    active: "Attivo",
    inactive: "Inattivo",
    enabled: "Abilitato",
    disabled: "Disabilitato",
    online: "Online",
    offline: "Offline",
    available: "Disponibile",
    unavailable: "Non disponibile",
    in_stock: "Disponibile",
    out_of_stock: "Esaurito",

    // 通知消息
    notification: "Notifica",
    message: "Messaggio",
    alert: "Avviso",
    reminder: "Promemoria",
    new_message: "Nuovo messaggio",
    no_notifications: "Nessuna notifica",
    mark_as_read: "Segna come letto",
    mark_all_read: "Segna tutti come letti",

    // 权限相关
    permission_denied: "Permesso negato",
    access_denied: "Accesso negato",
    unauthorized: "Non autorizzato",
    forbidden: "Vietato",
    not_found: "Non trovato",
    page_not_found: "Pagina non trovata",

    // 数据操作
    view: "Visualizza",
    view_details: "Visualizza dettagli",
    show_more: "Mostra di più",
    show_less: "Mostra meno",
    expand: "Espandi",
    collapse: "Comprimi",
    select_all: "Seleziona tutto",
    deselect_all: "Deseleziona tutto",
    clear: "Cancella",
    reset: "Reimposta",
    apply: "Applica",

    // 导出导入
    export: "Esporta",
    import: "Importa",
    export_csv: "Esporta CSV",
    export_excel: "Esporta Excel",
    export_pdf: "Esporta PDF",
    print: "Stampa",

    // 其他常用
    yes: "Sì",
    no: "No",
    ok: "OK",
    done: "Fatto",
    all: "Tutti",
    none: "Nessuno",
    other: "Altro",
    optional: "Facoltativo",
    required: "Obbligatorio",
    default: "Predefinito",
    custom: "Personalizzato",
    auto: "Automatico",
    manual: "Manuale"
  }
}
