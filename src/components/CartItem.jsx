import { useState } from 'react'
 
const fmt = (n, c) => c === 'USD' ? '$' + (n || 0).toFixed(2) : Math.round(n || 0).toLocaleString('km-KH') + ' ៛'
const label = v => `${v.unitValue}${v.unit}${v.brand ? ` · ${v.brand}` : ''}`
 
export default function CartItem({ item, idx, displayCurrency, toDisplay, getTiers,
  onName, onQty, onPrice, onTier, onVariant, onRemove, onMore, onRemoveSegment, onLoadVariants }) {
  const [draft, setDraft] = useState(null) // lets the qty box be cleared while typing
  const cur = item.variantCurrency || 'KHR'
  const shownCur = displayCurrency === 'BOTH' ? cur : displayCurrency
  const total = displayCurrency === 'BOTH' ? item.subtotal : toDisplay(item.subtotal, cur, displayCurrency)
  const sheet = item.isSheetMetal
  const canSwitch = !item.isCustom && !sheet && item.productId
  const step = 'w-10 h-10 text-xl font-bold text-gray-600 hover:bg-gray-100 active:bg-gray-200'
 
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 space-y-2.5">
      <div className="flex items-start gap-2">
        <span className="mt-1 w-6 h-6 shrink-0 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">{idx + 1}</span>
        <div className="flex-1 min-w-0">
          <input value={item.productName} onChange={e => onName(idx, e.target.value)} aria-label="ឈ្មោះទំនិញ"
            className="w-full font-bold text-gray-900 bg-transparent rounded focus:bg-indigo-50 focus:outline-none" />
          <p className="text-xs text-gray-500 truncate" title={item.sku}>
            {item.isCustom ? 'ទំនិញផ្ទាល់ខ្លួន' : sheet ? `លក់តាមម៉ែត្រ ${fmt(item.unitPrice, cur)}/m` : label(item)}
          </p>
        </div>
        <button onClick={() => onRemove(idx)} aria-label="លុប" className="w-8 h-8 rounded-lg text-xl text-gray-400 hover:bg-red-50 hover:text-red-600">×</button>
      </div>
 
      {canSwitch && (item.variantOptions?.length > 1 ? (
        <select value={item.variantId} onChange={e => onVariant(idx, e.target.value)} aria-label="ប្តូរប្រភេទ"
          className="w-full text-sm rounded-lg border border-gray-200 bg-gray-50 px-2 py-2">
          {item.variantOptions.map(v => <option key={v._id} value={v._id}>{label(v)} ({fmt(getTiers(v)[0].price, v.currency)})</option>)}
        </select>
      ) : !item.variantOptions?.length && onLoadVariants && (
        <button onClick={() => onLoadVariants(idx)} className="text-xs font-semibold text-indigo-600">ប្តូរប្រភេទ</button>
      ))}
 
      {!sheet && item.tiers?.length > 1 && (
        <div className="flex flex-wrap gap-1.5">
          {item.tiers.map((t, i) => (
            <button key={i} onClick={() => onTier(idx, t)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold ${item.priceType === t.type && item.unitPrice === t.price ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
              {t.label} {fmt(t.price, cur)}
            </button>
          ))}
        </div>
      )}
 
      {sheet ? (
        <ul className="divide-y divide-gray-100 text-sm">
          {item.segments.map((s, i) => (
            <li key={i} className="flex items-center gap-2 py-1">
              <span className="flex-1">{s.length}m × {s.qty} {s.typeLabel}{s.type === 'curved' && ` (ចោលចុង ${s.extra1}, កោង ${s.extra2})`}</span>
              <span className="text-gray-500">{fmt(s.subtotal, cur)}</span>
              {onRemoveSegment && <button onClick={() => onRemoveSegment(idx, i)} aria-label="លុបប្រវែង" className="w-7 h-7 text-gray-400 hover:text-red-600">×</button>}
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-gray-200 overflow-hidden">
            <button onClick={() => onQty(idx, item.qty - 1)} aria-label="បន្ថយ" className={step}>−</button>
            <input inputMode="numeric" value={draft ?? item.qty} aria-label="ចំនួន"
              onChange={e => { const v = e.target.value; if (/^\d*$/.test(v)) { setDraft(v); if (Number(v) > 0) onQty(idx, v) } }}
              onBlur={() => setDraft(null)} className="w-12 text-center font-bold focus:outline-none" />
            <button onClick={() => onQty(idx, item.qty + 1)} aria-label="បន្ថែម" className={step}>+</button>
          </div>
          <label className="flex-1 flex items-center gap-1 rounded-lg border border-gray-200 px-2 h-10 focus-within:border-indigo-500">
            <span className="text-xs text-gray-400">តម្លៃ</span>
            <input type="number" min="0" value={item.unitPrice} onChange={e => onPrice(idx, e.target.value)} className="w-full text-right font-semibold focus:outline-none" />
            <span className="text-xs text-gray-400">{cur === 'USD' ? '$' : '៛'}</span>
          </label>
        </div>
      )}
 
      <div className="flex items-center justify-between border-t border-dashed border-gray-200 pt-2">
        {onMore && !item.isCustom && item.productId
          ? <button onClick={() => onMore(idx)} className="text-xs font-semibold text-indigo-600">+ ទំហំផ្សេង</button> : <span />}
        <span className="text-lg font-bold text-green-600">{fmt(total, shownCur)}</span>
      </div>
      {!item.isCustom && item.qty > item.stock && <p className="text-xs text-red-600">ស្ទុកមានតែ {item.stock}</p>}
    </div>
  )
}
 