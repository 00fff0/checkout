export default {
  checkout: {
    // 左侧面板
    payment: "Paiement :",
    convert_into: "Convertir en",
    security_info: "Votre paiement est sécurisé par cryptage SSL",
    order_no: "N° de commande",
    powered_by: "Powered by",
    terms: "Conditions",
    privacy: "Confidentialité",

    // 支付方式
    payment_methods: "Moyens de paiement",

    // 银行卡信息
    bank_card_info: "Informations de carte bancaire",
    card_number: "Numéro de carte",
    cvv: "CVV",
    cvv_tip: "Le CVV correspond aux 3 derniers chiffres situés au dos de votre carte Visa, MasterCard ou JCB.",
    what: "Quoi ?",

    // 账单地址
    billing_address: "Adresse de facturation",
    first_name: "Prénom",
    last_name: "Nom",
    country_or_region: "Pays ou région",
    street: "Adresse",
    city_town: "Ville",
    state_province: "État/Province",
    zip_code: "Code postal",
    email: "E-mail",
    phone: "Téléphone",

    // USDT支付
    network: "Réseau",
    qr_code: "Code QR",
    payment_completed: "Paiement effectué",
    usdt_notice_1: "Veuillez envoyer des USDT uniquement à cette adresse via TRC20. Les jetons envoyés au mauvais réseau seront probablement perdus définitivement.",
    usdt_notice_2: "Il peut y avoir un délai de quelques minutes après le transfert des fonds sur la blockchain.",
    usdt_notice_3: "Veuillez transférer {amount} USDT à l'adresse dans les 30 minutes",

    // SEPA/银行转账
    bank_details_title: "Utilisez les coordonnées bancaires ci-dessous pour effectuer le virement",
    receiving_account: "Compte bénéficiaire",
    additional_info: "Informations complémentaires",
    sepa_notice_1: "Assurez-vous que le nom de l'expéditeur correspond à votre nom vérifié KYC.",
    sepa_notice_2: "Les frais de transfert sont à la charge de l'expéditeur. La commande sera confirmée selon le montant réellement reçu.",
    sepa_notice_3: "Les virements sont généralement effectués sous 0 à 3 jours ouvrables.",

    // 银行转账
    payment_account: "Compte de paiement",
    bank_name: "Nom de la banque",
    bank_account_number: "Numéro de compte bancaire",
    name: "Nom",
    transferred: "Transféré",
    bank_transfer_notice: "Veuillez utiliser votre compte de paiement pour transférer l'argent vers le compte bénéficiaire. Le transfert n'est pas effectué automatiquement par la plateforme.",

    // PER Transfer
    per_transfer_info: "Informations de virement PER",
    identification_type: "Type de pièce d'identité",
    id_number: "Numéro d'identification",

    // 按钮
    make_payment: "EFFECTUER LE PAIEMENT",
    processing: "Traitement en cours...",

    // 提示信息
    payment_notice: "En raison des taux de change, le montant affiché sur votre relevé peut légèrement différer du prix réel.",
    copy_success: "Copié avec succès",

    // 验证错误
    first_name_empty: "Le prénom ne peut pas être vide",
    last_name_empty: "Le nom ne peut pas être vide",
    first_name_invalid: "Le prénom ne peut pas contenir de chiffres ou le symbole @",
    last_name_invalid: "Le nom ne peut pas contenir de chiffres ou le symbole @",
    email_empty: "L'e-mail ne peut pas être vide",
    email_invalid: "Veuillez saisir une adresse e-mail valide",
    phone_empty: "Le téléphone ne peut pas être vide",
    id_type_empty: "Veuillez sélectionner un type de pièce d'identité",
    id_number_empty: "Le numéro d'identification ne peut pas être vide",
    bank_name_required: "Veuillez saisir le nom de la banque.",
    bank_account_required: "Veuillez saisir un numéro de compte bancaire.",
    name_required: "Veuillez saisir un nom.",
    verification_required: "Veuillez d'abord compléter la vérification.",
    payment_failed: "Échec du paiement, veuillez réessayer",
    payment_processing_failed: "Échec du traitement du paiement",
    google_pay_loading: "Google Pay est en cours de chargement, veuillez réessayer plus tard",

    // 结果页面
    payment_successful: "Paiement réussi",
    payment_failed_result: "Échec du paiement",
    payment_processing: "Paiement en cours de traitement...",
    confirm: "Confirmer",
    transaction_completed: "Transaction terminée",
    transaction_failed: "Échec de la transaction",
    transaction_processing: "Transaction en cours de traitement",
    not_paid_in_time: "Vous n'avez pas payé dans le délai imparti",
    transaction_confirm_time: "La transaction devrait être confirmée dans les 3 minutes",
    view_on_browser: "Voir dans le navigateur",
    link_expired: "Désolé, ce lien a déjà été utilisé",

    // 错误页面
    return: "Retour",

    // 银行转账页面
    basic_information: "Informations de base",
    bank_country: "Pays de la banque",
    bank_account_currency: "Devise du compte",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Vos informations de paiement seront chiffrées de manière sécurisée par SSL VeriSign 128 bits.",

    // SEPA 银行转账标签
    receiver_name: "Nom du bénéficiaire",
    iban: "IBAN",
    bic: "BIC",
    reference: "Référence",
    reference_tip: "(Veuillez vous assurer d'utiliser le code de référence correct pour effectuer le virement, sinon le virement échouera.)",

    // 支付方式名称
    pay_bank_card: "Carte bancaire",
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
    pay_per_transfer: "Virement PER",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",

    // 身份证类型
    id_type_cc: "Carte d'identité (CC)",
    id_type_ce: "Carte d'identité étrangère (CE)",
    id_type_tin: "Numéro d'identification fiscale (TIN)",
    id_type_pas: "Passeport (PAS)",
    id_type_par: "Certificat de sortie (PAR)",
    id_type_lmi: "Carte militaire (LMI)",

    // 卡片验证消息
    card_number_empty: "Le numéro de carte ne peut pas être vide",
    exp_date_empty: "La date d'expiration ne peut pas être vide",
    cvv_empty: "Le CVV ne peut pas être vide",
    country_empty: "Le pays ne peut pas être vide",
    street_empty: "L'adresse ne peut pas être vide",
    city_empty: "La ville ne peut pas être vide",
    state_empty: "L'état ne peut pas être vide",
    zip_empty: "Le code postal ne peut pas être vide",
    invalid_exp_date: "Date d'expiration invalide",
    invalid_cvv_format: "Format CVV invalide",
    invalid_first_name_format: "Format du prénom invalide",
    invalid_last_name_format: "Format du nom invalide",
    invalid_address_format: "Format d'adresse invalide",
    invalid_email_format: "Format d'e-mail invalide",
    invalid_phone_format: "Le numéro de téléphone doit contenir 6 à 15 chiffres",
    invalid_zip_format: "Format du code postal invalide",
    invalid_city_format: "Format de ville invalide",
    invalid_state_format: "Format d'état/province invalide",

    // VnBankTransfer 组件
    bank_list: "Liste des banques",
    more_banks: "Plus de banques",
    collapse_list: "Réduire la liste",
    virtual_account: "Compte virtuel",

    // 组件适配通用
    loading: "Chargement...",
    please_wait: "Veuillez patienter",
    processing_request: "Traitement de votre demande",
    success: "Succès",
    failed: "Échec",
    error: "Erreur",
    warning: "Avertissement",
    info: "Information",
    completed: "Terminé",
    pending: "En attente",
    cancelled: "Annulé",
    expired: "Expiré",
    timeout: "Délai dépassé",

    // 通用操作
    cancel: "Annuler",
    close: "Fermer",
    save: "Enregistrer",
    submit: "Soumettre",
    delete: "Supprimer",
    edit: "Modifier",
    add: "Ajouter",
    remove: "Retirer",
    search: "Rechercher",
    filter: "Filtrer",
    sort: "Trier",
    refresh: "Actualiser",
    retry: "Réessayer",
    back: "Retour",
    next: "Suivant",
    previous: "Précédent",
    continue: "Continuer",
    finish: "Terminer",
    skip: "Ignorer",

    // 通用提示
    required_field: "Ce champ est obligatoire",
    invalid_input: "Saisie invalide",
    please_select: "Veuillez sélectionner",
    please_enter: "Veuillez saisir",
    no_data: "Aucune donnée disponible",
    no_results: "Aucun résultat trouvé",
    operation_success: "Opération réussie",
    operation_failed: "Échec de l'opération",
    save_success: "Enregistré avec succès",
    save_failed: "Échec de l'enregistrement",
    delete_success: "Supprimé avec succès",
    delete_failed: "Échec de la suppression",
    update_success: "Mis à jour avec succès",
    update_failed: "Échec de la mise à jour",

    // 确认对话框
    confirm_delete: "Voulez-vous vraiment supprimer ?",
    confirm_cancel: "Voulez-vous vraiment annuler ?",
    confirm_submit: "Voulez-vous vraiment soumettre ?",
    cannot_undo: "Cette action ne peut pas être annulée",

    // 时间相关
    today: "Aujourd'hui",
    yesterday: "Hier",
    tomorrow: "Demain",
    this_week: "Cette semaine",
    this_month: "Ce mois-ci",
    last_week: "Semaine dernière",
    last_month: "Mois dernier",

    // 数量单位
    total: "Total",
    subtotal: "Sous-total",
    amount: "Montant",
    quantity: "Quantité",
    price: "Prix",
    discount: "Remise",
    tax: "Taxe",
    fee: "Frais",

    // 网络相关
    network_error: "Erreur réseau",
    connection_failed: "Échec de la connexion",
    request_timeout: "Délai de requête dépassé",
    server_error: "Erreur serveur",
    please_check_network: "Veuillez vérifier votre connexion réseau",

    // 表单验证
    too_short: "Trop court",
    too_long: "Trop long",
    invalid_format: "Format invalide",
    must_be_number: "Doit être un nombre",
    must_be_positive: "Doit être positif",
    out_of_range: "Hors limites",

    // 文件操作
    upload: "Télécharger",
    download: "Télécharger",
    file: "Fichier",
    image: "Image",
    document: "Document",
    attachment: "Pièce jointe",
    select_file: "Sélectionner un fichier",
    file_too_large: "Le fichier est trop volumineux",
    invalid_file_type: "Type de fichier invalide",
    upload_success: "Téléchargement réussi",
    upload_failed: "Échec du téléchargement",

    // 分页
    page: "Page",
    per_page: "Par page",
    first_page: "Première page",
    last_page: "Dernière page",
    showing: "Affichage de",
    of: "sur",
    items: "éléments",

    // 状态标签
    active: "Actif",
    inactive: "Inactif",
    enabled: "Activé",
    disabled: "Désactivé",
    online: "En ligne",
    offline: "Hors ligne",
    available: "Disponible",
    unavailable: "Indisponible",
    in_stock: "En stock",
    out_of_stock: "Rupture de stock",

    // 通知消息
    notification: "Notification",
    message: "Message",
    alert: "Alerte",
    reminder: "Rappel",
    new_message: "Nouveau message",
    no_notifications: "Aucune notification",
    mark_as_read: "Marquer comme lu",
    mark_all_read: "Tout marquer comme lu",

    // 权限相关
    permission_denied: "Permission refusée",
    access_denied: "Accès refusé",
    unauthorized: "Non autorisé",
    forbidden: "Interdit",
    not_found: "Non trouvé",
    page_not_found: "Page non trouvée",

    // 数据操作
    view: "Voir",
    view_details: "Voir les détails",
    show_more: "Voir plus",
    show_less: "Voir moins",
    expand: "Développer",
    collapse: "Réduire",
    select_all: "Tout sélectionner",
    deselect_all: "Tout désélectionner",
    clear: "Effacer",
    reset: "Réinitialiser",
    apply: "Appliquer",

    // 导出导入
    export: "Exporter",
    import: "Importer",
    export_csv: "Exporter en CSV",
    export_excel: "Exporter en Excel",
    export_pdf: "Exporter en PDF",
    print: "Imprimer",

    // 其他常用
    yes: "Oui",
    no: "Non",
    ok: "OK",
    done: "Terminé",
    all: "Tous",
    none: "Aucun",
    other: "Autre",
    optional: "Facultatif",
    required: "Obligatoire",
    default: "Par défaut",
    custom: "Personnalisé",
    auto: "Automatique",
    manual: "Manuel"
  }
}
