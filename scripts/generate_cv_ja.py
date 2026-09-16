
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image as RLImage, KeepTogether, PageBreak
)
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

pdfmetrics.registerFont(TTFont('NotoSansJP', '/root/.fonts/NotoSansJP.ttf'))
pdfmetrics.registerFont(TTFont('NotoSerifJP', '/root/.fonts/NotoSerifJP.ttf'))

PAGE_WIDTH, PAGE_HEIGHT = A4
MARGIN = 32
PRINTABLE_WIDTH = PAGE_WIDTH - 2 * MARGIN

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_number(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_number(self, page_count):
        self.saveState()
        self.setFont("NotoSansJP", 7.5)
        self.setFillColor(colors.HexColor("#666666"))
        if self._pageNumber > 1:
            self.drawString(MARGIN, PAGE_HEIGHT - 20, "履歴書 — NGUYEN VAN THANG (グエン・ヴァン・タン)")
            self.setStrokeColor(colors.HexColor("#cccccc"))
            self.setLineWidth(0.5)
            self.line(MARGIN, PAGE_HEIGHT - 22, PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 22)
        page_str = f"{self._pageNumber} / {page_count}"
        self.drawRightString(PAGE_WIDTH - MARGIN, 16, page_str)
        self.restoreState()

# Typography Styles
s_title = ParagraphStyle('DocTitle', fontName='NotoSerifJP', fontSize=16, leading=19, fontBold=True)
s_date = ParagraphStyle('DocDate', fontName='NotoSansJP', fontSize=7.5, leading=9, alignment=2)
s_sec_hdr = ParagraphStyle('SecHdr', fontName='NotoSerifJP', fontSize=9, leading=11, fontBold=True)

s_lbl = ParagraphStyle('Label', fontName='NotoSansJP', fontSize=6.5, leading=8, textColor=colors.HexColor("#444444"))
s_val = ParagraphStyle('Val', fontName='NotoSansJP', fontSize=7.5, leading=9.5)
s_name_kana = ParagraphStyle('NameKana', fontName='NotoSansJP', fontSize=6.5, leading=8, textColor=colors.HexColor("#444444"))
s_name_main = ParagraphStyle('NameMain', fontName='NotoSerifJP', fontSize=11, leading=13.5, fontBold=True)

s_th = ParagraphStyle('TH', fontName='NotoSansJP', fontSize=7.5, leading=9.5, alignment=1, fontBold=True)
s_td_date = ParagraphStyle('TDDate', fontName='NotoSansJP', fontSize=7.5, leading=9.5, alignment=1)
s_td = ParagraphStyle('TD', fontName='NotoSansJP', fontSize=7.2, leading=9.6)
s_end = ParagraphStyle('EndP', fontName='NotoSansJP', fontSize=7.2, leading=9.6, alignment=2)

story = []

# ==================== PAGE 1 ====================
# Header Row
hdr_data = [
    [Paragraph("履　歴　書", s_title), Paragraph("2026年09月16日現在", s_date)]
]
t_hdr = Table(hdr_data, colWidths=[200, PRINTABLE_WIDTH - 200])
t_hdr.setStyle(TableStyle([
    ('VALIGN', (0,0), (-1,-1), 'BOTTOM'),
    ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ('TOPPADDING', (0,0), (-1,-1), 0),
    ('LEFTPADDING', (0,0), (-1,-1), 0),
    ('RIGHTPADDING', (0,0), (-1,-1), 0),
]))
story.append(t_hdr)
story.append(Spacer(1, 3))

# Personal Info Box (TopCV Japanese Default format)
photo_path = '/root/portfolio/public/me.jpeg'
photo_img = RLImage(photo_path, width=60, height=80)

p_left_data = [
    [
        Paragraph("ふりがな", s_lbl),
        Paragraph("ぐえん・ゔぁん・たん", s_name_kana),
        Paragraph("性別", s_lbl),
        Paragraph("男", s_val)
    ],
    [
        Paragraph("氏名", s_lbl),
        Paragraph("グエン・ヴァン・タン", s_name_main),
        Paragraph("生年月日", s_lbl),
        Paragraph("2003年08月24日生 (満23歳)", s_val)
    ],
    [
        Paragraph("現住所", s_lbl),
        Paragraph("〒 ベトナム ハノイ市 カウゼイ区", s_val),
        Paragraph("電話", s_lbl),
        Paragraph("(+84) 916-627-917", s_val)
    ],
    [
        Paragraph("E-mail", s_lbl),
        Paragraph('<a href="mailto:maynguyen24.work@gmail.com"><font color="#0044aa">maynguyen24.work@gmail.com</font></a>', s_val),
        Paragraph("Web / SNS", s_lbl),
        Paragraph('<a href="https://cv.thangnguyen.io.vn"><font color="#0044aa">cv.thangnguyen.io.vn</font></a> | <a href="https://www.linkedin.com/in/thang-nguyen-143488256/"><font color="#0044aa">linkedin.com/in/thang-nguyen-143488256</font></a>', s_val)
    ]
]

t_personal_left = Table(p_left_data, colWidths=[40, 195, 40, 180])
t_personal_left.setStyle(TableStyle([
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#555555")),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('BACKGROUND', (0,0), (0,-1), colors.HexColor("#f8f8f8")),
    ('BACKGROUND', (2,0), (2,-1), colors.HexColor("#f8f8f8")),
    ('TOPPADDING', (0,0), (-1,-1), 2),
    ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ('LEFTPADDING', (0,0), (-1,-1), 3),
    ('RIGHTPADDING', (0,0), (-1,-1), 3),
]))

t_personal_full = Table([
    [t_personal_left, photo_img]
], colWidths=[455, PRINTABLE_WIDTH - 455])
t_personal_full.setStyle(TableStyle([
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#555555")),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('ALIGN', (1,0), (1,0), 'CENTER'),
    ('LEFTPADDING', (0,0), (-1,-1), 0),
    ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ('TOPPADDING', (0,0), (-1,-1), 0),
    ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ('TOPPADDING', (1,0), (1,0), 2),
    ('BOTTOMPADDING', (1,0), (1,0), 2),
]))
story.append(t_personal_full)
story.append(Spacer(1, 4))

# Academic Background (学歴)
t_edu = Table([
    [Paragraph("入学年月", s_th), Paragraph("卒業年月", s_th), Paragraph("学　歴（学校名・専攻名・学位・成績）", s_th)],
    [
        Paragraph("2021年09月", s_td_date),
        Paragraph("2025年07月", s_td_date),
        Paragraph("<b>ハノイ鉱業地質大学</b>（Hanoi University of Mining and Geology）<br/>情報学部 ソフトウェア工学専攻 卒業（GPA: 3.2 / 4.0）", s_td)
    ]
], colWidths=[58, 58, PRINTABLE_WIDTH - 116])
t_edu.setStyle(TableStyle([
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#555555")),
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#f0f0f0")),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('TOPPADDING', (0,0), (-1,-1), 2),
    ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ('LEFTPADDING', (0,0), (-1,-1), 3),
    ('RIGHTPADDING', (0,0), (-1,-1), 3),
]))
story.append(t_edu)
story.append(Spacer(1, 4))

# Work Experience Part 1 (JITS Innovation Labs)
jits_content = (
    "<b>JITS INNOVATION LABS</b>　|　役職：ミドルレベル フルスタックエンジニア（Mid-level Full-stack Developer）<br/>"
    "<font color='#555555'>事業内容：フィンテック・デジタルバンキング・電子ウォレットソリューション開発</font><br/>"
    
    "<b>■ プロジェクト 1：VSF VPAY E-wallet（Vingroup向け電子ウォレットシステム）</b><br/>"
    "<font color='#555555'>【技術スタック】Sails.js, MongoDB, Microservices</font><br/>"
    "・TechcombankおよびNAPASとの連携によるリアルタイム残高同期・銀行振込照合機能を実装。<br/>"
    "・電力・水道・通信事業者等との請求書支払い機能を冪等な取引処理・障害復旧機能とともに開発。<br/>"
    "・大量のeウォレットデータに対応した高度フィルタ・ページネーション・日付範囲クエリの取引履歴機能を開発。<br/>"
    "・MongoDB Aggregation Pipelineを活用して規制レポート・照合システムを最適化し、生成時間を大幅短縮。<br/>"
    "・ベトナム国家銀行規制に準拠したローカル決済手段等のベトナム固有機能でコアウォレット基盤を拡張。<br/><br/>"

    "<b>■ プロジェクト 2：Digital Wallet Core（電子ウォレット基盤・50,000+ MAU）</b><br/>"
    "<font color='#555555'>【技術スタック】Sails.js, MongoDB, Next.js, Golang, NestJS</font><br/>"
    "・月間50,000人以上のユーザー向けスケーラブルなサービスを構築・保守（納期より15%早期納品）。<br/>"
    "・本番金融システムにおいてMongoDB 6から8へのゼロダウンタイム移行を主導。<br/>"
    "・コアトランザクションロジックをGolangに移行し、同時トランザクション処理性能を45%向上。<br/>"
    "・銀行間送金、規制レポート、照合、請求書支払いなどのコアバンキング機能を開発。<br/>"
    "・金融取引向けのセキュアで高可用性（High-Availability）なバックエンドサービスを設計・最適化。<br/>"
    "・AngularJSからNext.jsへの移行に参加し、AI支援ツールを活用して開発効率と描画性能を向上。<br/>"
    "・Mocha & Chaiによる単体テストを実装し、80%以上のコードカバレッジを達成して保守性を確保。<br/><br/>"

    "<b>■ プロジェクト 3：BNF Digital Banking（デジタルバンキングシステム）</b><br/>"
    "<font color='#555555'>【技術スタック】Sails.js, MongoDB, Microservices, Kafka, Next.js</font><br/>"
    "・5名の開発チームをリードし、ジュニアエンジニアへのメンタリングを通じてコード品質と開発標準を向上。<br/>"
    "・T24コアバンキングシステムとの銀行間送金連携、トランザクションルーティング、照合処理を統合。<br/>"
    "・T24 Temenosコアバンキングシステムとのリアルタイム取引処理を開発・統合。<br/>"
    "・Kafkaを用いたイベント駆動型パイプラインを構築し、バンキングイベントの配信保証と冪等性を実現。<br/><br/>"

    "<b>■ プロジェクト 4：Fintech AI Context Engine（金融AIコンテキスト基盤）</b><br/>"
    "<font color='#555555'>【技術スタック】NestJS, Kafka, Microservice, PostgreSQL, Temporal, Grafana, Prometheus</font><br/>"
    "・電子取引プラットフォーム向けAIコンテキストエンジンを構築し、データ処理とオーケストレーションを提供。<br/>"
    "・T24コアバンキングとAIエンジン間のKafkaベースCDCストリーミングを実装し、ウォレット基盤と統合。<br/>"
    "・Temporalを使用してワークフローオーケストレーションと分散状態管理を担当、AI呼び出しSDKを統合。<br/>"
    "・GrafanaおよびPrometheusを使用してシステムメトリクス、可観測性、ダッシュボードを監視・運用。"
)

t_work_p1 = Table([
    [Paragraph("入社年月", s_th), Paragraph("退職年月", s_th), Paragraph("職　歴（会社名・役職・プロジェクト実績・担当業務）", s_th)],
    [
        Paragraph("2025年01月", s_td_date),
        Paragraph("現　在", s_td_date),
        Paragraph(jits_content, s_td)
    ]
], colWidths=[58, 58, PRINTABLE_WIDTH - 116])

t_work_p1.setStyle(TableStyle([
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#555555")),
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#f0f0f0")),
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('TOPPADDING', (0,0), (-1,-1), 2.5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
    ('LEFTPADDING', (0,0), (-1,-1), 3.5),
    ('RIGHTPADDING', (0,0), (-1,-1), 3.5),
]))
story.append(t_work_p1)

# PageBreak between Page 1 and Page 2
story.append(PageBreak())

# ==================== PAGE 2 ====================
# Work Experience Part 2 (NCC Asia)
ncc_content = (
    "<b>NCC ASIA</b>　|　役職：バックエンドエンジニア（Backend Developer）<br/>"
    "<font color='#555555'>事業内容：オフショアソフトウェア受託開発</font><br/>"

    "<b>■ プロジェクト：TRUDI（オーストラリア向け不動産CRMプラットフォーム）</b><br/>"
    "<font color='#555555'>【技術スタック】ASP.NET 8, PostgreSQL, Kafka, Redis, Angular, Express.js</font><br/>"
    "・Redisキャッシングを使用したCRMレポートサービスを設計・構築し、データベース負荷を30%削減。<br/>"
    "・AWS S3からMinioへのストレージ移行を主導し、クラウドストレージコストを20%削減。<br/>"
    "・クエリ最適化、インデックス戦略、パーティショニングによりPostgreSQLのレポート生成を高速化。<br/>"
    "・Kafkaベースのデータパイプラインを設計してサービス間のデータ同期を効率化、レイテンシを削減。<br/>"
    "・CRMワークフロー内で営業と顧客間の発着信通話を管理・追跡するため、VoIPサービスをバックエンド統合。"
)

t_work_p2 = Table([
    [Paragraph("入社年月", s_th), Paragraph("退職年月", s_th), Paragraph("職　歴（続き）", s_th)],
    [
        Paragraph("2022年11月", s_td_date),
        Paragraph("2024年12月", s_td_date),
        Paragraph(ncc_content, s_td)
    ],
    [
        Paragraph("", s_td_date),
        Paragraph("", s_td_date),
        Paragraph("現在に至る（以上）", s_end)
    ]
], colWidths=[58, 58, PRINTABLE_WIDTH - 116])

t_work_p2.setStyle(TableStyle([
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#555555")),
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#f0f0f0")),
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('TOPPADDING', (0,0), (-1,-1), 2.5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
    ('LEFTPADDING', (0,0), (-1,-1), 3.5),
    ('RIGHTPADDING', (0,0), (-1,-1), 3.5),
]))
story.append(t_work_p2)
story.append(Spacer(1, 4))

# Licenses & Certifications (免許・資格)
t_cert = Table([
    [Paragraph("取得年月", s_th), Paragraph("免許・資格・語学スコア", s_th)],
    [
        Paragraph("2026年07月", s_td_date),
        Paragraph("日本語能力試験（JLPT）N4 合格（スコア 126/180）／ N3基礎レベル相当", s_td)
    ],
    [
        Paragraph("2023年02月", s_td_date),
        Paragraph("TOEIC Listening & Reading 575点（英語：中級 - Intermediate、技術ドキュメント読解可能）", s_td)
    ]
], colWidths=[116, PRINTABLE_WIDTH - 116])
t_cert.setStyle(TableStyle([
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#555555")),
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#f0f0f0")),
    ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ('TOPPADDING', (0,0), (-1,-1), 2.5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
    ('LEFTPADDING', (0,0), (-1,-1), 3.5),
    ('RIGHTPADDING', (0,0), (-1,-1), 3.5),
]))
story.append(t_cert)
story.append(Spacer(1, 4))

# Skills Box
skill_content = (
    "<b>【プログラミング言語】</b> JavaScript, TypeScript, Golang<br/>"
    "<b>【フレームワーク & ライブラリ】</b> Node.js, NestJS, Next.js, Sails.js, ASP.NET Core, Express.js, Angular, React<br/>"
    "<b>【データベース】</b> PostgreSQL, MongoDB, Redis<br/>"
    "<b>【インフラ・ツール】</b> Docker, Kafka, Temporal, Grafana, Prometheus, AWS S3, Minio, GitLab, AI支援開発ツール（Claude, Cursor）<br/>"
    "<b>【コアバンキング連携】</b> T24 Temenos, NAPAS, Techcombank キャッシュイン・アウト, 銀行間送金・照合システム<br/>"
    "<b>【語学力】</b> 英語：中級（Intermediate、技術仕様書読解・英文チャット対応）／ 日本語：基礎N3レベル（JLPT N4合格、日常会話・開発コミュニケーション）"
)
t_skill = Table([
    [Paragraph("スキル・語学・得意分野", s_th)],
    [Paragraph(skill_content, s_td)]
], colWidths=[PRINTABLE_WIDTH])
t_skill.setStyle(TableStyle([
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#555555")),
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#f0f0f0")),
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('TOPPADDING', (0,0), (-1,-1), 2.5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
    ('LEFTPADDING', (0,0), (-1,-1), 4),
    ('RIGHTPADDING', (0,0), (-1,-1), 4),
]))
story.append(t_skill)
story.append(Spacer(1, 4))

# Self PR Box
pr_content = (
    "フィンテック分野において4年以上の開発実務経験を有するフルスタックエンジニアです。"
    "Node.js、Golang、マイクロサービスアーキテクチャを活用し、電子ウォレットやデジタルバンキングシステムの設計から運用まで一貫して携わってまいりました。<br/>"
    "ベトナム、タイ、オーストラリアの金融機関および大手企業クライアント向けに、T24 TemenosやNAPASをはじめとするコアバンキング連携、リアルタイム取引処理、ゼロダウンタイムでのデータ移行、高可用性サービスの構築実績があります。<br/>"
    "また、小規模チーム（5名）のリーダーとして若手エンジニアの育成・コード品質向上にも貢献しました。"
    "技術の探求心が高く、AIツールや最新のフレームワークを積極的に開発プロセスへ取り入れ、高品質かつスピーディーな成果物を提供することに誇りを持っています。"
)
t_pr = Table([
    [Paragraph("志望の動機・自己PR・職務要約", s_th)],
    [Paragraph(pr_content, s_td)]
], colWidths=[PRINTABLE_WIDTH])
t_pr.setStyle(TableStyle([
    ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#555555")),
    ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#f0f0f0")),
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('TOPPADDING', (0,0), (-1,-1), 3),
    ('BOTTOMPADDING', (0,0), (-1,-1), 3),
    ('LEFTPADDING', (0,0), (-1,-1), 4),
    ('RIGHTPADDING', (0,0), (-1,-1), 4),
]))
story.append(t_pr)

output_pdf = "/root/portfolio/public/cv/CV_NguyenVanThang_SE_ja.pdf"
doc = SimpleDocTemplate(
    output_pdf,
    pagesize=A4,
    leftMargin=MARGIN,
    rightMargin=MARGIN,
    topMargin=MARGIN,
    bottomMargin=MARGIN
)

doc.build(story, canvasmaker=NumberedCanvas)
print("Successfully generated Japanese CV PDF to:", output_pdf)
