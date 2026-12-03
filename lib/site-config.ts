// 差し替え用のプレースホルダー。ここを書き換えるだけで全ページに反映されます。

// リリース予定時期（siteConfig.releaseTiming と、検索の説明文で使う）
const releaseTiming = "2026年12月"

export const siteConfig = {
  // 屋号
  tradeName: "プロメテウスドライバー",
  // アプリ名
  appName: "シフトモール",
  // タグライン（企業理念）
  // 表記ルール: 前半「じぶんのしあわせ」はひらがな、後半「自分で決められる」は漢字
  taglineLine1: "じぶんのしあわせを、",
  taglineLine2: "自分で決められるように。",
  // 検索エンジン・OGP用のプレーンテキスト版タグライン
  tagline: "じぶんのしあわせを、自分で決められるように。",
  // 検索結果・SNSに出るトップページのtitle / description
  seoTitle: "シフトモール | 総収入の見込みと空想通販のアプリ",
  seoDescription:
    `複数の仕事を合わせた収入の見込みと、空想の買い物体験ができるアプリ「シフトモール」の公式サイト。${releaseTiming}にAndroid版の検証版を公開予定。事前登録はLINEで受け付けています。`,
  // 配信開始後の検索の説明文（isReleased のときに使う）
  seoDescriptionReleased:
    `複数の仕事を合わせた収入の見込みと、空想の買い物体験ができるアプリ「シフトモール」の公式サイト。${releaseTiming}にAndroid版の検証版を公開しました。`,
  // 世界観セクション（理念の背景にある問題意識）
  philosophyBody:
    "他人に流されず、自分だけの幸せを、自分で見つけられるように。",
  // 理念の下に置くビジョン（目指す世界）
  visionBody: "誰もが幸せになれる世界を創る",
  // サブコピー
  subCopy:
    "複数の仕事を合わせた収入の見込みと、\n空想の買い物体験ができるアプリ",
  // 「シフトモールとは？」セクション
  whatIsShiftMall:
    "総収入の見込みと空想通販が使えるサービスです。",
  // 「シフトモールとは？」セクションの詳細説明
  whatIsShiftMallDetail:
    "日々の勤務を入力すると、締日に空想のお金がアプリ内のお財布に入金されます。そのお金で好きなものを買えますが、実際のお金は使われず、商品も届きません。もし本当に欲しいと思ったら、アプリ内から買いに行けます。\n\n空想の買い物体験を経て、本当に欲しいものを見つけましょう。",
  // サポートメール
  supportEmail: "support@shift-mall.com",
  // ストアのURL（未定なら "#"）。URLを入れると、アプリ入手のボタンがLINEからそのストアに切り替わる。
  playUrl: "#",
  // LINE公式アカウント 友だち追加URL
  lineUrl: "https://line.me/R/ti/p/@589mmvmv",
  // X（旧Twitter）公式アカウント
  xUrl: "https://x.com/shiftmall_jp",
  // リリース予定時期
  releaseTiming,
  // 無料・登録不要・データの保存先（Hero・使い方の注記で使う。v2でクラウドバックアップ等を入れるときは見直す）
  freeNote: "無料で使えます（広告が表示されます）",
  noSignupNote: "アカウント登録は不要です",
  localDataNote: "入力した内容は、お使いの端末の中にだけ保存されます。",
  // 「シフトモールとは？」で、対象を働き方で限定しないことを示す一文
  whoCanUse: "副業や掛け持ちで働く人に向けたアプリです。もちろん、1つの仕事だけの方もお使いいただけます。",
  // 「こんなとき」の注記（実際の利用者の声に見えないようにする）
  useScenesNote: "※ 利用場面のイメージです。実際の利用者の声ではありません。",
  // 「こんなとき」：使う場面（利用者の言葉で。順番は、操作の順＝勤務登録が最初）
  useScenes: [
    {
      title: "私の働き方でも、使えるんだ",
      body: "副業など、本業以外の収入があっても、複数の働き方を登録して、一括管理できます。",
    },
    {
      title: "バイト代が入る日が、少し楽しみになる",
      body: "勤務を入れておくと、締日に空想のお金が入金されます。",
    },
    {
      title: "気になるものを、とりあえず買えちゃう",
      body: "空想のお金なので、実際のお金を気にせず買えます。",
    },
  ],
  // ヘッダーナビの項目（クリックでページ内スクロール）
  navItems: [
    { label: "サービス", href: "#what" },
    { label: "使い方", href: "#how-it-works" },
    { label: "理念", href: "#philosophy" },
    { label: "ストーリー", href: "#story" },
    { label: "お知らせ", href: "#news" },
    { label: "アプリ入手", href: "#preregister" },
  ],
  // 配信開始後に、お知らせ欄の「予定」の項目と置き換えるお知らせ（isReleased のときに使う）
  releasedNewsItem: { date: "2026.12", tag: "お知らせ", body: "Android版の検証版の配信を開始しました。" },
  // お知らせ欄（新しい情報が増えたら先頭に追加する）
  newsItems: [
    { date: "2026.12", tag: "お知らせ", body: "iPhone版（App Store）の公開は、当面見合わせます。まずはAndroid版の公開を進めます。楽しみにしてくださっていた方には、申し訳ありません。" },
    { date: "2026.12", tag: "予定", body: "Android版の検証版を公開する予定です。" },
    { date: "2026.10", tag: "お知らせ", body: "公式LINEアカウントで事前登録の受付を開始しました。" },
    { date: "2026.10", tag: "お知らせ", body: "X（旧Twitter）で発信を始めました。" },
  ],
  // 4ステップ
  steps: [
    { title: "カレンダーに勤務時間を入力する", body: "働いた時間を入れます。" },
    { title: "締日に空想のお金が入金される", body: "締日になると、勤務時間から計算した収入の見込みが、空想のお金としてお財布に入金されます。" },
    { title: "空想のお金で買い物する", body: "入金された空想のお金で、通販を楽しめます。" },
    { title: "本当に欲しいものを見つける", body: "あなたが本当に欲しいものを見つけましょう。" },
  ],
} as const

// ストアのURLが入っていれば、そのストアで配信中とみなす（未定は "#"）。
export const isOnStore = (url: string) => url !== "#"

// ストアのURLが入ったら、配信中とみなす（iPhone版は当面見合わせのため、Google Playだけ。2026/12/3）。
// Hero・ヘッダー・FAB・事前登録セクション・アプリ入手・お知らせ・検索の説明文・OGP画像が、配信開始後の表示に切り替わる。
export const isReleased = isOnStore(siteConfig.playUrl)

// 配信状況の一言（アプリ入手の見出しと、PCのFABのカードで使う）。
export const releaseLabel = isReleased ? "Androidで配信中" : "Androidで配信予定"
