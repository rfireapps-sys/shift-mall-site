import type { Metadata } from "next"
import { LegalLayout, LegalSection } from "@/components/legal-layout"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: `プライバシーポリシー | ${siteConfig.appName}`,
  description: `${siteConfig.appName}のプライバシーポリシー`,
}

// 本文は、運営者から受け取った正式な文面（shift-mall-legal.pdf、プライバシーポリシーは2026年12月27日版）。
// 文言を勝手に変えないこと。変更するときは運営者に確認する。
// 2026/10/5: 運営者の指示で、サイトの用語にそろえて「仮想」を「空想」に統一した。
const externalServices = [
  {
    name: "Google AdMob(Google LLC)",
    sent: "広告ID(広告識別子)、IPアドレス、端末・アプリの情報",
    purpose:
      "広告の表示と、その効果の測定。iPhoneでは、広告IDを使ってよいかをアプリ内で確認し、許可されない場合は広告IDを使いません",
  },
  {
    name: "Firebase Crashlytics(Google LLC)",
    sent: "アプリが異常終了したときの動作の記録、端末・アプリの情報、アプリごとの識別情報",
    purpose: "不具合の調査と修正",
  },
  {
    name: "Firebase Remote Config(Google LLC)",
    sent: "設定の取得に必要な、アプリごとの識別情報と端末・アプリの情報",
    purpose: "機能のオン・オフなどの配信設定の取得",
  },
  {
    name: "GitHub(GitHub, Inc.)",
    sent: "通信に必要なIPアドレスなど",
    purpose: "商品情報・お知らせの取得",
  },
  {
    name: "お客様が欲しい物に登録する商品ページのサイトと、商品画像の配信元",
    sent: "商品ページや画像のURL、IPアドレス、通信に使うアプリやプログラムの名称など、通信に必要な情報",
    purpose: "商品の名前・価格・画像の読み取りと、画像の表示",
    when: "「ページから読み取る」を押したときと、商品の画像を表示するとき。どちらも、転送された場合は、転送先にも送信されます。画像は、商品ページとは別の事業者のサーバーから読み込まれることがあります",
    note: "送信先は、お客様が入力したURLと、そのページの内容によって決まります。この通信は、お使いの端末と送信先のサイトとの間で直接行われ、運営者のサーバーを経由しません。",
  },
]

