import { Check } from "lucide-react"
import { ExpandAll } from "./expand-all"
import { type TimelineItem, sources, Em, SectionHeading, SourceList, Row, SumChip, WallCard, WordsSection, TimelineSection } from "./parts"

const timeline: TimelineItem[] = [
  { amount: "106万円", edge: "の条件", label: "勤め先の社会保険の収入の条件は2026年10月1日になくなりました", kind: "insurance", href: "#social-insurance" },
  { amount: "119万円", edge: "を超える", label: "住民税がかかり始める（目安）", kind: "self-tax", href: "#resident-tax" },
  { amount: "130万円", edge: "以上", label: "家族の健康保険の扶養から外れる", kind: "insurance", href: "#health-insurance" },
  { amount: "136万円", edge: "を超える", label: "家族の税金の扶養から外れる（19〜22歳の子は、親の所得税の控除が159万円まで変わりません）", kind: "family", href: "#family-tax" },
  { amount: "150万円", edge: "以上", label: "家族の健康保険の扶養から外れる（19〜22歳の子。配偶者を除く）", kind: "insurance", href: "#health-insurance" },
  { amount: "159万円", edge: "を超える", label: "親の所得税の控除が減り始める（19〜22歳）", kind: "family", href: "#age-19-22" },
  { amount: "178万円", edge: "を超える", label: "所得税がかかり始める", kind: "self-tax", href: "#income-tax" },
  { amount: "197万円", edge: "を超える", label: "親の所得税の控除がなくなる（19〜22歳）", kind: "family", href: "#age-19-22" },
]


