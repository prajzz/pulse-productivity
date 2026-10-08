'use client';
export default function Error({reset}){return <main className="center"><div className="card error-card"><div className="brand">PULSE<span>●</span></div><h1>Something interrupted your momentum.</h1><p className="muted">The app hit an unexpected error. Your cloud data is not deleted.</p><button className="primary" onClick={()=>reset()}>Try again</button></div></main>}
