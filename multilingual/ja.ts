export default {
  checkout: {
    // 左侧面板
    payment: "お支払い:",
    convert_into: "通貨換算",
    security_info: "お支払いはSSL暗号化で保護されています",
    order_no: "注文番号",
    powered_by: "Powered by",
    terms: "利用規約",
    privacy: "プライバシー",

    // 支付方式
    payment_methods: "お支払い方法",

    // 银行卡信息
    bank_card_info: "カード情報",
    card_number: "カード番号",
    cvv: "セキュリティコード",
    cvv_tip: "セキュリティコードは、Visa、MasterCard、JCBカードの裏面にある3桁の数字です。",
    what: "詳細",

    // 账单地址
    billing_address: "請求先住所",
    first_name: "名",
    last_name: "姓",
    country_or_region: "国/地域",
    street: "住所",
    city_town: "市区町村",
    state_province: "都道府県",
    zip_code: "郵便番号",
    email: "メールアドレス",
    phone: "電話番号",

    // USDT支付
    network: "ネットワーク",
    qr_code: "QRコード",
    payment_completed: "お支払い完了",
    usdt_notice_1: "このアドレスへはTRC20経由でのみUSDTを送金してください。間違ったネットワークに送金されたコインは永久に失われる可能性があります。",
    usdt_notice_2: "ブロックチェーン上での送金後、数分の遅延が発生する場合があります。",
    usdt_notice_3: "30分以内に{amount} USDTを指定アドレスに送金してください",

    // SEPA/银行转账
    bank_details_title: "以下の銀行情報を使用して送金を行ってください",
    receiving_account: "受取口座",
    additional_info: "追加情報",
    sepa_notice_1: "送金者名がKYC認証済みの名前と一致することを確認してください。",
    sepa_notice_2: "送金手数料は送金者負担となります。注文は実際に受け取った金額に基づいて確認されます。",
    sepa_notice_3: "送金は通常0〜3営業日以内に完了します。",

    // 银行转账
    payment_account: "支払い口座",
    bank_name: "銀行名",
    bank_account_number: "銀行口座番号",
    name: "名前",
    transferred: "送金済み",
    bank_transfer_notice: "お支払い口座を使用して受取口座に送金してください。プラットフォームは自動的に送金を行いません。",

    // PER Transfer
    per_transfer_info: "PER送金情報",
    identification_type: "身分証明書の種類",
    id_number: "ID番号",

    // 按钮
    make_payment: "支払う",
    processing: "処理中...",

    // 提示信息
    payment_notice: "為替レートにより、明細書の金額が実際の価格と若干異なる場合があります。",
    copy_success: "コピーしました",

    // 验证错误
    first_name_empty: "名を入力してください",
    last_name_empty: "姓を入力してください",
    first_name_invalid: "名に数字や@記号を含めることはできません",
    last_name_invalid: "姓に数字や@記号を含めることはできません",
    email_empty: "メールアドレスを入力してください",
    email_invalid: "有効なメールアドレスを入力してください",
    phone_empty: "電話番号を入力してください",
    id_type_empty: "身分証明書の種類を選択してください",
    id_number_empty: "ID番号を入力してください",
    bank_name_required: "銀行名を入力してください。",
    bank_account_required: "銀行口座番号を入力してください。",
    name_required: "名前を入力してください。",
    verification_required: "先に認証を完了してください。",
    payment_failed: "お支払いに失敗しました。再度お試しください",
    payment_processing_failed: "お支払い処理に失敗しました",
    google_pay_loading: "Google Payを読み込み中です。しばらくしてから再度お試しください",

    // 结果页面
    payment_successful: "お支払い完了",
    payment_failed_result: "お支払い失敗",
    payment_processing: "お支払い処理中...",
    confirm: "確認",
    transaction_completed: "取引完了",
    transaction_failed: "取引失敗",
    transaction_processing: "取引処理中",
    not_paid_in_time: "指定時間内にお支払いが完了しませんでした",
    transaction_confirm_time: "取引は3分以内に確認される予定です",
    view_on_browser: "ブラウザで表示",
    link_expired: "申し訳ございません、このリンクは既に使用されています",

    // 错误页面
    return: "戻る",

    // 银行转账页面
    basic_information: "基本情報",
    bank_country: "銀行所在国",
    bank_account_currency: "口座通貨",
    swift_bic: "SWIFT/BIC",
    ssl_security: "お支払い情報は128ビットVeriSign SSLで安全に暗号化されます。",

    // SEPA 银行转账标签
    receiver_name: "受取人名",
    iban: "IBAN",
    bic: "BIC",
    reference: "振込依頼人番号",
    reference_tip: "（正しい振込依頼人番号を使用してください。間違った番号を使用すると送金が失敗します。）",

    // 支付方式名称
    pay_bank_card: "クレジットカード",
    pay_alipay: "Alipay",
    pay_unionpay: "銀聯カード",
    pay_wechat: "WeChat Pay",
    pay_usdt: "USDT",
    pay_pix: "PIX",
    pay_gcash: "GCash",
    pay_sepa: "SEPA",
    pay_bpi: "BPI",
    pay_truemoney: "TrueMoney",
    pay_rabbit_line: "Rabbit LINE Pay",
    pay_touch_n_go: "Touch n Go",
    pay_boost: "Boost",
    pay_dana: "DANA",
    pay_spei: "SPEI",
    pay_pse: "PSE",
    pay_per_transfer: "PER送金",
    pay_google_pay: "Google Pay",
    pay_cash_app: "Cash App",
    pay_apple_pay: "Apple Pay",
    pay_momo: "MoMo",
    pay_vietnam_banks: "ベトナム銀行",

    // 身份证类型
    id_type_cc: "身分証明書 (CC)",
    id_type_ce: "外国人登録証 (CE)",
    id_type_tin: "納税者番号 (TIN)",
    id_type_pas: "パスポート (PAS)",
    id_type_par: "出国証明書 (PAR)",
    id_type_lmi: "軍人身分証 (LMI)",

    // 卡片验证消息
    card_number_empty: "カード番号を入力してください",
    exp_date_empty: "有効期限を入力してください",
    cvv_empty: "セキュリティコードを入力してください",
    country_empty: "国を入力してください",
    street_empty: "住所を入力してください",
    city_empty: "市区町村を入力してください",
    state_empty: "都道府県を入力してください",
    zip_empty: "郵便番号を入力してください",
    invalid_exp_date: "有効期限が無効です",
    invalid_cvv_format: "セキュリティコードの形式が無効です",
    invalid_first_name_format: "名の形式が無効です",
    invalid_last_name_format: "姓の形式が無効です",
    invalid_address_format: "住所の形式が無効です",
    invalid_email_format: "メールアドレスの形式が無効です",
    invalid_phone_format: "電話番号は6〜15桁で入力してください",
    invalid_zip_format: "郵便番号の形式が無効です",
    invalid_city_format: "市区町村の形式が無効です",
    invalid_state_format: "都道府県の形式が無効です",

    // VnBankTransfer 组件
    bank_list: "銀行一覧",
    more_banks: "その他の銀行",
    collapse_list: "一覧を閉じる",
    virtual_account: "仮想口座",

    // 组件适配通用
    loading: "読み込み中...",
    please_wait: "お待ちください",
    processing_request: "リクエストを処理中",
    success: "成功",
    failed: "失敗",
    error: "エラー",
    warning: "警告",
    info: "情報",
    completed: "完了",
    pending: "保留中",
    cancelled: "キャンセル済み",
    expired: "期限切れ",
    timeout: "タイムアウト",

    // 通用操作
    cancel: "キャンセル",
    close: "閉じる",
    save: "保存",
    submit: "送信",
    delete: "削除",
    edit: "編集",
    add: "追加",
    remove: "削除",
    search: "検索",
    filter: "フィルター",
    sort: "並べ替え",
    refresh: "更新",
    retry: "再試行",
    back: "戻る",
    next: "次へ",
    previous: "前へ",
    continue: "続ける",
    finish: "完了",
    skip: "スキップ",

    // 通用提示
    required_field: "この項目は必須です",
    invalid_input: "入力が無効です",
    please_select: "選択してください",
    please_enter: "入力してください",
    no_data: "データがありません",
    no_results: "結果が見つかりません",
    operation_success: "操作が成功しました",
    operation_failed: "操作が失敗しました",
    save_success: "保存しました",
    save_failed: "保存に失敗しました",
    delete_success: "削除しました",
    delete_failed: "削除に失敗しました",
    update_success: "更新しました",
    update_failed: "更新に失敗しました",

    // 确认对话框
    confirm_delete: "削除してもよろしいですか？",
    confirm_cancel: "キャンセルしてもよろしいですか？",
    confirm_submit: "送信してもよろしいですか？",
    cannot_undo: "この操作は元に戻せません",

    // 时间相关
    today: "今日",
    yesterday: "昨日",
    tomorrow: "明日",
    this_week: "今週",
    this_month: "今月",
    last_week: "先週",
    last_month: "先月",

    // 数量单位
    total: "合計",
    subtotal: "小計",
    amount: "金額",
    quantity: "数量",
    price: "価格",
    discount: "割引",
    tax: "税",
    fee: "手数料",

    // 网络相关
    network_error: "ネットワークエラー",
    connection_failed: "接続に失敗しました",
    request_timeout: "リクエストがタイムアウトしました",
    server_error: "サーバーエラー",
    please_check_network: "ネットワーク接続を確認してください",

    // 表单验证
    too_short: "短すぎます",
    too_long: "長すぎます",
    invalid_format: "形式が無効です",
    must_be_number: "数字を入力してください",
    must_be_positive: "正の数を入力してください",
    out_of_range: "範囲外です",

    // 文件操作
    upload: "アップロード",
    download: "ダウンロード",
    file: "ファイル",
    image: "画像",
    document: "文書",
    attachment: "添付ファイル",
    select_file: "ファイルを選択",
    file_too_large: "ファイルが大きすぎます",
    invalid_file_type: "ファイル形式が無効です",
    upload_success: "アップロードしました",
    upload_failed: "アップロードに失敗しました",

    // 分页
    page: "ページ",
    per_page: "件/ページ",
    first_page: "最初のページ",
    last_page: "最後のページ",
    showing: "表示中",
    of: "/",
    items: "件",

    // 状态标签
    active: "有効",
    inactive: "無効",
    enabled: "有効",
    disabled: "無効",
    online: "オンライン",
    offline: "オフライン",
    available: "利用可能",
    unavailable: "利用不可",
    in_stock: "在庫あり",
    out_of_stock: "在庫なし",

    // 通知消息
    notification: "通知",
    message: "メッセージ",
    alert: "アラート",
    reminder: "リマインダー",
    new_message: "新着メッセージ",
    no_notifications: "通知はありません",
    mark_as_read: "既読にする",
    mark_all_read: "すべて既読にする",

    // 权限相关
    permission_denied: "権限がありません",
    access_denied: "アクセスが拒否されました",
    unauthorized: "認証されていません",
    forbidden: "禁止されています",
    not_found: "見つかりません",
    page_not_found: "ページが見つかりません",

    // 数据操作
    view: "表示",
    view_details: "詳細を表示",
    show_more: "もっと見る",
    show_less: "閉じる",
    expand: "展開",
    collapse: "折りたたむ",
    select_all: "すべて選択",
    deselect_all: "選択解除",
    clear: "クリア",
    reset: "リセット",
    apply: "適用",

    // 导出导入
    export: "エクスポート",
    import: "インポート",
    export_csv: "CSV出力",
    export_excel: "Excel出力",
    export_pdf: "PDF出力",
    print: "印刷",

    // 其他常用
    yes: "はい",
    no: "いいえ",
    ok: "OK",
    done: "完了",
    all: "すべて",
    none: "なし",
    other: "その他",
    optional: "任意",
    required: "必須",
    default: "デフォルト",
    custom: "カスタム",
    auto: "自動",
    manual: "手動"
  }
}
