import { useState } from 'react'
import { mockGrant, mockSharePrice } from './data/rsuData'
import { estimatedValue, finalVestingEvent, formatCurrency, formatDate, formatQuantity, formatSharePrice, grantTotals, nextVestingEvent, vestingProgress } from './lib/rsu'

type ViewState = 'ready' | 'loading' | 'empty' | 'error'

const totals = grantTotals(mockGrant)
const nextEvent = nextVestingEvent(mockGrant.schedule)!
const finalEvent = finalVestingEvent(mockGrant.schedule)!
const metrics = [
  ['Granted', totals.granted], ['Vested', totals.vested], ['Unvested', totals.unvested], ['Available', totals.available], ['Sold', totals.sold],
] as const

function Icon({ name }: { name: 'grid' | 'document' | 'clock' | 'info' }) {
  const paths = { grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', document: 'M6 2h9l4 4v16H6zM15 2v5h5M9 12h6M9 16h6', clock: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0', info: 'M12 16v-4M12 8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0' }
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d={paths[name]} /></svg>
}

function SummaryMetric({ label, value }: { label: string; value: number }) {
  return <div className="metric"><span>{label}</span><strong>{formatQuantity(value)}</strong><small>RSUs</small></div>
}

function ValueCard({ label, quantity, sharePrice }: { label: string; quantity: number; sharePrice: number }) {
  return <section className="value-card"><div className="value-icon">$</div><div><p>{label}</p><strong>{formatCurrency(estimatedValue(quantity, sharePrice))}</strong><span>{formatQuantity(quantity)} RSUs × {formatSharePrice(sharePrice)}</span></div></section>
}

function Dashboard({ sharePrice, viewState }: { sharePrice: number; viewState: ViewState }) {
  if (viewState === 'loading') return <section className="state-panel" aria-live="polite"><div className="spinner" />Loading your fictional equity data…</section>
  if (viewState === 'empty') return <section className="state-panel"><Icon name="document" />No grants are available in this demonstration account.</section>
  if (viewState === 'error') return <section className="state-panel"><Icon name="info" />We could not load demonstration data. Try again later.</section>
  const progress = vestingProgress(mockGrant)
  return <>
    <section className="metrics" aria-label="RSU summary">{metrics.map(([label, value]) => <SummaryMetric key={label} label={label} value={value} />)}</section>
    <section className="value-grid"><ValueCard label="Estimated vested value" quantity={totals.vested} sharePrice={sharePrice} /><ValueCard label="Estimated unvested value" quantity={totals.unvested} sharePrice={sharePrice} /></section>
    <section className="details-grid">
      <article className="panel grant-panel"><h2>Grant details</h2><h3>{mockGrant.id}</h3><p>{mockGrant.type} · Granted {formatDate(mockGrant.grantDate)}</p><div className="progress-heading"><span>Vesting progress</span><strong>{progress}% vested</strong></div><div className="progress-track" role="progressbar" aria-label="Vesting progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div style={{ width: `${progress}%` }} /></div><dl><div><dt>Vested</dt><dd>{formatQuantity(totals.vested)} RSUs</dd></div><div><dt>Unvested</dt><dd>{formatQuantity(totals.unvested)} RSUs</dd></div><div><dt>Total</dt><dd>{formatQuantity(totals.granted)} RSUs</dd></div></dl></article>
      <article className="panel schedule-panel"><h2>Vesting schedule</h2><table className="schedule-table"><thead><tr><th scope="col">Date</th><th scope="col">Status</th><th scope="col">RSUs</th></tr></thead><tbody>{mockGrant.schedule.map((event) => <tr key={event.date}><td>{formatDate(event.date)}</td><td className={event.status === 'Vested' ? 'vested' : 'upcoming'}>{event.status}</td><td>{formatQuantity(event.quantity)}</td></tr>)}</tbody></table></article>
      <aside className="side-panels"><article className="panel upcoming-card"><h2>Upcoming vesting</h2><div className="event-date">{formatDate(nextEvent.date)}</div><strong>{formatQuantity(nextEvent.quantity)} RSUs</strong><p>Estimated value: {formatCurrency(estimatedValue(nextEvent.quantity, sharePrice))}</p><small>Final vesting: {formatDate(finalEvent.date)}</small></article><article className="panel empty-card"><h2>Transaction history</h2><Icon name="document" /><h3>No sales yet</h3><p>You haven’t sold any RSUs.</p></article></aside>
    </section>
  </>
}

export default function App() {
  const [sharePrice, setSharePrice] = useState(mockSharePrice)
  const [viewState, setViewState] = useState<ViewState>('ready')
  return <div className="app-shell"><aside className="sidebar"><div className="brand"><span>✦</span>Northstar <small>Equity</small></div><nav aria-label="Primary navigation"><a className="active" href="#overview"><Icon name="grid" />Overview</a><a href="#grants"><Icon name="document" />Grants</a><a href="#activity"><Icon name="clock" />Activity</a></nav><div className="profile"><div>AK</div><span>Alex Kim</span></div></aside><div className="content"><header><div className="notice"><Icon name="info" />All values are fictional demonstration data only — not financial or tax advice.</div><label>Illustrative share price <input aria-label="Illustrative share price" type="number" min="0" step="0.01" value={sharePrice} onChange={(event) => setSharePrice(Number(event.target.value) || 0)} /></label></header><main><section className="title-row"><div><h1>Your equity at a glance</h1><p>{mockGrant.employee} · As of August 20, 2026</p></div><label className="state-control">Preview state <select value={viewState} onChange={(event) => setViewState(event.target.value as ViewState)}><option value="ready">Ready</option><option value="loading">Loading</option><option value="empty">Empty</option><option value="error">Error</option></select></label></section><Dashboard sharePrice={sharePrice} viewState={viewState} /></main></div></div>
}