// 1つ目のタブ：ひとりで働く人・親の扶養に入っている人
export function SinglePanel() {
  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="text-foreground/80">
          「年収の壁」は収入が一定の金額を超えると、税金や社会保険料がかかり始めたり、家族の扶養から外れたりする境目のことです。このページでは、<Em>2027年の収入にあてはまる金額</Em>を中心にまとめます。掛け持ちで働く人が迷いやすい「収入を合算するのか、勤め先ごとに見るのか」も書きます。
        </p>
        <p className="rounded-sm border border-border bg-white px-4 py-3 text-sm text-foreground/80">
          金額は、<Em>収入が給与だけで、あなたが養っている家族がいない場合の目安</Em>です。フリーランスや業務委託の収入がある人は、数え方が変わるところがあります。このページは一般的な説明なので、自分の場合どうなるかはページの最後の相談先で確認してください。
        </p>
      </div>

      {/* 金額が知りたくて来る人が多いので、早見図を、言葉の説明より前に置く（2026/11/17、UI再レビューの指摘） */}
      <TimelineSection id="timeline-heading" items={timeline}>
        税金は1月から12月までの収入で見て、健康保険の扶養はこれからの1年間の収入の見込みで見ます。また、<Em>勤め先の社会保険に入ると、130万円未満でも家族の健康保険の扶養から外れます。</Em>
      </TimelineSection>

      <WordsSection id="words-heading" />

      <ExpandAll />

      <WallCard
        id="resident-tax"
        en="Resident Tax"
        kind="self-tax"
        amount="約119万円"
        title="住民税がかかり始める（目安）"
        before="2026年の収入も、目安は同じ119万円です（2027年度に払う住民税）。"
        sourceItems={[sources.chuoResident, sources.chuoHikazei, sources.nta1175, sources.yokohamaShinkoku, sources.mofTaikou, sources.egovChihouzei]}
      >
        <Row label="だれに関係？">収入があるすべての人</Row>
        <Row label="どうなる？">
          東京23区などで、あなたが養っている家族がいなければ、2027年の給与が<Em>約119万円以下で住民税がかかりません。</Em>この住民税は2028年度に払うものです。
        </Row>
        <Row label="学生の人">
          <Em>2027年の給与が163万円以下なら、勤労学生控除で住民税が少なくなります。</Em>勤め先に出す扶養控除等申告書の勤労学生の欄に書くと、控除を受けられます。申告書に書かなかったときや、年末調整を受けなかったときも、確定申告や住民税の申告で受けられます。対象は大学や高校、一定の専修学校などの学生です。
        </Row>
        <Row label="気をつけること">
          金額は<Em>お住まいの市区町村や家族構成で変わります。</Em>正確な金額はお住まいの市区町村で確認してください。2028年1月1日の時点で18歳未満の人には別の基準があり、2027年の合計所得が135万円以下（給与だけなら約209万円以下）なら住民税がかかりません。
        </Row>
      </WallCard>

      <WallCard
        id="health-insurance"
        en="Health Insurance"
        kind="insurance"
        amount={<>130万円<span className="mt-1 block text-lg md:text-xl">19〜22歳は150万円</span></>}
        title="家族の健康保険の扶養から外れる"
        sourceItems={[sources.nenkinDependent, sources.nenkin19to22, sources.nenkinAgeTiming, sources.nenkinContract, sources.egovKokuho, sources.egovKokuhoKisoku, sources.mhlwKabe]}
      >
        <Row label="だれに関係？">
          親や配偶者が勤め先の健康保険に入っていて、その扶養に入っている人。家族が国民健康保険のときは、扶養の仕組みがないので、この壁は関係ありません。
        </Row>
        <Row label="どうなる？">
          これからの1年間の収入の見込みが<Em>130万円以上になると、扶養から外れます。</Em>月の目安は108,333円以下です。家族と一緒に住んでいる場合は、あなたの収入が家族の収入の半分未満であることも条件です。<Em>離れて暮らしている場合は、家族からの仕送りの額より収入が少ないことも条件です。</Em>外れたあとは、<Em>勤め先の社会保険か国民健康保険に入り、保険料がかかります。</Em>国民健康保険に入るときは、扶養から外れた日から14日以内に市区町村へ届け出ます。届け出と保険料の納付は、世帯主がします。配偶者の扶養に入っていた人が勤め先の社会保険に入らない場合は、国民年金の保険料も自分で払うことになります。
        </Row>
        <Row label="外れるとき">扶養から外れるときは、家族が家族の勤め先を通して届け出ます。</Row>
        <Row label="19〜22歳の人">
          2025年10月から、<Em>150万円未満なら扶養に入れる</Em>ようになりました（配偶者として扶養に入っている人は除きます）。19〜22歳かどうかはその年の12月31日時点の年齢で見ます。月の目安は12万5,000円未満です（150万円を12で割った額）。
        </Row>
        <Row label="130万円未満でも外れるとき">
          週20時間以上などの条件で勤め先の社会保険に入ると、<Em>年収が130万円未満でも、家族の健康保険の扶養から外れます。</Em>
        </Row>
        <Row label="収入の見込みの判定（2026年4月から）">
          収入が給与だけの人について、家族の健康保険は労働契約に書かれた賃金をもとに収入の見込みを判定できるようになりました。契約に書かれていない残業代は、ふつうの範囲なら、この見込みに入りません。ただし、シフト制で労働時間が契約に書かれていない場合や、契約期間が1年未満の場合などは、この方法を使えません。
        </Row>
        <Row label="一時的に増えたとき">
          残業などで一時的に収入が増えたときは、勤め先の証明があれば、扶養のままでいられる場合があります（原則として連続2回まで）。
        </Row>
        <Row label="フリーランスの収入">フリーランスや業務委託の収入は、売上から経費を引いた額で見ます。</Row>
        <Row label="掛け持ちのとき">
          <SumChip mode="sum" /> 収入は合算して見るのが基本です。通勤手当を含めるかなどの細かい扱いは、家族が加入している健康保険に確認してください。
        </Row>
      </WallCard>

      {/* 国民年金は健康保険の扶養と別の話なので、健康保険のカードから分けた（カードが長く、探しにくかったため） */}
      <div id="national-pension" className="scroll-mt-8 rounded-sm border border-ink bg-white p-5 shadow-flat md:p-7">
        <h3 className="font-heading text-lg font-bold text-foreground md:text-xl">20歳以上で、国民年金の保険料がかかる人</h3>
        <p className="mt-3 text-foreground/80">
          20歳以上60歳未満の人は勤め先の厚生年金に入っていなければ、家族の扶養に入っていても、国民年金の保険料がかかります。保険料がかからない第3号は、厚生年金に入っている配偶者の扶養に入っている人だけです。<Em>学生は年度ごとに申請すると、保険料の納付を猶予してもらえます</Em>（学生納付特例。本人の前年の所得に条件があります）。学生ではない人は前年の所得が少ないときに、免除（世帯主や配偶者の所得も見ます）や、50歳未満なら納付猶予を申請できます。免除や猶予を受けた期間は<Em>10年以内に追納しないと、将来の年金が減ります。</Em>申請が遅れると、障害基礎年金を受けられない場合があります。
        </p>
        <div className="mt-5">
          <SourceList items={[sources.nenkinGakusei, sources.nenkinMenjo, sources.egovKokuminNenkin]} />
        </div>
      </div>

      <WallCard
        id="family-tax"
        en="Family Tax"
        kind="family"
        amount="136万円"
        title="家族の税金の扶養から外れる"
        before="2026年の収入も同じ136万円です。"
        sourceItems={[sources.ntaKaisei2026, sources.nta1180]}
      >
        <Row label="だれに関係？">親や配偶者に、税金の上で養われている人</Row>
        <Row label="どうなる？">
          <Em>給与が136万円以下なら、親は扶養控除、配偶者は配偶者控除を受けられます。</Em>この壁で変わるのは、<Em>あなたの税金ではなく、家族の税金</Em>です。配偶者の場合は、136万円を超えても、収入に応じて減っていく「配偶者特別控除」があります。<Em>19〜22歳の子の場合、親の所得税の控除は136万円を超えても159万円まで変わりません</Em>（下の19〜22歳の説明を見てください）。
        </Row>
        <Row label="手続き">
          子が新しく扶養の対象になったときは、親が勤め先に「扶養控除等申告書」を出します。配偶者の場合は、年末調整で「配偶者控除等申告書」を出します。
        </Row>
        <Row label="掛け持ちのとき">
          <SumChip mode="sum" /> すべての収入を合算します。
        </Row>
      </WallCard>

      <WallCard
        id="age-19-22"
        en="Age 19–22"
        kind="family"
        amount={<><span className="inline-block max-w-full">159万円<span className="mx-2 text-2xl md:text-3xl">と</span></span><span className="inline-block max-w-full">197万円</span></>}
        title="19〜22歳の人と、親の控除"
        before="2026年の収入も同じ金額です。"
        sourceItems={[sources.nta1177, sources.ntaKaisei2026, sources.ntaQa2026]}
      >
        <Row label="だれに関係？">親に養われている19〜22歳の人</Row>
        <Row label="どうなる？">
          <Em>親の所得税では、子の給与が159万円以下なら、親は満額の控除を受けられます。</Em>159万円を超えると控除は段階的に減り、<Em>197万円を超えると親の所得税の控除はなくなります。</Em>年齢はその年の12月31日時点で見ます。住民税では、金額と区切りが違います。
        </Row>
        <Row label="手続き">
          子の給与が136万円を超えると、親の控除は、扶養控除から特定親族特別控除に変わります。年末調整でこの控除を受けるには、親が勤め先に「給与所得者の特定親族特別控除申告書」を出します。あなたは、その年の収入の見込みを早めに親に伝えてください。
        </Row>
      </WallCard>

      <WallCard
        id="income-tax"
        en="Income Tax"
        kind="self-tax"
        amount="178万円"
        title="所得税がかかり始める"
        before="2026年の収入も同じ178万円です。2028年以降の金額は、これからの税制改正で変わることがあります。"
        sourceItems={[sources.ntaKaisei2026, sources.mofFinance, sources.ntaQa2026, sources.ntaZeigaku2027]}
      >
        <Row label="だれに関係？">収入があるすべての人</Row>
        <Row label="どうなる？">
          2027年の収入は、<Em>給与が178万円以下なら所得税がかかりません。</Em>
        </Row>
        <Row label="いつから？">
          2027年の収入全体に、この金額があてはまります。毎月の給与から引かれる所得税は2027年1月から新しい表で計算しますが、178万円までの分がすべて入っているわけではありません。<Em>年収が178万円以下でも所得税が引かれることがあり、扶養控除等申告書を出したメインの勤め先で引かれすぎた分は、年末調整で精算されます。</Em>年末調整を受けない人（扶養控除等申告書を出していない人や、年の途中で仕事を辞めて、そのあと勤めていない人など）や、メイン以外の勤め先で引かれすぎた分は、確定申告をすると戻ります。
        </Row>
        <Row label="掛け持ちのとき">
          <SumChip mode="sum" /> すべての勤め先の収入を合算します。
        </Row>
      </WallCard>

      <WallCard
        id="social-insurance"
        en="Social Insurance"
        kind="insurance"
        amount={<><s className="text-foreground/50">106万円</s><span className="ml-3 align-middle text-base text-foreground md:text-lg">なくなりました</span><span className="mt-1 block text-lg md:text-xl">週20時間以上などで加入</span></>}
        title="勤め先の社会保険に入る条件"
        sourceItems={[sources.nenkinWage, sources.mhlwPart, sources.nenkinTanjikan, sources.nenkinQaKakudai, sources.nenkinMulti, sources.egovKoyou, sources.mhlwKoyouQa]}
      >
        <Row label="何が変わった？">
          以前は条件の一つが「月8.8万円（年収で約106万円）以上」でした。この条件は<Em>2026年10月1日になくなりました。</Em>
        </Row>
        <Row label="今の条件">
          <span className="block">次の4つにすべてあてはまると、勤め先の社会保険に入ります。<Em>年収は条件に入っていません。</Em></span>
          <ul className="mt-3 space-y-2">
            {[
              "契約で決まった週の労働時間が20時間以上",
              "2か月を超えて働く見込みがある",
              "学生ではない（休学中・定時制・通信制の人は対象）",
              "勤め先の会社で、厚生年金に入っている人（フルタイムの人と、その4分の3以上働く人で数えます）が51人以上（2027年10月からは36人以上）",
            ].map((c) => (
              <li key={c} className="flex items-start gap-2">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-red" aria-hidden="true" />
                <span className="text-foreground">{c}</span>
              </li>
            ))}
          </ul>
          <span className="mt-3 block">
            人数の条件に届かない会社でも、労使の合意で申し出て、対象になっている会社があります。国や自治体の職場は、人数にかかわらず対象です。厚生年金に入っている人が36〜50人の会社で働く人は、ほかの3つの条件を満たすと、2027年10月から勤め先の社会保険に入り、家族の健康保険の扶養から外れます。人数の条件はそのあとも段階的に下がり（2029年10月に21人以上、2032年10月に11人以上）、2035年10月に人数の条件はなくなります。契約で決まった労働時間が週20時間未満の人も、加入することがあります。残業などで実際の労働時間が2か月続けて週20時間以上になり、その後も続く見込みのときは、ほかの3つの条件を満たしていれば3か月目の初日から加入します。
          </span>
        </Row>
        <Row label="4分の3以上働く人">
          週の労働時間と月の労働日数が、同じ職場のフルタイムの人の4分の3以上なら、<Em>会社の人数に関係なく入ります。</Em>学生でも入ります。ただし、個人経営のお店などでは入らない場合もあります。
        </Row>
        <Row label="入ると変わること">
          <Em>勤め先の社会保険に入ると、家族の健康保険の扶養から外れます。</Em>
        </Row>
        <Row label="掛け持ちのとき">
          <SumChip mode="each" /> 加入するかどうかは、勤め先ごとに判定します。2か所の労働時間を足して、週20時間以上かどうかを見ることはしません。2か所とも条件を満たしたときは、2か所で加入することになった日から10日以内に、本人が届け出をして、2か所の給与を合わせた額で保険料が決まります。詳しくは勤め先や年金事務所に確認してください。
        </Row>
        <Row label="雇用保険">雇用保険は週20時間以上で、31日以上働く見込みがあると入ります。昼間の学生は原則として入りません。2か所で働く人は原則として主な1か所で入ります。</Row>
      </WallCard>

      <section aria-labelledby="multi-heading" className="space-y-5">
        <SectionHeading id="multi-heading" en="Multiple Jobs">
          <span className="inline-block">掛け持ちで</span>
          <span className="inline-block">働く人が</span>
          <span className="inline-block">気をつけること</span>
        </SectionHeading>
        {/* 文字を大きくしても枠からはみ出さないよう、列の幅を固定し、セルの中で折り返す */}
        <div className="rounded-sm border border-ink bg-white">
          <table className="w-full table-fixed text-left text-sm">
            <thead className="bg-foreground/5 text-foreground">
              <tr>
                <th scope="col" className="w-[45%] px-3 py-3 font-bold wrap-anywhere sm:px-4">壁</th>
                <th scope="col" className="px-3 py-3 font-bold wrap-anywhere sm:px-4">収入の数え方</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-foreground">
              {[
                { name: "所得税・住民税", mode: "sum" as const },
                { name: "家族の税金の扶養", mode: "sum" as const },
                { name: "家族の健康保険の扶養", mode: "sum" as const, note: "基本" },
                { name: "勤め先の社会保険への加入", mode: "each" as const },
              ].map((r) => (
                <tr key={r.name}>
                  <th scope="row" className="px-3 py-3 font-medium wrap-anywhere sm:px-4">{r.name}</th>
                  <td className="px-3 py-3 wrap-anywhere sm:px-4">
                    <SumChip mode={r.mode} />
                    {r.note && <span className="ml-1 text-foreground/70">（{r.note}）</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-sm border border-ink bg-white p-5 shadow-flat md:p-7">
          {/* 2つ目のタブからリンクしている（#tax-return） */}
          <h3 id="tax-return" className="scroll-mt-8 font-heading text-lg font-bold text-foreground md:text-xl">確定申告が必要になるとき</h3>
          <p className="mt-3 text-foreground/80">
            <Em>扶養控除等申告書を出せるのは、メインの勤め先1か所だけです。</Em>メイン以外の勤め先の給与はふつう年末調整されません。<Em>次の合計が20万円を超えると、確定申告が必要です（払いすぎた税金が戻るだけの人は、申告の義務はありません）。</Em>給与の合計が少ないときなど、必要ない場合もあります。
          </p>
          {/* 折れるときは記号の前で折り、記号が次の項目と同じ行の頭に来るようにする */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-bold text-foreground">
            <span className="max-w-full rounded-sm border border-ink px-3 py-2 wrap-anywhere">年末調整されなかった給与</span>
            <span className="flex max-w-full items-center gap-2">
              <span aria-hidden="true">＋</span>
              <span className="min-w-0 rounded-sm border border-ink px-3 py-2 wrap-anywhere">給与以外の所得</span>
            </span>
            <span className="flex max-w-full items-center gap-2">
              <span aria-hidden="true">＞</span>
              <span className="rounded-sm bg-red px-3 py-2 text-white">20万円</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-foreground/80">
            給与以外の所得は売上から経費を引いた額です。メイン以外の勤め先では、給与が少なくても所得税が引かれ、<Em>引かれすぎた分は確定申告で戻ることがあります。</Em>所得税の確定申告が要らない場合でも、住民税の申告が必要なことがあるので、お住まいの市区町村で確認してください。
          </p>
          <div className="mt-5">
            <SourceList items={[sources.nta1900, sources.nta2520, sources.yokohamaShinkoku]} />
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-heading" className="space-y-5">
        <SectionHeading id="contact-heading" en="Contact">わからないときの相談先</SectionHeading>
        <p className="text-foreground/80">このページは一般的な説明です。<Em>自分の場合どうなるかは次の窓口に相談してください。</Em></p>
        <dl className="grid gap-3 sm:grid-cols-2">
          {[
            { topic: "所得税", place: "税務署" },
            { topic: "住民税", place: "お住まいの市区町村" },
            { topic: "勤め先の社会保険・雇用保険", place: "勤め先" },
            { topic: "健康保険の扶養", place: "家族の勤め先（家族が協会けんぽに入っているときは年金事務所）" },
            { topic: "国民健康保険・国民年金", place: "お住まいの市区町村" },
          ].map((c) => (
            <div key={c.topic} className="rounded-sm border border-border bg-white px-4 py-3 sm:last:odd:col-span-2">
              <dt className="text-sm font-bold text-foreground">{c.topic}</dt>
              <dd className="mt-1 text-foreground/80">{c.place}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-foreground/70">
          金額と制度は、国税庁・財務省・厚生労働省・日本年金機構の公表資料と法令（住民税は市区町村の公表資料）をもとに、2027年1月1日時点でまとめています。
        </p>
      </section>
    </div>
  )
}
