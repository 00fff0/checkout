export default {
  checkout: {
    // 左侧面板
    payment: "Payment:",
    convert_into: "Convert into",
    security_info: "Your payment is secured with SSL encryption",
    order_no: "Order No.",
    powered_by: "Powered by",
    terms: "Terms",
    privacy: "Privacy",
    
    // 支付方式
    payment_methods: "Payment Methods",
    
    // 银行卡信息
    bank_card_info: "Bank Card Information",
    card_number: "Card Number",
    cvv: "CVV",
    cvv_tip: "This CVV is the last 3 digits on the back of your Visa, MasterCard or JCB card.",
    what: "What?",
    
    // 账单地址
    billing_address: "Billing Address",
    first_name: "First Name",
    last_name: "Last Name",
    country_or_region: "Country or region",
    street: "Street Address",
    city_town: "City/Town",
    state_province: "State/Province",
    zip_code: "Zip(Postal) Code",
    email: "Email",
    phone: "Phone",
    
    // USDT支付
    network: "Network",
    qr_code: "QR code",
    payment_completed: "Payment completed",
    usdt_notice_1: "Please only send USDT to this address through TRC20, as coins sent to the wrong network will likely be lost forever.",
    usdt_notice_2: "There may be a delay of several minutes after the transfer of funds on the blockchain.",
    usdt_notice_3: "Please transfer {amount} USDT to the address within 30 minutes",
    
    // SEPA/银行转账
    bank_details_title: "Use the bank details below to make the transfer",
    receiving_account: "Receiving Account",
    additional_info: "Additional Information",
    sepa_notice_1: "Ensure the sender's account name matches your verified KYC name.",
    sepa_notice_2: "Transfer fees are borne by the sender. Order will be confirmed based on actual received amount.",
    sepa_notice_3: "Transfers are expected to be completed in 0-3 business days.",
    
    // 银行转账
    payment_account: "Payment Account",
    bank_name: "Bank name",
    bank_account_number: "Bank account number",
    name: "Name",
    transferred: "Transferred",
    bank_transfer_notice: "Please use your payment account to transfer the money to the receiving account. Money will not be transferred automatically by the platform.",
    
    // PER Transfer
    per_transfer_info: "PER Transfer Information",
    identification_type: "Identification Type",
    id_number: "ID Number",
    
    // 按钮
    make_payment: "MAKE PAYMENT",
    processing: "Processing...",
    
    // 提示信息
    payment_notice: "Due to the foreign exchange rate, the amount displayed on your statement might be a little bit different from the real price.",
    copy_success: "Copy Success",
    
    // 验证错误
    first_name_empty: "First Name cannot be empty",
    last_name_empty: "Last Name cannot be empty",
    first_name_invalid: "First Name cannot contain numbers or @ symbol",
    last_name_invalid: "Last Name cannot contain numbers or @ symbol",
    email_empty: "Email cannot be empty",
    email_invalid: "Please enter a valid email address",
    phone_empty: "Phone cannot be empty",
    id_type_empty: "Please select an identification type",
    id_number_empty: "Identification cannot be empty",
    bank_name_required: "Please enter a Bank name.",
    bank_account_required: "Please enter a bank account number.",
    name_required: "Please enter a name.",
    verification_required: "Please complete the verification first.",
    payment_failed: "Payment submission failed, please try again",
    payment_processing_failed: "Payment processing failed",
    google_pay_loading: "Google Pay is still loading, please try again later",
    
    // 结果页面
    payment_successful: "Payment Successful",
    payment_failed_result: "Payment Failed",
    payment_processing: "Payment processing...",
    confirm: "Confirm",
    transaction_completed: "Transaction Completed",
    transaction_failed: "Transaction Failed",
    transaction_processing: "Transaction Processing",
    not_paid_in_time: "You have not paid within the specified time",
    transaction_confirm_time: "Transaction expected to be confirmed within 3 minutes",
    view_on_browser: "View on browser",
    link_expired: "Sorry, this link is used",
    
    // 错误页面
    return: "Return",
    
    // 银行转账页面
    basic_information: "Basic information",
    bank_country: "Bank country",
    bank_account_currency: "Bank account currency",
    swift_bic: "SWIFT/BIC",
    ssl_security: "Your payment details will be encrypted securely by 128bit VeriSign SSL.",
    
    // SEPA 银行转账标签
    receiver_name: "Receiver Name",
    iban: "IBAN",
    bic: "BIC",
    reference: "Reference",
    reference_tip: "(Please make sure to use the correct reference code to make transfer, otherwise the transfer will fail.)",
    
    // 支付方式名称
    pay_bank_card: "Bank Card",
    pay_alipay: "Alipay",
    pay_unionpay: "UnionPay",
    pay_wechat: "Wechat",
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
    pay_per_transfer: "PER Transfer",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "Vietnam Banks",
    
    // 身份证类型
    id_type_cc: "Identity Card (CC)",
    id_type_ce: "Foreigner's Identity Card (CE)",
    id_type_tin: "Tax Identification Number (TIN)",
    id_type_pas: "Passport (PAS)",
    id_type_par: "Departure Certificate (PAR)",
    id_type_lmi: "Military Officer's Card (LMI)",
    
    // 卡片验证消息
    card_number_empty: "Card number cannot be empty",
    exp_date_empty: "Expiration date cannot be empty",
    cvv_empty: "CVV cannot be empty",
    country_empty: "Country cannot be empty",
    street_empty: "Street cannot be empty",
    city_empty: "City cannot be empty",
    state_empty: "State cannot be empty",
    zip_empty: "Zip cannot be empty",
    invalid_exp_date: "Invalid expiry date",
    invalid_cvv_format: "Invalid CVV format",
    invalid_first_name_format: "Invalid first name format",
    invalid_last_name_format: "Invalid last name format",
    invalid_address_format: "Invalid address format",
    invalid_email_format: "Invalid email format",
    invalid_phone_format: "Phone number must be 6-15 digits",
    invalid_zip_format: "Invalid zip code format",
    invalid_city_format: "Invalid city format",
    invalid_state_format: "Invalid state/province format",
    
    // VnBankTransfer 组件
    bank_list: "Bank List",
    more_banks: "More Banks",
    collapse_list: "Collapse list",
    virtual_account: "Virtual Account",
    
    // 组件适配通用
    loading: "Loading...",
    please_wait: "Please wait",
    processing_request: "Processing your request",
    success: "Success",
    failed: "Failed",
    error: "Error",
    warning: "Warning",
    info: "Information",
    completed: "Completed",
    pending: "Pending",
    cancelled: "Cancelled",
    expired: "Expired",
    timeout: "Timeout",
    
    // 通用操作
    cancel: "Cancel",
    close: "Close",
    save: "Save",
    submit: "Submit",
    delete: "Delete",
    edit: "Edit",
    add: "Add",
    remove: "Remove",
    search: "Search",
    filter: "Filter",
    sort: "Sort",
    refresh: "Refresh",
    retry: "Retry",
    back: "Back",
    next: "Next",
    previous: "Previous",
    continue: "Continue",
    finish: "Finish",
    skip: "Skip",
    
    // 通用提示
    required_field: "This field is required",
    invalid_input: "Invalid input",
    please_select: "Please select",
    please_enter: "Please enter",
    no_data: "No data available",
    no_results: "No results found",
    operation_success: "Operation successful",
    operation_failed: "Operation failed",
    save_success: "Saved successfully",
    save_failed: "Save failed",
    delete_success: "Deleted successfully",
    delete_failed: "Delete failed",
    update_success: "Updated successfully",
    update_failed: "Update failed",
    
    // 确认对话框
    confirm_delete: "Are you sure you want to delete?",
    confirm_cancel: "Are you sure you want to cancel?",
    confirm_submit: "Are you sure you want to submit?",
    cannot_undo: "This action cannot be undone",
    
    // 时间相关
    today: "Today",
    yesterday: "Yesterday",
    tomorrow: "Tomorrow",
    this_week: "This week",
    this_month: "This month",
    last_week: "Last week",
    last_month: "Last month",
    
    // 数量单位
    total: "Total",
    subtotal: "Subtotal",
    amount: "Amount",
    quantity: "Quantity",
    price: "Price",
    discount: "Discount",
    tax: "Tax",
    fee: "Fee",
    
    // 网络相关
    network_error: "Network error",
    connection_failed: "Connection failed",
    request_timeout: "Request timeout",
    server_error: "Server error",
    please_check_network: "Please check your network connection",
    
    // 表单验证
    too_short: "Too short",
    too_long: "Too long",
    invalid_format: "Invalid format",
    must_be_number: "Must be a number",
    must_be_positive: "Must be positive",
    out_of_range: "Out of range",
    
    // 文件操作
    upload: "Upload",
    download: "Download",
    file: "File",
    image: "Image",
    document: "Document",
    attachment: "Attachment",
    select_file: "Select file",
    file_too_large: "File is too large",
    invalid_file_type: "Invalid file type",
    upload_success: "Upload successful",
    upload_failed: "Upload failed",
    
    // 分页
    page: "Page",
    per_page: "Per page",
    first_page: "First page",
    last_page: "Last page",
    showing: "Showing",
    of: "of",
    items: "items",
    
    // 状态标签
    active: "Active",
    inactive: "Inactive",
    enabled: "Enabled",
    disabled: "Disabled",
    online: "Online",
    offline: "Offline",
    available: "Available",
    unavailable: "Unavailable",
    in_stock: "In stock",
    out_of_stock: "Out of stock",
    
    // 通知消息
    notification: "Notification",
    message: "Message",
    alert: "Alert",
    reminder: "Reminder",
    new_message: "New message",
    no_notifications: "No notifications",
    mark_as_read: "Mark as read",
    mark_all_read: "Mark all as read",
    
    // 权限相关
    permission_denied: "Permission denied",
    access_denied: "Access denied",
    unauthorized: "Unauthorized",
    forbidden: "Forbidden",
    not_found: "Not found",
    page_not_found: "Page not found",
    
    // 数据操作
    view: "View",
    view_details: "View details",
    show_more: "Show more",
    show_less: "Show less",
    expand: "Expand",
    collapse: "Collapse",
    select_all: "Select all",
    deselect_all: "Deselect all",
    clear: "Clear",
    reset: "Reset",
    apply: "Apply",
    
    // 导出导入
    export: "Export",
    import: "Import",
    export_csv: "Export CSV",
    export_excel: "Export Excel",
    export_pdf: "Export PDF",
    print: "Print",
    
    // 其他常用
    yes: "Yes",
    no: "No",
    ok: "OK",
    done: "Done",
    all: "All",
    none: "None",
    other: "Other",
    optional: "Optional",
    required: "Required",
    default: "Default",
    custom: "Custom",
    auto: "Auto",
    manual: "Manual"
  }
}