export default function PrivacyPage() {
  return (
    <LegalLayout title="プライバシーポリシー" updatedAt="2026年12月27日">
      <p className="text-muted-foreground">運営者: {siteConfig.tradeName}</p>

      <LegalSection heading="1. 運営者">
        <p>
          本アプリ「{siteConfig.appName}」は、{siteConfig.tradeName}(以下「運営者」)が提供します。本ポリシーは、本アプリでの情報の取り扱いを定めるものです。
        </p>
      </LegalSection>

      <LegalSection heading="2. アプリに入力する情報">
        <p>
          勤務・収入の設定、カレンダーの記録、メモ、お届け先、購入履歴、欲しい物など、アプリに入力した内容は、お使いの端末の中に保存します。運営者のサーバーには送信しません。欲しい物に入力した商品ページのURLは、3.に記載の場合に、そのサイトへ送信されます。お届け先はアプリ内の演出にだけ使い、実際の配送は行いません。
        </p>
      </LegalSection>

      <LegalSection heading="3. 外部サービスに送信される情報">
        <p>
          本アプリは次の外部サービスを利用しており、その範囲で端末の情報が各社に送信されます。アプリに入力した勤務・収入・お届け先の内容は含まれません。
        </p>
        <ul className="space-y-4">
          {externalServices.map((s) => (
            <li key={s.name}>
              <p className="font-bold text-foreground">・{s.name}</p>
              <p className="pl-4">送信される情報: {s.sent}</p>
              <p className="pl-4">目的: {s.purpose}</p>
              {"when" in s && <p className="pl-4">送信されるとき: {s.when}</p>}
              {"note" in s && <p className="pl-4">{s.note}</p>}
            </li>
          ))}
        </ul>
        <p>各社・各サイトでの取り扱いは、それぞれのプライバシーポリシーをご確認ください。</p>
      </LegalSection>

      <LegalSection heading="4. 利用目的">
        <p>
          アプリに入力した内容は、総収入の見込み・カレンダー表示・空想通販の表示と、欲しい物の商品ページの読み取り・表示にだけ使います。外部サービスに送信される情報の目的は、3.に記載のとおりです。
        </p>
      </LegalSection>

      <LegalSection heading="5. 第三者への提供">
        <p>
          アプリに入力した内容を、運営者が第三者に販売・提供することはありません。ただし、欲しい物に入力した商品ページのURLは、お客様の操作により、お使いの端末から3.のサイトへ直接送信されます。3.の外部サービスへの送信、12.の掲載、法令に基づく場合を除き、運営者が受け取った情報を第三者に提供することもありません。
        </p>
      </LegalSection>

      <LegalSection heading="6. 端末のバックアップ">
        <p>
          お使いの端末でバックアップ機能(Googleの自動バックアップ、iCloudバックアップなど)が有効な場合、アプリに入力した内容(勤務・収入の設定、カレンダーの記録、メモ、お届け先、購入履歴、欲しい物、パスコードのハッシュ値(パスコードそのものではありませんが、4桁のため、手に入れた人が元の番号を割り出せる可能性があります。ほかのサービスや端末の暗証番号とは別の番号にしてください)など)が、お客様ご自身のGoogleアカウントまたはiCloudにバックアップされることがあります。機種変更の際に内容が引き継がれるのはこのためです。運営者がバックアップの内容を受け取ることはありません。バックアップの対象から外したい場合は、端末の設定で本アプリのバックアップをオフにしてください。
        </p>
      </LegalSection>

      <LegalSection heading="7. 広告の設定">
        <p>
          端末の設定から、広告IDのリセットや、興味・関心に基づく広告の無効化ができます。iPhoneでは、「設定」→「プライバシーとセキュリティ」→「トラッキング」から、本アプリへの許可をいつでも変更できます。
        </p>
      </LegalSection>

      <LegalSection heading="8. データの削除">
        <p>
          アプリをアンインストールすると、端末内のデータを削除できます。設定画面の「カレンダーデータをリセット」で削除されるのは、カレンダーの記録(勤務の記録とメモなど)だけです。カレンダーの日付の画面で入力した単発の収入と、歩合・契約ごとの受け取った金額は残ります。働き方・収入の設定、財布、購入履歴、お届け先、欲しい物なども残ります。端末のバックアップとしてGoogleアカウントまたはiCloudに保存された内容は、それぞれの設定から削除してください。
        </p>
      </LegalSection>

      <LegalSection heading="9. お問い合わせ">
        <p>
          ご質問・ご意見・ご要望は、運営者の公式LINEで受け付けます。設定画面の「フィードバックを送る」から開けます(
          <a
            href={siteConfig.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            {siteConfig.lineUrl}
          </a>
          )。
        </p>
        <p>
          LINEでご連絡いただいた場合、運営者はLINEの表示名とメッセージの内容を受け取ります。これらは、お問い合わせへの対応、ご本人の確認、対応の記録・管理にだけ使います(12.の場合を除きます)。対応が終わったあと、運営者が管理できる範囲の記録は不要になり次第削除します(LINE社のサーバーに残る分は、運営者では削除できません)。LINEでの情報の取り扱いは、LINEのプライバシーポリシーをご確認ください。
        </p>
        <p>
          運営者は、アプリに入力された内容を保有していないため、それらの開示・訂正・削除のご請求には応じられません。端末内のデータは、8.の方法でご自身で削除できます。
        </p>
        <p>
          LINEで受け取った情報については、ご本人からのご請求に応じて、開示・訂正・削除に対応します。請求は公式LINEで受け付け、手数料はいただきません。ご本人であることは、LINE上のやり取りで確認します。
        </p>
      </LegalSection>

      <LegalSection heading="10. 本ポリシーの変更">
        <p>
          運営者は、必要に応じて本ポリシーを変更することがあります。変更後の内容は、アプリ内および公式サイトに掲載した時点から効力を生じます。
        </p>
      </LegalSection>

      <LegalSection heading="11. 公式サイトのアクセス解析">
        <p>
          公式サイト(https://shift-mall.com)では、アクセス状況を把握して改善に役立てるため、Cloudflare, Inc.のWeb Analyticsを利用しています。閲覧したページ、参照元、国や地域、ブラウザや端末の種類などの統計情報が、Cloudflare社で収集・集計されます。このアクセス解析ではCookieを使用せず、個々の訪問者を追跡・特定する情報は取得しません(Cloudflare社の説明による)。取り扱いの詳細は、Cloudflare社のプライバシーポリシーをご確認ください。
        </p>
      </LegalSection>

      <LegalSection heading="12. 事前登録キャンペーンのニックネーム掲載">
        <p>
          事前登録キャンペーンに参加するため、公式LINEでニックネームを送っていただいた場合、運営者はそのニックネームを、公式サイトのスペシャルサンクスのページ(https://shift-mall.com/special-thanks)に掲載します。LINEの表示名は掲載しません。本名など、個人が特定できる名前は送らないでください。
        </p>
        <p>受け取ったニックネームは、掲載と、その確認・記録にだけ使います。</p>
        <p>
          掲載は、いつまでも続くことをお約束するものではありません。運営者の判断で、予告なく掲載を終了したり、ニックネームを削除したりすることがあります。
        </p>
        <p>
          掲載をやめたいときは、公式LINEでお知らせください。公式サイトから削除します。ただし、検索エンジンなどにすでに残った分は、運営者では削除できないことがあります。
        </p>
      </LegalSection>

      <LegalSection heading="13. 販売ページへのリンクとアフィリエイト">
        <p>
          購入履歴の「販売ページを見る」から開くページへのリンクには、アフィリエイト(成果報酬型広告)のリンクが含まれることがあります。そのリンクを経由して商品やサービスが購入された場合、運営者が、販売事業者または広告の仲介事業者から報酬を受け取ることがあります。お客様が欲しい物に登録したURLは、運営者がアフィリエイトのリンクに置き換えることはなく、そのまま開きます。
        </p>
        <p>
          リンクを開くと、そのリンクのURLがリンク先のサイトに送られます。それ以外に、アプリに入力した内容がリンク先に送られることはありません。リンク先のサイトでの情報の取り扱いは、各サイトのプライバシーポリシーをご確認ください。
        </p>
      </LegalSection>

      <LegalSection heading="14. 公式サイトの広告">
        <p>
          公式サイトでは、Google LLCの広告配信サービス「Google AdSense」を利用します。Googleなどの第三者配信事業者は、Cookieを使い、お客様がこのサイトや他のサイトに過去にアクセスした情報をもとに広告を配信します。このとき、閲覧したページのURL、IPアドレス、Cookieの識別子、ブラウザや端末の情報などが、お使いのブラウザからGoogleなどに送信されます。
        </p>
        <p>
          パーソナライズされた広告は、
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Googleの広告設定
          </a>
          で無効にできます。第三者配信事業者のCookieは、
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            aboutads.info
          </a>
          でも無効にできます。Googleでの情報の取り扱いは、
          <a
            href="https://policies.google.com/technologies/partner-sites?hl=ja"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Googleの説明ページ
          </a>
          をご確認ください。
        </p>
        <p>
          また、Google以外の第三者配信事業者や広告ネットワークの広告が、サイトに表示されることがあります。主な事業者とそのプライバシーポリシーは、
          <a
            href="https://support.google.com/adsense/answer/9012903?hl=ja"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Googleの広告技術パートナーの一覧
          </a>
          で確認できます。
        </p>
      </LegalSection>

      <LegalSection heading="15. Web版(ブラウザで使う版)">
        <p>
          ブラウザで使うWeb版には、次の違いがあります。上の内容と異なる点は、この項の内容になります。
        </p>
        <p>
          ・広告を表示せず、Google AdMob、Firebase Crashlytics、Firebase Remote Configは使いません。広告IDも使いません。
        </p>
        <p>
          ・画面の表示に使う部品を読み込むため、Google LLCのサーバー(gstatic.com)に、IPアドレスなど通信に必要な情報が送られます。アプリを配信するサーバーにも、同様の情報が送られます。
        </p>
        <p>
          ・欲しい物の商品ページは読み取りません。画像のURLを入力した場合は、ブラウザが画像の配信元から読み込みます。
        </p>
        <p>
          ・アプリに入力した内容は、お使いのブラウザの中に保存します。2.の端末の中に保存する場合と同じく、運営者のサーバーには送信しません。6.の端末のバックアップの対象になるとは限りません。
        </p>
        <p>
          ・ブラウザの設定でこのサイトのデータを削除すると、入力した内容は削除されます。長く使わない間に、ブラウザが自動で削除することもあります。削除された内容は元に戻せないため、必要に応じて、アプリのバックアップをご利用ください。
        </p>
      </LegalSection>
    </LegalLayout>
  )
}
