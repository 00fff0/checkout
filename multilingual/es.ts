export default {
  checkout: {
    // 左侧面板
    payment: "Pago:",
    convert_into: "Convertir a",
    security_info: "Tu pago está protegido con encriptación SSL",
    order_no: "Nº de pedido",
    powered_by: "Powered by",
    terms: "Términos",
    privacy: "Privacidad",

    // 支付方式
    payment_methods: "Métodos de pago",

    // 银行卡信息
    bank_card_info: "Información de la tarjeta",
    card_number: "Número de tarjeta",
    cvv: "CVV",
    cvv_tip: "El CVV son los últimos 3 dígitos en el reverso de tu tarjeta Visa, MasterCard o JCB.",
    what: "¿Qué?",

    // 账单地址
    billing_address: "Dirección de facturación",
    first_name: "Nombre",
    last_name: "Apellidos",
    country_or_region: "País o región",
    street: "Calle",
    city_town: "Ciudad",
    state_province: "Estado/Provincia",
    zip_code: "Código postal",
    email: "Correo electrónico",
    phone: "Teléfono",

    // USDT支付
    network: "Red",
    qr_code: "Código QR",
    payment_completed: "Pago completado",
    usdt_notice_1: "Por favor, envía USDT a esta dirección solo a través de TRC20. Las monedas enviadas a la red incorrecta probablemente se perderán para siempre.",
    usdt_notice_2: "Puede haber un retraso de varios minutos después de la transferencia de fondos en la blockchain.",
    usdt_notice_3: "Por favor, transfiere {amount} USDT a la dirección en 30 minutos",

    // SEPA/银行转账
    bank_details_title: "Utiliza los datos bancarios a continuación para realizar la transferencia",
    receiving_account: "Cuenta beneficiaria",
    additional_info: "Información adicional",
    sepa_notice_1: "Asegúrate de que el nombre del remitente coincida con tu nombre verificado KYC.",
    sepa_notice_2: "Los gastos de transferencia son a cargo del remitente. El pedido se confirmará según el importe efectivamente recibido.",
    sepa_notice_3: "Las transferencias suelen completarse en 0-3 días hábiles.",

    // 银行转账
    payment_account: "Cuenta de pago",
    bank_name: "Nombre del banco",
    bank_account_number: "Número de cuenta bancaria",
    name: "Nombre",
    transferred: "Transferido",
    bank_transfer_notice: "Utiliza tu cuenta de pago para transferir el dinero a la cuenta beneficiaria. La plataforma no transfiere el dinero automáticamente.",

    // PER Transfer
    per_transfer_info: "Información de transferencia PER",
    identification_type: "Tipo de identificación",
    id_number: "Número de identificación",

    // 按钮
    make_payment: "REALIZAR PAGO",
    processing: "Procesando...",

    // 提示信息
    payment_notice: "Debido al tipo de cambio, el importe mostrado en tu extracto puede diferir ligeramente del precio real.",
    copy_success: "Copiado con éxito",

    // 验证错误
    first_name_empty: "El nombre no puede estar vacío",
    last_name_empty: "Los apellidos no pueden estar vacíos",
    first_name_invalid: "El nombre no puede contener números o el símbolo @",
    last_name_invalid: "Los apellidos no pueden contener números o el símbolo @",
    email_empty: "El correo electrónico no puede estar vacío",
    email_invalid: "Por favor, introduce una dirección de correo electrónico válida",
    phone_empty: "El teléfono no puede estar vacío",
    id_type_empty: "Selecciona un tipo de identificación",
    id_number_empty: "El número de identificación no puede estar vacío",
    bank_name_required: "Por favor, introduce el nombre del banco.",
    bank_account_required: "Por favor, introduce un número de cuenta bancaria.",
    name_required: "Por favor, introduce un nombre.",
    verification_required: "Por favor, completa primero la verificación.",
    payment_failed: "El pago ha fallado, inténtalo de nuevo",
    payment_processing_failed: "El procesamiento del pago ha fallado",
    google_pay_loading: "Google Pay todavía está cargando, inténtalo más tarde",

    // 结果页面
    payment_successful: "Pago exitoso",
    payment_failed_result: "Pago fallido",
    payment_processing: "Procesando pago...",
    confirm: "Confirmar",
    transaction_completed: "Transacción completada",
    transaction_failed: "Transacción fallida",
    transaction_processing: "Transacción en proceso",
    not_paid_in_time: "No has pagado en el tiempo especificado",
    transaction_confirm_time: "Se espera que la transacción se confirme en 3 minutos",
    view_on_browser: "Ver en el navegador",
    link_expired: "Lo sentimos, este enlace ya ha sido utilizado",

    // 错误页面
    return: "Volver",

    // 银行转账页面
    basic_information: "Información básica",
    bank_country: "País del banco",
    bank_account_currency: "Moneda de la cuenta",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Tus datos de pago se encriptarán de forma segura con SSL VeriSign de 128 bits.",

    // SEPA 银行转账标签
    receiver_name: "Nombre del beneficiario",
    iban: "IBAN",
    bic: "BIC",
    reference: "Referencia",
    reference_tip: "(Asegúrate de usar el código de referencia correcto para la transferencia, de lo contrario fallará.)",

    // 支付方式名称
    pay_bank_card: "Tarjeta bancaria",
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
    pay_per_transfer: "Transferencia PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Cédula de ciudadanía (CC)",
    id_type_ce: "Cédula de extranjería (CE)",
    id_type_tin: "Número de identificación tributaria (TIN)",
    id_type_pas: "Pasaporte (PAS)",
    id_type_par: "Certificado de salida (PAR)",
    id_type_lmi: "Libreta militar (LMI)",

    // 卡片验证消息
    card_number_empty: "El número de tarjeta no puede estar vacío",
    exp_date_empty: "La fecha de caducidad no puede estar vacía",
    cvv_empty: "El CVV no puede estar vacío",
    country_empty: "El país no puede estar vacío",
    street_empty: "La calle no puede estar vacía",
    city_empty: "La ciudad no puede estar vacía",
    state_empty: "El estado no puede estar vacío",
    zip_empty: "El código postal no puede estar vacío",
    invalid_exp_date: "Fecha de caducidad no válida",
    invalid_cvv_format: "Formato de CVV no válido",
    invalid_first_name_format: "Formato de nombre no válido",
    invalid_last_name_format: "Formato de apellidos no válido",
    invalid_address_format: "Formato de dirección no válido",
    invalid_email_format: "Formato de correo electrónico no válido",
    invalid_phone_format: "El número de teléfono debe tener 6-15 dígitos",
    invalid_zip_format: "Formato de código postal no válido",
    invalid_city_format: "Formato de ciudad no válido",
    invalid_state_format: "Formato de estado/provincia no válido",

    // VnBankTransfer 组件
    bank_list: "Lista de bancos",
    more_banks: "Más bancos",
    collapse_list: "Contraer lista",
    virtual_account: "Cuenta virtual",

    // 组件适配通用
    loading: "Cargando...",
    please_wait: "Por favor, espera",
    processing_request: "Procesando tu solicitud",
    success: "Éxito",
    failed: "Fallido",
    error: "Error",
    warning: "Advertencia",
    info: "Información",
    completed: "Completado",
    pending: "Pendiente",
    cancelled: "Cancelado",
    expired: "Expirado",
    timeout: "Tiempo agotado",

    // 通用操作
    cancel: "Cancelar",
    close: "Cerrar",
    save: "Guardar",
    submit: "Enviar",
    delete: "Eliminar",
    edit: "Editar",
    add: "Añadir",
    remove: "Quitar",
    search: "Buscar",
    filter: "Filtrar",
    sort: "Ordenar",
    refresh: "Actualizar",
    retry: "Reintentar",
    back: "Atrás",
    next: "Siguiente",
    previous: "Anterior",
    continue: "Continuar",
    finish: "Finalizar",
    skip: "Omitir",

    // 通用提示
    required_field: "Este campo es obligatorio",
    invalid_input: "Entrada no válida",
    please_select: "Por favor, selecciona",
    please_enter: "Por favor, introduce",
    no_data: "No hay datos disponibles",
    no_results: "No se encontraron resultados",
    operation_success: "Operación exitosa",
    operation_failed: "Operación fallida",
    save_success: "Guardado con éxito",
    save_failed: "Error al guardar",
    delete_success: "Eliminado con éxito",
    delete_failed: "Error al eliminar",
    update_success: "Actualizado con éxito",
    update_failed: "Error al actualizar",

    // 确认对话框
    confirm_delete: "¿Estás seguro de que quieres eliminar?",
    confirm_cancel: "¿Estás seguro de que quieres cancelar?",
    confirm_submit: "¿Estás seguro de que quieres enviar?",
    cannot_undo: "Esta acción no se puede deshacer",

    // 时间相关
    today: "Hoy",
    yesterday: "Ayer",
    tomorrow: "Mañana",
    this_week: "Esta semana",
    this_month: "Este mes",
    last_week: "La semana pasada",
    last_month: "El mes pasado",

    // 数量单位
    total: "Total",
    subtotal: "Subtotal",
    amount: "Importe",
    quantity: "Cantidad",
    price: "Precio",
    discount: "Descuento",
    tax: "Impuesto",
    fee: "Comisión",

    // 网络相关
    network_error: "Error de red",
    connection_failed: "Conexión fallida",
    request_timeout: "Tiempo de solicitud agotado",
    server_error: "Error del servidor",
    please_check_network: "Por favor, comprueba tu conexión de red",

    // 表单验证
    too_short: "Demasiado corto",
    too_long: "Demasiado largo",
    invalid_format: "Formato no válido",
    must_be_number: "Debe ser un número",
    must_be_positive: "Debe ser positivo",
    out_of_range: "Fuera de rango",

    // 文件操作
    upload: "Subir",
    download: "Descargar",
    file: "Archivo",
    image: "Imagen",
    document: "Documento",
    attachment: "Adjunto",
    select_file: "Seleccionar archivo",
    file_too_large: "El archivo es demasiado grande",
    invalid_file_type: "Tipo de archivo no válido",
    upload_success: "Subida exitosa",
    upload_failed: "Error al subir",

    // 分页
    page: "Página",
    per_page: "Por página",
    first_page: "Primera página",
    last_page: "Última página",
    showing: "Mostrando",
    of: "de",
    items: "elementos",

    // 状态标签
    active: "Activo",
    inactive: "Inactivo",
    enabled: "Habilitado",
    disabled: "Deshabilitado",
    online: "En línea",
    offline: "Sin conexión",
    available: "Disponible",
    unavailable: "No disponible",
    in_stock: "En stock",
    out_of_stock: "Agotado",

    // 通知消息
    notification: "Notificación",
    message: "Mensaje",
    alert: "Alerta",
    reminder: "Recordatorio",
    new_message: "Nuevo mensaje",
    no_notifications: "Sin notificaciones",
    mark_as_read: "Marcar como leído",
    mark_all_read: "Marcar todo como leído",

    // 权限相关
    permission_denied: "Permiso denegado",
    access_denied: "Acceso denegado",
    unauthorized: "No autorizado",
    forbidden: "Prohibido",
    not_found: "No encontrado",
    page_not_found: "Página no encontrada",

    // 数据操作
    view: "Ver",
    view_details: "Ver detalles",
    show_more: "Mostrar más",
    show_less: "Mostrar menos",
    expand: "Expandir",
    collapse: "Contraer",
    select_all: "Seleccionar todo",
    deselect_all: "Deseleccionar todo",
    clear: "Limpiar",
    reset: "Restablecer",
    apply: "Aplicar",

    // 导出导入
    export: "Exportar",
    import: "Importar",
    export_csv: "Exportar CSV",
    export_excel: "Exportar Excel",
    export_pdf: "Exportar PDF",
    print: "Imprimir",

    // 其他常用
    yes: "Sí",
    no: "No",
    ok: "Aceptar",
    done: "Hecho",
    all: "Todo",
    none: "Ninguno",
    other: "Otro",
    optional: "Opcional",
    required: "Obligatorio",
    default: "Por defecto",
    custom: "Personalizado",
    auto: "Automático",
    manual: "Manual"
  }
}
