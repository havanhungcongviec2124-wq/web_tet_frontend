import { useEffect, useState, type FormEvent, type ReactNode } from 'react'

const photo = '/so-le-tet.webp'
const video = '/gioi-thieu.mp4'
const prayers = ['Giao thừa ngoài trời', 'Giao thừa trong nhà', 'Gia tiên mùng Một Tết', 'Lễ hóa vàng', 'Rằm tháng Giêng', 'Gia tiên ngày mùng Một', 'Gia tiên ngày Rằm', 'Ngày giỗ', 'Thần Tài, Thổ Địa', 'Tết Đoan Ngọ', 'Rằm tháng Bảy', 'Lễ Phật tại chùa', 'Lễ Đức Ông', 'Cầu an cho gia đình']
const nav = [['#san-pham', 'Sản phẩm'], ['#bo-so', 'Bộ 14 bài khấn'], ['#huong-dan', 'Hướng dẫn'], ['#faq', 'Câu hỏi thường gặp']]
const features = [
  ['book', 'Trọn bộ 14 bài văn khấn', 'Từ Giao thừa đến các dịp lễ trong năm.'],
  ['leaf', 'Giấy dày, chữ in rõ', 'Dễ đọc, dễ giữ gìn và trang trọng khi dâng lễ.'],
  ['truck', 'Giao hàng toàn quốc', 'Gửi bộ sớ đến tận nhà trên toàn quốc.'],
  ['shield', 'Thanh toán khi nhận hàng', 'Đặt hàng theo hình thức COD, không cần trả trước.'],
]
const paths: Record<string, ReactNode> = {
  spark: <><path d="M12 1c0 6-5 8-9 11 4 2 9 5 9 11 0-6 5-9 9-11-4-3-9-5-9-11Z"/><path d="M12 6v12M7 12h10"/></>,
  bag: <><path d="M5 7h14l2 14H3L5 7Z"/><path d="M9 9V5a3 3 0 0 1 6 0v4"/></>,
  arrow: <path d="M3 12h17m-6-6 6 6-6 6"/>,
  play: <path d="m9 5 11 7-11 7V5Z"/>,
  book: <><path d="M12 6v15M12 6C9 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Z"/></>,
  leaf: <><path d="M20 3C9 3 4 7 4 14a6 6 0 0 0 6 6c7 0 10-6 10-17ZM3 22l12-12"/></>,
  truck: <><path d="M1 4h14v13H1zm14 5h4l4 4v4h-8"/><circle cx="6" cy="18" r="2.5" fill="currentColor"/><circle cx="18" cy="18" r="2.5" fill="currentColor"/></>,
  shield: <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-10 2 2 4-4"/>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  close: <path d="m5 5 14 14M19 5 5 19"/>,
  grid: <path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>,
  chart: <path d="M3 3v18h18M7 16v-4m5 4V8m5 8V5"/>,
  user: <><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></>,
  tag: <path d="m3 3 9 0 9 9-9 9-9-9Zm4 4h.01"/>,
}
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}
const money = (x: number) => `${new Intl.NumberFormat('vi-VN').format(x)}₫`
const wrap = 'mx-auto w-full max-w-[1320px] px-5 sm:px-9 lg:px-14'
const field = 'min-h-11 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm'
const darkBtn = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-pine px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#244a39] disabled:cursor-not-allowed disabled:opacity-60'
const goldBtn = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-gilt px-5 py-2.5 text-sm font-bold text-pine hover:bg-[#f2cf8d]'
const outlineBtn = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line px-4 py-2 text-sm font-semibold hover:bg-cream'
const label = 'text-sm font-semibold uppercase tracking-[.16em] text-brass'
const initialProduct = { id: 1, name: 'Bộ Sớ Lễ Tết 2027', description: 'Trọn bộ 14 bài văn khấn được tuyển chọn cho dịp Tết và các nghi lễ trong năm. Giấy dày, chữ in rõ, trình bày trang trọng để gìn giữ nếp nhà.', price: 149000, old: 199000, image: photo, video }
const initialPricing = { two: 135000, three: 125000, shipping: 25000, free: 3, promo: 'Ưu đãi Tết 2027', active: true }
const initialContent = {
  banner: 'TẾT ĐINH MÙI 2027',
  intro: 'Gìn giữ nét đẹp thờ cúng ngày Tết cùng 14 bài văn khấn được tuyển chọn và trình bày trang trọng, dễ đọc cho mọi thế hệ.',
  guide: 'Chuẩn bị lễ vật và chọn bài khấn phù hợp.|Đặt sớ trang trọng trên bàn lễ.|Mở sớ và đọc chậm rãi, rõ ràng.',
  faq: 'Bộ sớ có dùng được ngoài dịp Tết không?|Có. Bộ sớ có các bài dùng ngày Rằm, mùng Một, ngày giỗ và nhiều dịp trong năm.\nTôi thanh toán như thế nào?|Bạn có thể chọn thanh toán khi nhận hàng (COD).\nKhi nào đơn được miễn phí vận chuyển?|Mức miễn phí hiển thị tại bảng giá và khi tính tổng đơn.',
  policy: 'Giao hàng toàn quốc. Phí vận chuyển áp dụng theo số lượng và được hiển thị trước khi đặt hàng.',
  reviews: '',
}
type Product = typeof initialProduct
type Pricing = typeof initialPricing
type Content = typeof initialContent
const statuses = ['Chờ xác nhận', 'Đã xác nhận', 'Đang giao', 'Hoàn tất', 'Đã hủy']
type Order = { id: string; name: string; phone: string; address: string; note: string; product: string; qty: number; total: number; status: string; date: string }
type Account = { email: string; role: string; password?: string }
function quote(qty: number, product: Product, pricing: Pricing) {
  const unit = pricing.active ? qty >= 3 ? pricing.three : qty === 2 ? pricing.two : product.price : product.price
  const shipping = qty >= pricing.free ? 0 : pricing.shipping
  return { unit, shipping, total: unit * qty + shipping }
}
function Brand() {
  return <a href="/" aria-label="An Sắc – Trang chủ" className="inline-flex min-h-11 shrink-0 items-center gap-2.5"><span className="grid size-9 place-items-center rounded-full border border-current"><Icon name="spark" size={21}/></span><span className="font-display text-[25px] font-bold leading-none tracking-[.07em]">AN SẮC</span></a>
}
function Picture({ src, className = '', eager = false }: { src: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <div className={`relative isolate overflow-hidden bg-[#21392d] ${className}`}>
    <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-gilt"><Icon name="spark" size={40}/><span className="font-display text-2xl">Bộ Sớ Lễ Tết</span></div>
    {src && !failed && <img src={src} onError={() => setFailed(true)} alt="Hộp sớ xanh viền vàng và các tờ văn khấn trên nền lụa đỏ" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} width="1280" height="960" className="relative size-full object-cover"/>}
  </div>
}
function SectionTitle({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return <div className="mx-auto max-w-2xl text-center"><p className={label}>{kicker}</p><h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-pine sm:text-[42px]">{title}</h2>{children && <p className="mt-4 text-base leading-7 text-muted">{children}</p>}</div>
}
function Label({ text, children }: { text: string; children: ReactNode }) {
  return <label className="grid gap-1.5 text-sm font-semibold">{text}{children}</label>
}
function Store({ products, pricing, content, onOrder }: { products: Product[]; pricing: Pricing; content: Content; onOrder: (order: Order) => void }) {
  const main = products[0]
  const [menu, setMenu] = useState(false)
  const [qty, setQty] = useState(1)
  const [selected, setSelected] = useState<number>()
  const [confirmation, setConfirmation] = useState('')
  const product = products.find(p => p.id === selected) ?? main
  const amount = product && quote(qty, product, pricing)
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!product || !amount) return
    const form = new FormData(e.currentTarget)
    const val = (key: string) => String(form.get(key) ?? '').trim()
    const id = `AS-${crypto.randomUUID().slice(0, 8).toUpperCase()}`
    onOrder({ id, name: val('name'), phone: val('phone'), address: val('address'), note: val('note'), product: product.name, qty, total: amount.total, status: statuses[0], date: new Date().toISOString() })
    setConfirmation(id)
    e.currentTarget.reset()
  }
  return <>
    <div className="bg-pine px-4 py-2.5 text-center text-sm font-medium text-[#f3dbad]">✦ <span className="mx-1">{pricing.active ? pricing.promo : 'Bộ Sớ Lễ Tết 2027'}</span> <span className="mx-1">·</span> Miễn phí vận chuyển từ {pricing.free} bộ</div>
    <header className="sticky top-0 z-20 border-b border-line bg-cream">
      <div className={`${wrap} flex min-h-[74px] items-center justify-between gap-4 text-pine`}>
        <Brand/>
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-7 lg:flex">{nav.map(([href, title]) => <a key={href} className="inline-flex min-h-11 items-center text-sm font-medium hover:text-brass" href={href}>{title}</a>)}</nav>
        <div className="flex items-center gap-2"><a className={`${darkBtn} hidden sm:inline-flex`} href="#dat-hang"><Icon name="bag" size={17}/> Đặt hàng</a><button type="button" aria-label={menu ? 'Đóng menu' : 'Mở menu'} aria-expanded={menu} onClick={() => setMenu(!menu)} className="grid size-11 place-items-center lg:hidden"><Icon name={menu ? 'close' : 'menu'}/></button></div>
      </div>
      {menu && <nav aria-label="Điều hướng di động" className={`${wrap} grid border-t border-line pb-4 lg:hidden`}>{[...nav, ['#dat-hang', 'Đặt hàng']].map(([href, title]) => <a key={href} href={href} onClick={() => setMenu(false)} className="flex min-h-11 items-center font-medium">{title}</a>)}</nav>}
    </header>
    <main>
      <section id="san-pham" className="relative isolate bg-[#10281f] text-white">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_75%,#1b392b,transparent_57%)]"/>
        <div className={`${wrap} grid items-center gap-8 py-11 sm:py-14 md:grid-cols-[.9fr_1.1fr] lg:gap-12 lg:py-[58px]`}>
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#836b43] bg-[#22392a] px-3.5 py-2 text-sm font-semibold tracking-[.1em] text-gilt"><Icon name="spark" size={16}/>{content.banner}</p>
            <h1 className="font-display text-[clamp(2.4rem,5.1vw,4.8rem)] font-semibold leading-[1.13] tracking-[-.045em] text-paper">{main?.id === 1 && main.name === initialProduct.name ? <>Bộ Sớ Lễ Tết<br/><span className="font-medium italic text-gilt">2027</span></> : main?.name || 'Bộ Sớ Lễ Tết'}</h1>
            <div className="mt-5 flex items-center gap-3"><span className="h-px w-8 shrink-0 bg-gilt"/><p className="font-display text-lg font-medium text-[#f4d39a] sm:text-xl">14 bài văn khấn trọn vẹn nếp nhà</p></div>
            <p className="mt-4 max-w-[440px] text-sm leading-7 text-[#e0e8de] sm:text-base">{content.intro}</p>
            {main && <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-sm text-[#e0e8de]">Chỉ từ</span><strong className="text-[26px] text-gilt">{money(Math.min(...[1, 2, 3].map(n => quote(n, main, pricing).unit)))}</strong>
              {pricing.active && main.old > main.price && <del className="text-sm text-[#d0dbd1]">{money(main.old)}</del>}<span className="text-sm text-[#e0e8de]">/ bộ</span>
            </div>}
            <div className="mt-6 flex flex-wrap gap-3"><a href="#dat-hang" className={goldBtn}><Icon name="bag" size={17}/> Đặt hàng ngay <Icon name="arrow" size={17}/></a><a href="#video" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-[#698070] px-4 text-sm font-semibold hover:bg-[#254438]"><Icon name="play" size={17}/> Xem video</a></div>
          </div>
          <div className="relative rounded-xl border border-[#716241] p-2">
            <Picture key={main?.image} src={main?.image || photo} eager className="aspect-[1.24] rounded-lg"/>
            <div className="absolute bottom-5 left-5 hidden items-center gap-2 rounded border border-[#826e4c] bg-[#132a21] px-3 py-2 text-xs font-medium tracking-widest text-[#f3d8a4] sm:flex"><Icon name="spark" size={14}/> BỘ SƯU TẬP ĐINH MÙI</div>
          </div>
        </div>
      </section>
      <div className="border-b border-line bg-[#f2eee2]"><div className={`${wrap} grid grid-cols-2 py-4 lg:grid-cols-4 lg:py-6`}>{features.map(([icon, title, detail]) => <div key={icon} className="flex flex-col gap-2 border-line px-2 py-3 sm:flex-row sm:gap-3 sm:px-4 lg:border-r lg:last:border-r-0 lg:first:pl-0"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#eae3d2] text-brass"><Icon name={icon}/></span><div><strong className="text-sm text-pine">{title}</strong><p className="mt-1 text-sm leading-5 text-muted">{detail}</p></div></div>)}</div></div>
      <section id="bo-so" className={`${wrap} py-14 sm:py-20`}>
        <SectionTitle kicker="✦  Nếp Việt ngày Tết  ✦" title="Bên trong bộ sớ Tết 2027">{main?.description || initialProduct.description}</SectionTitle>
        <div className="mt-9 grid gap-7 lg:grid-cols-[.85fr_1.15fr]">
          <figure className="self-start rounded-xl border border-line bg-paper p-2"><Picture key={main?.image} src={main?.image || photo} className="aspect-[1.25] rounded-lg"/><figcaption className="p-3 text-sm text-muted">Ảnh minh họa thiết kế bộ sớ Tết.</figcaption></figure>
          <ol className="grid content-start gap-2 sm:grid-cols-2">{prayers.map((name, i) => <li key={name} className="flex min-h-12 items-center gap-2.5 rounded-md border border-line bg-paper px-3 py-2 text-sm font-medium"><span className="font-display text-brass">{String(i + 1).padStart(2, '0')}</span>{name}</li>)}</ol>
        </div>
      </section>
      <section id="huong-dan" className="border-y border-line bg-[#f1ede0] py-14 sm:py-18"><div className={wrap}>
        <SectionTitle kicker="Gìn giữ nghi lễ" title="Hướng dẫn sử dụng bộ sớ"/>
        <div className="mt-8 grid gap-4 md:grid-cols-3">{content.guide.split('|').filter(Boolean).map((step, i) => <article className="rounded-xl border border-line bg-paper p-5" key={`${i}-${step}`}><span className="font-display text-2xl text-brass">0{i+1}</span><h3 className="mt-2 font-display text-xl text-pine">{['Chuẩn bị', 'Dâng sớ', 'Đọc văn khấn'][i] || `Bước ${i+1}`}</h3><p className="mt-2 text-sm leading-6 text-muted">{step}</p></article>)}</div>
        <section id="video" className="mt-9 grid items-center gap-5 rounded-xl bg-pine p-5 text-white sm:p-8 md:grid-cols-2"><div><p className="text-sm font-semibold uppercase tracking-widest text-gilt">Góc nhìn sản phẩm</p><h3 className="mt-2 font-display text-3xl">Xem video giới thiệu</h3><p className="mt-3 text-sm leading-6 text-[#dbe7dd]">{main?.video === video ? 'Video minh họa từ ảnh phối cảnh thiết kế, không phải cảnh quay sản phẩm thật.' : 'Khám phá bộ sớ và cách trình bày các bài văn khấn.'}</p></div>{main?.video ? <video key={main.video} className="aspect-video w-full rounded-lg bg-[#0b1d16] object-contain" aria-label="Video giới thiệu bộ sớ Tết" controls playsInline preload="none" poster={main.image} src={main.video} onError={(e) => { e.currentTarget.hidden = true; e.currentTarget.nextElementSibling?.removeAttribute('hidden') }}/> : <p className="text-sm text-gilt">Chưa có video giới thiệu.</p>}{main?.video && <p hidden className="text-sm text-gilt">Không tải được video giới thiệu.</p>}</section>
      </div></section>
      <section id="dat-hang" className={`${wrap} py-14 sm:py-20`}>
        <SectionTitle kicker="Đặt hàng · COD" title="Đặt bộ sớ Tết 2027">Chọn số lượng để xem đơn giá, phí vận chuyển và tổng thanh toán.</SectionTitle>
        {product && amount ? <div className="mt-8 grid items-start gap-5 lg:grid-cols-[.95fr_1.05fr]">
          <div className="grid gap-4 rounded-xl border border-line bg-paper p-5 sm:p-6">
            <h3 className="font-display text-2xl text-pine">Bảng giá theo số lượng</h3>
            {products.length > 1 && <Label text="Sản phẩm"><select className={field} value={product.id} onChange={e => setSelected(Number(e.target.value))}>{products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Label>}
            <div className="grid gap-2 sm:grid-cols-3">{[1,2,3].map(n => <button type="button" key={n} aria-pressed={n === qty} onClick={() => setQty(n)} className={`min-h-16 rounded-lg border px-2 py-2 text-sm ${n === qty ? 'border-pine bg-pine text-white' : 'border-line bg-cream text-pine'}`}><span className="block">{n === 3 ? 'Từ 3 bộ' : `${n} bộ`}</span><strong>{money(quote(n, product, pricing).unit)}/bộ</strong></button>)}</div>
            <Label text="Số lượng bộ"><input className={field} type="number" min="1" max="999" value={qty} onChange={e => setQty(Math.min(999, Math.max(1, Math.floor(Number(e.target.value) || 1))))}/></Label>
            <dl className="grid gap-3 text-sm"><div className="flex justify-between gap-3"><dt>Tạm tính</dt><dd>{money(amount.unit * qty)}</dd></div><div className="flex justify-between gap-3"><dt>Phí vận chuyển</dt><dd>{amount.shipping ? money(amount.shipping) : 'Miễn phí'}</dd></div><div className="flex justify-between gap-3 border-t border-line pt-3 font-bold"><dt>Tổng thanh toán</dt><dd>{money(amount.total)}</dd></div></dl>
          </div>
          <form onSubmit={submit} className="grid gap-4 rounded-xl border border-line bg-paper p-5 sm:p-6">
            <h3 className="font-display text-2xl text-pine">Thông tin nhận hàng</h3><p className="text-sm text-muted">Bản demo — vui lòng dùng thông tin mẫu. Đơn không được gửi đi.</p>
            <div className="grid gap-4 sm:grid-cols-2"><Label text="Họ và tên"><input className={field} name="name" required maxLength={100} placeholder="Nguyễn Văn A"/></Label><Label text="Số điện thoại"><input className={field} name="phone" type="tel" required pattern="[+0-9 .]{9,18}" placeholder="090 000 0000"/></Label></div>
            <Label text="Địa chỉ nhận hàng"><input name="address" className={field} placeholder="Số nhà, đường, phường/xã, tỉnh/thành" required maxLength={250}/></Label>
            <Label text="Ghi chú (không bắt buộc)"><textarea name="note" className={field} rows={2} maxLength={500} placeholder="Ví dụ: Gọi trước khi giao"/></Label>
            <button className={darkBtn}><Icon name="bag" size={17}/> Đặt đơn COD · {money(amount.total)}</button>
            {confirmation && <p role="status" className="rounded bg-[#e6eee5] p-3 text-sm text-pine">Đã tạo đơn thử nghiệm {confirmation}. Không thực hiện giao hàng.</p>}
          </form>
        </div> : <p className="mt-6 text-center text-muted">Hiện chưa có sản phẩm để đặt hàng.</p>}
      </section>
      <section id="faq" className="border-y border-line bg-[#f1ede0] py-14 sm:py-18"><div className={`${wrap} grid gap-8 lg:grid-cols-2`}>
        <div><p className={label}>Thông tin hữu ích</p><h2 className="mt-3 font-display text-3xl text-pine">Câu hỏi thường gặp</h2><div className="mt-5 grid gap-2">{content.faq.split('\n').filter(Boolean).map((line, i) => { const [q, ...a] = line.split('|'); return <details className="rounded-lg border border-line bg-paper px-4" key={i}><summary className="min-h-11 py-3 text-sm font-semibold">{q}</summary><p className="pb-4 text-sm leading-6 text-muted">{a.join('|')}</p></details> })}</div></div>
        <div className="grid content-start gap-4"><article className="rounded-xl border border-line bg-paper p-5"><h3 className="font-display text-xl text-pine">Chính sách giao hàng</h3><p className="mt-2 text-sm leading-6 text-muted">{content.policy}</p></article><article className="rounded-xl border border-line bg-paper p-5"><h3 className="font-display text-xl text-pine">Đánh giá từ khách hàng</h3>{content.reviews.trim() ? <ul className="mt-2 grid gap-2 text-sm leading-6 text-muted">{content.reviews.split('\n').filter(Boolean).map((r,i) => <li key={i}>{r}</li>)}</ul> : <p className="mt-2 text-sm leading-6 text-muted">Chưa có đánh giá từ khách hàng được xác minh.</p>}</article></div>
      </div></section>
    </main>
    <footer className="bg-pine py-8 text-[#f3dbad]"><div className={`${wrap} flex flex-wrap items-center justify-between gap-4`}><div><Brand/><p className="mt-1 text-sm">Trân trọng nếp nhà, gìn giữ hương Tết.</p></div><a href="/admin" className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">Quản trị demo <Icon name="arrow" size={16}/></a></div></footer>
  </>
}

const tabs = [['grid', 'Tổng quan'], ['bag', 'Đơn hàng'], ['book', 'Sản phẩm'], ['tag', 'Giá & khuyến mãi'], ['leaf', 'Nội dung'], ['chart', 'Báo cáo'], ['user', 'Tài khoản']]
const demoAccounts: Account[] = [{ email: 'admin@ansac.vn', role: 'Admin' }, { email: 'nhanvien@ansac.vn', role: 'Nhân viên' }]
function exampleOrders(): Order[] {
  return [0, 1, 2, 3, 6, 29, 45, 65, 102].map((days, i) => {
    const date = new Date()
    date.setDate(date.getDate() - days)
    const qty = i % 3 + 1
    return { id: `MAU-${1009 - i}`, name: `Khách hàng mẫu ${i + 1}`, phone: `090000000${i}`, address: 'Địa chỉ giao hàng minh họa', note: 'Dữ liệu mô phỏng', product: initialProduct.name, qty, total: quote(qty, initialProduct, initialPricing).total, status: statuses[i < 3 ? i : 3], date: date.toISOString() }
  })
}
function exportSheet(orders: Order[]) {
  const escape = (value: unknown) => String(value).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c] || c)
  const rows = [['Mã đơn','Khách hàng','Điện thoại','Địa chỉ','Sản phẩm','Số lượng','Tổng tiền','Trạng thái','Ngày'], ...orders.map(o => [o.id,o.name,o.phone,o.address,o.product,o.qty,o.total,o.status,new Date(o.date).toLocaleDateString('vi-VN')])]
  const xml = `<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="Đơn hàng"><Table>${rows.map(r => `<Row>${r.map(v => `<Cell><Data ss:Type="${typeof v === 'number' ? 'Number' : 'String'}">${escape(v)}</Data></Cell>`).join('')}</Row>`).join('')}</Table></Worksheet></Workbook>`
  const url = URL.createObjectURL(new Blob([xml], { type: 'application/vnd.ms-excel' }))
  const a = document.createElement('a'); a.href = url; a.download = 'an-sac-don-hang.xml'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
}
function Admin({ orders, products, pricing, content, setOrders, setProducts, setPricing, setContent, accounts, setAccounts }: {
  orders: Order[]; products: Product[]; pricing: Pricing; content: Content
  setOrders: (v: Order[]) => void; setProducts: (v: Product[]) => void; setPricing: (v: Pricing) => void; setContent: (v: Content) => void
  accounts: Account[]; setAccounts: (v: Account[]) => void
}) {
  const [identity, setIdentity] = useState('')
  const role = accounts.find(a => a.email === identity)?.role
  const [tab, setTab] = useState(0)
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [editing, setEditing] = useState<Order | null>(null)
  const [draft, setDraft] = useState<Product | null>(null)
  const [period, setPeriod] = useState('Tháng')
  const [priceDraft, setPriceDraft] = useState(pricing)
  const [contentDraft, setContentDraft] = useState(content)
  const metrics = orders.filter(o => o.status === 'Hoàn tất')
  const filtered = orders.filter(o => (!status || o.status === status) && `${o.id} ${o.name} ${o.phone}`.toLocaleLowerCase('vi-VN').includes(search.toLocaleLowerCase('vi-VN').trim()))
  const update = (o: Order) => setOrders(orders.map(x => x.id === o.id ? o : x))
  if (!role) return <main className="grid min-h-screen place-items-center bg-pine p-5"><div className="w-full max-w-md rounded-2xl bg-paper p-6 text-pine sm:p-9"><Brand/><h1 className="mt-6 font-display text-3xl">Đăng nhập quản trị</h1><p className="mt-3 text-sm leading-6 text-muted">Mô phỏng đăng nhập và phân quyền. Không phải hệ thống bảo mật.</p><form className="mt-5 grid gap-4" onSubmit={e => { e.preventDefault(); const data = new FormData(e.currentTarget); const a = accounts.find(x => x.email === String(data.get('email')).toLowerCase().trim()); if (a && (a.password ?? 'demo2027') === data.get('password')) { setIdentity(a.email); setNotice(''); setTab(0) } else setNotice('Thông tin đăng nhập demo không đúng.') }}><Label text="Email"><input className={field} type="email" required name="email" autoComplete="username"/></Label><Label text="Mật khẩu"><input className={field} type="password" required name="password" autoComplete="current-password"/></Label><button className={darkBtn}>Đăng nhập</button></form>{notice && <p role="status" className="mt-3 text-sm text-red-800">{notice}</p>}<div className="mt-4 grid gap-1 rounded-lg bg-cream p-3 text-sm"><p>Admin: admin@ansac.vn</p><p>Nhân viên: nhanvien@ansac.vn</p><p>Mật khẩu ban đầu: <strong>demo2027</strong></p></div><a href="/" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold underline">Về cửa hàng</a></div></main>
  const allowed = role === 'Admin' ? tabs.map((_,i) => i) : [0,1,5,6]
  const activeTab = allowed.includes(tab) ? tab : 0
  const gross = metrics.reduce((s,o) => s + o.total, 0)
  const summaries = [['Doanh thu COD hoàn tất', money(gross)], ['Đơn hàng', orders.length], ['Khách hàng', new Set(orders.map(o => o.phone)).size], ['Đơn hoàn tất', metrics.length]]
  const now = new Date()
  const buckets = Array.from({ length: period === 'Ngày' ? 7 : period === 'Tháng' ? 6 : 5 }, (_, i) => {
    const count = period === 'Ngày' ? 7 : period === 'Tháng' ? 6 : 5
    const offset = i - count + 1
    const d = period === 'Ngày' ? new Date(now.getFullYear(), now.getMonth(), now.getDate()+offset) : period === 'Tháng' ? new Date(now.getFullYear(), now.getMonth()+offset, 1) : new Date(now.getFullYear()+offset, 0, 1)
    const key = (date: Date) => `${date.getFullYear()}${period !== 'Năm' ? `/${date.getMonth()}` : ''}${period === 'Ngày' ? `/${date.getDate()}` : ''}`
    return { label: period === 'Ngày' ? `${d.getDate()}/${d.getMonth()+1}` : period === 'Tháng' ? `T${d.getMonth()+1}` : `${d.getFullYear()}`, value: metrics.filter(o => key(new Date(o.date)) === key(d)).reduce((a,b) => a+b.total,0) }
  })
  const max = Math.max(1, ...buckets.map(b => b.value))
  const panel = 'min-w-0 rounded-xl border border-line bg-paper p-4 sm:p-6'
  const numeric = (value: number, updateValue: (n: number) => void, min = 0) => <input className={field} required min={min} type="number" step="1" value={value} onChange={e => updateValue(Number(e.target.value))}/>
  return <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[235px_minmax(0,1fr)]">
    <aside className="bg-pine p-4 text-[#f3dbad] lg:sticky lg:top-0 lg:h-screen lg:p-6"><Brand/><p className="mt-3 text-sm font-semibold">QUẢN TRỊ CỬA HÀNG</p><nav aria-label="Mục quản trị" className="mt-4 grid grid-cols-2 gap-1 sm:grid-cols-4 lg:grid-cols-1">{allowed.map(i => <button type="button" key={i} aria-current={activeTab === i ? 'page' : undefined} onClick={() => { setTab(i); setNotice(''); setEditing(null); setDraft(null) }} className={`flex min-h-11 items-center gap-2 rounded-lg px-2 text-left text-sm sm:px-3 ${activeTab === i ? 'bg-gilt font-bold text-pine' : 'hover:bg-[#2a4a39]'}`}><Icon name={tabs[i][0]} size={17}/>{tabs[i][1]}</button>)}</nav><button onClick={() => { setIdentity(''); setNotice('') }} className="mt-3 min-h-11 px-2 text-sm underline underline-offset-4">Đăng xuất</button></aside>
    <main className="min-w-0 p-4 sm:p-7 lg:p-9">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3"><div><p className={label}>An Sắc / {role}</p><h1 className="mt-1 font-display text-3xl text-pine">{tabs[activeTab][1]}</h1></div><a href="/" className={outlineBtn}>Xem cửa hàng <Icon name="arrow" size={16}/></a></div>
      <p className="mb-5 rounded-lg border border-line bg-[#f3e8ce] px-4 py-3 text-sm text-pine">Chế độ demo: mã MAU là đơn hàng minh họa. Dữ liệu chỉ tồn tại trong tab này; tải lại trang sẽ đặt lại.</p>
      {notice && <p role="status" className="mb-4 rounded bg-[#e1ebdf] p-3 text-sm">{notice}</p>}
      {(activeTab === 0 || activeTab === 5) && <div className="grid gap-5">
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{summaries.map(([title, value]) => <article key={title} className={panel}><p className="text-sm text-muted">{title}</p><strong className="mt-2 block break-words font-display text-xl text-pine sm:text-2xl">{value}</strong></article>)}</div>
        <div className={panel}><div className="flex flex-wrap justify-between gap-3"><h2 className="font-display text-xl">Doanh thu theo {period.toLowerCase()}</h2><select aria-label="Kỳ báo cáo" className={`${field} max-w-32`} value={period} onChange={e => setPeriod(e.target.value)}>{['Ngày','Tháng','Năm'].map(p => <option key={p}>{p}</option>)}</select></div><div className="mt-5 grid auto-cols-fr grid-flow-col items-end gap-1.5 sm:gap-4">{buckets.map(b => <div key={b.label} className="grid min-w-0 justify-items-center gap-2"><div className="flex h-32 w-full items-end justify-center rounded-md bg-cream"><div title={money(b.value)} className="w-3/5 max-w-16 rounded-t bg-[#52775e]" style={{height: `${b.value ? b.value/max*100 : 2}%`}}/></div><span className="text-xs">{b.label}</span><span className="max-w-full break-all text-center text-xs">{money(b.value)}</span></div>)}</div>{!gross && <p className="mt-4 text-sm text-muted">Chưa có doanh thu. Chỉ đơn hoàn tất được tính vào báo cáo.</p>}</div>
        <div className={panel}><h2 className="font-display text-xl">{activeTab === 5 ? 'Sản phẩm bán chạy' : 'Đơn hàng gần đây'}</h2>{activeTab === 5 ? <ul className="mt-3 grid gap-2 text-sm">{Array.from(metrics.reduce((m,o) => m.set(o.product,(m.get(o.product)||0)+o.qty), new Map<string,number>())).sort((a,b)=>b[1]-a[1]).map(([p,q]) => <li key={p}>{p} · {q} bộ</li>)}{!metrics.length && <li>Chưa có đơn hoàn tất.</li>}</ul> : <ul className="mt-3 grid gap-2 text-sm">{orders.slice(0,5).map(o => <li key={o.id}>{o.id} · {o.name} · {o.status}</li>)}{!orders.length && <li>Chưa có đơn hàng. Hãy tạo đơn thử tại cửa hàng.</li>}</ul>}</div>
      </div>}
      {activeTab === 1 && <div className="grid gap-4">
        <div className={`${panel} grid gap-3 sm:grid-cols-[1fr_1fr_auto]`}><input aria-label="Tìm đơn hàng" className={field} placeholder="Mã đơn, khách hàng, điện thoại" value={search} onChange={e=>setSearch(e.target.value)}/><select aria-label="Lọc trạng thái" className={field} value={status} onChange={e=>setStatus(e.target.value)}><option value="">Tất cả trạng thái</option>{statuses.map(s=><option key={s}>{s}</option>)}</select><button className={darkBtn} onClick={()=>exportSheet(filtered)}>Xuất Excel</button></div>
        {editing && <form className={`${panel} grid gap-3`} onSubmit={e=>{e.preventDefault();update(editing);setEditing(null);setNotice('Đã lưu đơn hàng demo.')}}><h2 className="font-display text-xl">Sửa đơn {editing.id}</h2><div className="grid gap-3 sm:grid-cols-2">{([['name','Họ tên'],['phone','Điện thoại'],['address','Địa chỉ'],['note','Ghi chú']] as const).map(([k,t])=><Label key={k} text={t}><input className={field} required={k !== 'note'} value={editing[k]} onChange={e=>setEditing({...editing,[k]:e.target.value})}/></Label>)}<Label text="Số lượng">{numeric(editing.qty,qty=>setEditing({...editing,qty}),1)}</Label><Label text="Tổng COD">{numeric(editing.total,total=>setEditing({...editing,total}))}</Label></div><div className="flex gap-2"><button className={darkBtn}>Lưu đơn</button><button type="button" className={outlineBtn} onClick={()=>setEditing(null)}>Đóng</button></div></form>}
        <div className={panel}><p className="mb-3 text-sm font-semibold">{filtered.length} đơn hàng</p>{filtered.length ? <div role="table" aria-label="Danh sách đơn hàng"><div role="row" className="hidden grid-cols-[1fr_1.1fr_.75fr_1fr_auto] gap-3 border-b border-line pb-2 text-sm font-semibold xl:grid">{['Mã đơn','Khách hàng','Tổng COD','Trạng thái','Thao tác'].map(t=><span key={t} role="columnheader">{t}</span>)}</div>{filtered.map(o=><div role="row" key={o.id} className="grid items-center gap-2 border-b border-line py-3 text-sm last:border-0 sm:grid-cols-2 xl:grid-cols-[1fr_1.1fr_.75fr_1fr_auto] xl:gap-3"><span role="cell" className="break-words font-semibold">{o.id}<span className="block font-normal text-muted">{new Date(o.date).toLocaleDateString('vi-VN')}</span></span><span role="cell" className="break-words">{o.name}<span className="block text-muted">{o.phone}</span></span><span role="cell">{money(o.total)}</span><span role="cell"><select className={field} aria-label={`Trạng thái ${o.id}`} value={o.status} onChange={e=>{update({...o,status:e.target.value});if(editing?.id===o.id)setEditing({...editing,status:e.target.value});setNotice('Đã cập nhật trạng thái.')}}>{statuses.map(s=><option key={s}>{s}</option>)}</select></span><span role="cell"><button className={outlineBtn} onClick={()=>setEditing(o)}>Xem / sửa</button></span></div>)}</div> : <p className="text-sm text-muted">Không có đơn hàng phù hợp.</p>}</div>
      </div>}
      {activeTab === 2 && <div className="grid gap-4"><div><button className={darkBtn} onClick={()=>setDraft({id:Date.now(),name:'',description:'',price:0,old:0,image:'',video:''})}>+ Thêm sản phẩm</button></div>
        {draft && <form className={`${panel} grid gap-3`} onSubmit={e=>{e.preventDefault();setProducts(products.some(p=>p.id===draft.id)?products.map(p=>p.id===draft.id?draft:p):[...products,draft]);setDraft(null);setNotice('Đã lưu sản phẩm demo.')}}><h2 className="font-display text-xl">Thông tin sản phẩm</h2>{([['name','Tên sản phẩm'],['image','Đường dẫn ảnh'],['video','Đường dẫn video MP4']] as const).map(([k,t])=><Label key={k} text={t}><input className={field} required={k==='name'} value={draft[k]} onChange={e=>setDraft({...draft,[k]:e.target.value})}/></Label>)}<Label text="Mô tả"><textarea className={field} rows={3} value={draft.description} onChange={e=>setDraft({...draft,description:e.target.value})}/></Label><div className="grid gap-3 sm:grid-cols-2"><Label text="Giá bán">{numeric(draft.price,price=>setDraft({...draft,price}))}</Label><Label text="Giá gốc">{numeric(draft.old,old=>setDraft({...draft,old}))}</Label></div><div className="flex gap-2"><button className={darkBtn}>Lưu sản phẩm</button><button type="button" className={outlineBtn} onClick={()=>setDraft(null)}>Đóng</button></div></form>}
        {products.map(p=><article key={p.id} className={`${panel} flex flex-wrap items-center gap-4`}><Picture key={p.image} src={p.image} className="size-16 shrink-0 rounded-md [&>div]:hidden"/><div className="min-w-0 flex-1"><h2 className="break-words font-semibold">{p.name}</h2><p className="text-sm text-muted">{money(p.price)}</p></div><div className="flex gap-2"><button className={outlineBtn} onClick={()=>setDraft(p)}>Sửa</button><button className={outlineBtn} onClick={()=>{if(window.confirm(`Xóa “${p.name}” khỏi bản demo?`)){setProducts(products.filter(x=>x.id!==p.id));if(draft?.id===p.id)setDraft(null);setNotice('Đã xóa sản phẩm demo.')}}}>Xóa</button></div></article>)}{!products.length && <p>Chưa có sản phẩm.</p>}
      </div>}
      {activeTab === 3 && <form className={`${panel} grid max-w-3xl gap-4`} onSubmit={e=>{e.preventDefault();setPricing(priceDraft);setNotice('Đã áp dụng giá, khuyến mãi và phí giao hàng trong phiên demo.')}}><Label text="Tên chương trình"><input className={field} required value={priceDraft.promo} onChange={e=>setPriceDraft({...priceDraft,promo:e.target.value})}/></Label><label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" className="size-5 accent-pine" checked={priceDraft.active} onChange={e=>setPriceDraft({...priceDraft,active:e.target.checked})}/> Bật ưu đãi giá theo số lượng</label><div className="grid gap-4 sm:grid-cols-2">{([['two','Đơn giá khi mua 2 bộ'],['three','Đơn giá từ 3 bộ'],['shipping','Phí vận chuyển'],['free','Miễn phí vận chuyển từ (bộ)']] as const).map(([k,t])=><Label key={k} text={t}>{numeric(priceDraft[k],n=>setPriceDraft({...priceDraft,[k]:n}),k==='free'?1:0)}</Label>)}</div><button className={`${darkBtn} justify-self-start`}>Áp dụng thay đổi</button></form>}
      {activeTab === 4 && <form className={`${panel} grid max-w-3xl gap-4`} onSubmit={e=>{e.preventDefault();setContent(contentDraft);setNotice('Đã cập nhật nội dung cửa hàng trong phiên demo.')}}>{([['banner','Nhãn banner'],['intro','Giới thiệu'],['guide','Hướng dẫn (ngăn các bước bằng |)'],['faq','FAQ (mỗi dòng một câu; ngăn câu hỏi và câu trả lời bằng |)'],['policy','Chính sách giao hàng'],['reviews','Đánh giá đã xác minh (mỗi dòng một đánh giá)']] as const).map(([k,t])=><Label key={k} text={t}><textarea className={field} rows={k==='banner'?1:k==='faq'?5:3} value={contentDraft[k]} onChange={e=>setContentDraft({...contentDraft,[k]:e.target.value})}/></Label>)}<button className={`${darkBtn} justify-self-start`}>Lưu nội dung</button></form>}
      {activeTab === 6 && <div className="grid gap-4">
        {role==='Admin' && <div className={`${panel} grid gap-3`}><h2 className="font-display text-xl">Phân quyền tài khoản demo</h2>{accounts.map(a=><div key={a.email} className="flex flex-wrap items-center justify-between gap-2 text-sm"><span className="break-all">{a.email}</span><select aria-label={`Vai trò ${a.email}`} disabled={a.email===identity} className={`${field} max-w-40`} value={a.role} onChange={e=>{setAccounts(accounts.map(x=>x.email===a.email?{...x,role:e.target.value}:x));setNotice('Đã đổi vai trò trong phiên demo.')}}><option>Admin</option><option>Nhân viên</option></select></div>)}<form className="grid gap-3 sm:grid-cols-[1fr_auto]" onSubmit={e=>{e.preventDefault();const f=e.currentTarget;const email=String(new FormData(f).get('email')).trim().toLowerCase();if(accounts.some(a=>a.email===email)){setNotice('Email demo đã tồn tại.');return}setAccounts([...accounts,{email,role:'Nhân viên'}]);setNotice('Đã thêm nhân viên demo, mật khẩu ban đầu là demo2027.');f.reset()}}><input aria-label="Email nhân viên mới" className={field} type="email" name="email" placeholder="Email nhân viên mới" required/><button className={darkBtn}>Thêm nhân viên</button></form></div>}
        <form className={`${panel} grid gap-3`} onSubmit={e=>{e.preventDefault();const f=e.currentTarget;const data=new FormData(f);const account=accounts.find(a=>a.email===identity);if(data.get('current')!==(account?.password??'demo2027')){setNotice('Mật khẩu hiện tại không đúng.');return}setAccounts(accounts.map(a=>a.email===identity?{...a,password:String(data.get('next'))}:a));setNotice('Đã đổi mật khẩu trong phiên demo.');f.reset()}}><h2 className="font-display text-xl">Đổi mật khẩu demo</h2><Label text="Mật khẩu hiện tại"><input className={field} name="current" type="password" required/></Label><Label text="Mật khẩu mới"><input className={field} name="next" type="password" minLength={8} required/></Label><button className={`${darkBtn} justify-self-start`}>Đổi mật khẩu</button></form>
      </div>}
    </main>
  </div>
}
export default function App() {
  const [orders, setOrders] = useState(exampleOrders)
  const [products, setProducts] = useState<Product[]>([initialProduct])
  const [pricing, setPricing] = useState(initialPricing)
  const [content, setContent] = useState(initialContent)
  const [accounts, setAccounts] = useState(demoAccounts)
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    document.documentElement.lang = 'vi'
    document.title = 'An Sắc — Bộ Sớ Lễ Tết 2027'
    const updatePath = () => setPath(window.location.pathname)
    window.addEventListener('popstate', updatePath)
    return () => window.removeEventListener('popstate', updatePath)
  }, [])
  return <div onClick={e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
    const href = (e.target as Element).closest('a')?.getAttribute('href')
    if (href !== '/admin' && href !== '/') return
    e.preventDefault()
    if (window.location.pathname !== href || window.location.hash) window.history.pushState(null,'',href)
    setPath(href)
    window.scrollTo({top:0,behavior:'instant'})
  }}>{/^\/admin\/?$/.test(path) ? <Admin orders={orders} products={products} pricing={pricing} content={content} setOrders={setOrders} setProducts={setProducts} setPricing={setPricing} setContent={setContent} accounts={accounts} setAccounts={setAccounts}/> : <Store products={products} pricing={pricing} content={content} onOrder={o=>setOrders(existing=>[o,...existing])}/>}</div>
}
