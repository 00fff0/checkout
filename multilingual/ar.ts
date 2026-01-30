export default {
  checkout: {
    // 左侧面板
    payment: "الدفع:",
    convert_into: "تحويل إلى",
    security_info: "دفعتك محمية بتشفير SSL",
    order_no: "رقم الطلب",
    powered_by: "مدعوم من",
    terms: "الشروط",
    privacy: "الخصوصية",

    // 支付方式
    payment_methods: "طرق الدفع",

    // 银行卡信息
    bank_card_info: "معلومات البطاقة",
    card_number: "رقم البطاقة",
    cvv: "CVV",
    cvv_tip: "رمز CVV هو آخر 3 أرقام على ظهر بطاقة Visa أو MasterCard أو JCB الخاصة بك.",
    what: "ما هو؟",

    // 账单地址
    billing_address: "عنوان الفواتير",
    first_name: "الاسم الأول",
    last_name: "اسم العائلة",
    country_or_region: "البلد أو المنطقة",
    street: "الشارع",
    city_town: "المدينة",
    state_province: "المحافظة",
    zip_code: "الرمز البريدي",
    email: "البريد الإلكتروني",
    phone: "الهاتف",

    // USDT支付
    network: "الشبكة",
    qr_code: "رمز QR",
    payment_completed: "تم الدفع",
    usdt_notice_1: "يرجى إرسال USDT إلى هذا العنوان عبر شبكة TRC20 فقط. العملات المرسلة إلى شبكة خاطئة قد تُفقد نهائياً.",
    usdt_notice_2: "قد يكون هناك تأخير لبضع دقائق بعد تحويل الأموال على البلوكتشين.",
    usdt_notice_3: "يرجى تحويل {amount} USDT إلى العنوان خلال 30 دقيقة",

    // SEPA/银行转账
    bank_details_title: "استخدم التفاصيل المصرفية أدناه لإجراء التحويل",
    receiving_account: "حساب المستلم",
    additional_info: "معلومات إضافية",
    sepa_notice_1: "تأكد من تطابق اسم المرسل مع اسمك المعتمد في KYC.",
    sepa_notice_2: "رسوم التحويل يتحملها المرسل. سيتم تأكيد الطلب بناءً على المبلغ المستلم فعلياً.",
    sepa_notice_3: "يُتوقع إتمام التحويلات خلال 0-3 أيام عمل.",

    // 银行转账
    payment_account: "حساب الدفع",
    bank_name: "اسم البنك",
    bank_account_number: "رقم الحساب المصرفي",
    name: "الاسم",
    transferred: "تم التحويل",
    bank_transfer_notice: "استخدم حساب الدفع الخاص بك لتحويل الأموال إلى حساب المستلم. لا تقوم المنصة بتحويل الأموال تلقائياً.",

    // PER Transfer
    per_transfer_info: "معلومات تحويل PER",
    identification_type: "نوع الهوية",
    id_number: "رقم الهوية",

    // 按钮
    make_payment: "إتمام الدفع",
    processing: "جاري المعالجة...",

    // 提示信息
    payment_notice: "بسبب سعر الصرف، قد يختلف المبلغ في كشف حسابك قليلاً عن السعر الفعلي.",
    copy_success: "تم النسخ",

    // 验证错误
    first_name_empty: "الاسم الأول لا يمكن أن يكون فارغاً",
    last_name_empty: "اسم العائلة لا يمكن أن يكون فارغاً",
    first_name_invalid: "الاسم الأول لا يمكن أن يحتوي على أرقام أو رمز @",
    last_name_invalid: "اسم العائلة لا يمكن أن يحتوي على أرقام أو رمز @",
    email_empty: "البريد الإلكتروني لا يمكن أن يكون فارغاً",
    email_invalid: "يرجى إدخال عنوان بريد إلكتروني صالح",
    phone_empty: "الهاتف لا يمكن أن يكون فارغاً",
    id_type_empty: "يرجى اختيار نوع الهوية",
    id_number_empty: "رقم الهوية لا يمكن أن يكون فارغاً",
    bank_name_required: "يرجى إدخال اسم البنك.",
    bank_account_required: "يرجى إدخال رقم الحساب المصرفي.",
    name_required: "يرجى إدخال الاسم.",
    verification_required: "يرجى إكمال التحقق أولاً.",
    payment_failed: "فشل الدفع، يرجى المحاولة مرة أخرى",
    payment_processing_failed: "فشلت معالجة الدفع",
    google_pay_loading: "Google Pay لا يزال قيد التحميل، يرجى المحاولة لاحقاً",

    // 结果页面
    payment_successful: "تم الدفع بنجاح",
    payment_failed_result: "فشل الدفع",
    payment_processing: "جاري معالجة الدفع...",
    confirm: "تأكيد",
    transaction_completed: "اكتملت المعاملة",
    transaction_failed: "فشلت المعاملة",
    transaction_processing: "جاري معالجة المعاملة",
    not_paid_in_time: "لم تقم بالدفع في الوقت المحدد",
    transaction_confirm_time: "من المتوقع تأكيد المعاملة خلال 3 دقائق",
    view_on_browser: "عرض في المتصفح",
    link_expired: "عذراً، هذا الرابط تم استخدامه بالفعل",

    // 错误页面
    return: "رجوع",

    // 银行转账页面
    basic_information: "المعلومات الأساسية",
    bank_country: "بلد البنك",
    bank_account_currency: "عملة الحساب",
    swift_bic: "SWIFT/BIC",
    ssl_security: "سيتم تشفير معلومات الدفع الخاصة بك بشكل آمن باستخدام شهادة VeriSign SSL 128-بت.",

    // SEPA 银行转账标签
    receiver_name: "اسم المستلم",
    iban: "IBAN",
    bic: "BIC",
    reference: "المرجع",
    reference_tip: "(تأكد من استخدام رمز المرجع الصحيح للتحويل، وإلا سيفشل التحويل.)",

    // 支付方式名称
    pay_bank_card: "بطاقة بنكية",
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
    pay_per_transfer: "تحويل PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "بنوك فيتنام",

    // 身份证类型
    id_type_cc: "بطاقة الهوية (CC)",
    id_type_ce: "بطاقة هوية الأجانب (CE)",
    id_type_tin: "الرقم الضريبي (TIN)",
    id_type_pas: "جواز السفر (PAS)",
    id_type_par: "شهادة الخروج (PAR)",
    id_type_lmi: "الهوية العسكرية (LMI)",

    // 卡片验证消息
    card_number_empty: "رقم البطاقة لا يمكن أن يكون فارغاً",
    exp_date_empty: "تاريخ الانتهاء لا يمكن أن يكون فارغاً",
    cvv_empty: "CVV لا يمكن أن يكون فارغاً",
    country_empty: "البلد لا يمكن أن يكون فارغاً",
    street_empty: "الشارع لا يمكن أن يكون فارغاً",
    city_empty: "المدينة لا يمكن أن تكون فارغة",
    state_empty: "المحافظة لا يمكن أن تكون فارغة",
    zip_empty: "الرمز البريدي لا يمكن أن يكون فارغاً",
    invalid_exp_date: "تاريخ انتهاء غير صالح",
    invalid_cvv_format: "صيغة CVV غير صالحة",
    invalid_first_name_format: "صيغة الاسم الأول غير صالحة",
    invalid_last_name_format: "صيغة اسم العائلة غير صالحة",
    invalid_address_format: "صيغة العنوان غير صالحة",
    invalid_email_format: "صيغة البريد الإلكتروني غير صالحة",
    invalid_phone_format: "رقم الهاتف يجب أن يكون من 6-15 رقماً",
    invalid_zip_format: "صيغة الرمز البريدي غير صالحة",
    invalid_city_format: "صيغة المدينة غير صالحة",
    invalid_state_format: "صيغة المحافظة غير صالحة",

    // VnBankTransfer 组件
    bank_list: "قائمة البنوك",
    more_banks: "المزيد من البنوك",
    collapse_list: "طي القائمة",
    virtual_account: "حساب افتراضي",

    // 组件适配通用
    loading: "جاري التحميل...",
    please_wait: "يرجى الانتظار",
    processing_request: "جاري معالجة طلبك",
    success: "نجاح",
    failed: "فشل",
    error: "خطأ",
    warning: "تحذير",
    info: "معلومات",
    completed: "مكتمل",
    pending: "قيد الانتظار",
    cancelled: "ملغي",
    expired: "منتهي الصلاحية",
    timeout: "انتهت المهلة",

    // 通用操作
    cancel: "إلغاء",
    close: "إغلاق",
    save: "حفظ",
    submit: "إرسال",
    delete: "حذف",
    edit: "تعديل",
    add: "إضافة",
    remove: "إزالة",
    search: "بحث",
    filter: "تصفية",
    sort: "ترتيب",
    refresh: "تحديث",
    retry: "إعادة المحاولة",
    back: "رجوع",
    next: "التالي",
    previous: "السابق",
    continue: "متابعة",
    finish: "إنهاء",
    skip: "تخطي",

    // 通用提示
    required_field: "هذا الحقل مطلوب",
    invalid_input: "إدخال غير صالح",
    please_select: "يرجى الاختيار",
    please_enter: "يرجى الإدخال",
    no_data: "لا توجد بيانات",
    no_results: "لا توجد نتائج",
    operation_success: "تمت العملية بنجاح",
    operation_failed: "فشلت العملية",
    save_success: "تم الحفظ بنجاح",
    save_failed: "فشل الحفظ",
    delete_success: "تم الحذف بنجاح",
    delete_failed: "فشل الحذف",
    update_success: "تم التحديث بنجاح",
    update_failed: "فشل التحديث",

    // 确认对话框
    confirm_delete: "هل أنت متأكد من الحذف؟",
    confirm_cancel: "هل أنت متأكد من الإلغاء؟",
    confirm_submit: "هل أنت متأكد من الإرسال؟",
    cannot_undo: "لا يمكن التراجع عن هذا الإجراء",

    // 时间相关
    today: "اليوم",
    yesterday: "أمس",
    tomorrow: "غداً",
    this_week: "هذا الأسبوع",
    this_month: "هذا الشهر",
    last_week: "الأسبوع الماضي",
    last_month: "الشهر الماضي",

    // 数量单位
    total: "الإجمالي",
    subtotal: "المجموع الفرعي",
    amount: "المبلغ",
    quantity: "الكمية",
    price: "السعر",
    discount: "الخصم",
    tax: "الضريبة",
    fee: "الرسوم",

    // 网络相关
    network_error: "خطأ في الشبكة",
    connection_failed: "فشل الاتصال",
    request_timeout: "انتهت مهلة الطلب",
    server_error: "خطأ في الخادم",
    please_check_network: "يرجى التحقق من اتصال الشبكة",

    // 表单验证
    too_short: "قصير جداً",
    too_long: "طويل جداً",
    invalid_format: "صيغة غير صالحة",
    must_be_number: "يجب أن يكون رقماً",
    must_be_positive: "يجب أن يكون موجباً",
    out_of_range: "خارج النطاق",

    // 文件操作
    upload: "رفع",
    download: "تحميل",
    file: "ملف",
    image: "صورة",
    document: "مستند",
    attachment: "مرفق",
    select_file: "اختيار ملف",
    file_too_large: "الملف كبير جداً",
    invalid_file_type: "نوع ملف غير صالح",
    upload_success: "تم الرفع بنجاح",
    upload_failed: "فشل الرفع",

    // 分页
    page: "صفحة",
    per_page: "لكل صفحة",
    first_page: "الصفحة الأولى",
    last_page: "الصفحة الأخيرة",
    showing: "عرض",
    of: "من",
    items: "عناصر",

    // 状态标签
    active: "نشط",
    inactive: "غير نشط",
    enabled: "مفعّل",
    disabled: "معطّل",
    online: "متصل",
    offline: "غير متصل",
    available: "متاح",
    unavailable: "غير متاح",
    in_stock: "متوفر",
    out_of_stock: "غير متوفر",

    // 通知消息
    notification: "إشعار",
    message: "رسالة",
    alert: "تنبيه",
    reminder: "تذكير",
    new_message: "رسالة جديدة",
    no_notifications: "لا توجد إشعارات",
    mark_as_read: "تحديد كمقروء",
    mark_all_read: "تحديد الكل كمقروء",

    // 权限相关
    permission_denied: "تم رفض الإذن",
    access_denied: "تم رفض الوصول",
    unauthorized: "غير مصرح",
    forbidden: "محظور",
    not_found: "غير موجود",
    page_not_found: "الصفحة غير موجودة",

    // 数据操作
    view: "عرض",
    view_details: "عرض التفاصيل",
    show_more: "عرض المزيد",
    show_less: "عرض أقل",
    expand: "توسيع",
    collapse: "طي",
    select_all: "تحديد الكل",
    deselect_all: "إلغاء تحديد الكل",
    clear: "مسح",
    reset: "إعادة تعيين",
    apply: "تطبيق",

    // 导出导入
    export: "تصدير",
    import: "استيراد",
    export_csv: "تصدير CSV",
    export_excel: "تصدير Excel",
    export_pdf: "تصدير PDF",
    print: "طباعة",

    // 其他常用
    yes: "نعم",
    no: "لا",
    ok: "حسناً",
    done: "تم",
    all: "الكل",
    none: "لا شيء",
    other: "أخرى",
    optional: "اختياري",
    required: "مطلوب",
    default: "افتراضي",
    custom: "مخصص",
    auto: "تلقائي",
    manual: "يدوي"
  }
}
