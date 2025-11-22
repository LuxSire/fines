
import './App.css';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#f8f9fa', color: '#24292f', margin: 0, minHeight: '100vh' }}>
      <div style={{ maxWidth: '900px', margin: '40px auto', background: '#fff', padding: '2.5em', borderRadius: '8px', boxShadow: '0 3px 24px rgba(0,0,0,0.08)' }}>
        <h1 style={{ color: '#4285f4', fontSize: '2.2em', marginBottom: '0.25em' }}>Google Financial Analysis – Q3 2025</h1>
        <div style={{ fontSize: '1.18em', marginBottom: '1.2em' }}>
          Google <span title="Legal Entity: Alphabet Inc.">[finance:Alphabet Inc.]</span> delivered record financial results in Q3 2025, driven by growth in AI, Cloud, and subscription services. The company increased its capital spending guidance and announced major investments to meet surging global demand for AI and infrastructure.
        </div>
        <h2 style={{ color: '#333', borderBottom: '1px solid #e2e2e2', paddingBottom: '0.3em', marginTop: '1.5em' }}>Earnings Highlights</h2>
        <ul style={{ marginTop: '0.7em' }}>
          <li>Revenue reached $102.3 billion, up 16% year-over-year (first $100B quarter).</li>
          <li>Net income surged 33% to $34.98 billion; EPS up 35% to $2.87.</li>
          <li>Cloud revenue grew 34%, with Google Cloud’s operating income up 85% and backlog at $155 billion.</li>
          <li>Over 300 million paid subscriptions, with Google One and YouTube Premium leading.</li>
          <li>Capital expenditure guidance for 2025 raised to $91–93 billion to support AI and infrastructure.</li>
        </ul>
        <h2 style={{ color: '#333', borderBottom: '1px solid #e2e2e2', paddingBottom: '0.3em', marginTop: '1.5em' }}>Recent Financial News</h2>
        <ul style={{ marginTop: '0.7em' }}>
          <li>Alphabet’s stock price reached new highs after Q3 earnings, then saw modest pullback amid overall market volatility.</li>
          <li>Announced $6.41 billion investment in Germany, expanding data center capacity and creating 9,000 jobs.</li>
          <li>Company must double its AI serving capacity every six months to meet demand, driving large-scale investments.</li>
          <li>Analysts increased price targets, but remain watchful of tech sector volatility and future capital requirements.</li>
        </ul>
        <h2 style={{ color: '#333', borderBottom: '1px solid #e2e2e2', paddingBottom: '0.3em', marginTop: '1.5em' }}>Business Segment Performance</h2>
        <table style={{ borderCollapse: 'collapse', width: '100%', margin: '1.2em 0 1.7em 0' }}>
          <thead>
            <tr>
              <th style={{ background: '#f1f3f4', color: '#444', padding: '0.40em 0.65em', textAlign: 'left', borderBottom: '1px solid #e6e6e6' }}>Segment</th>
              <th style={{ background: '#f1f3f4', color: '#444', padding: '0.40em 0.65em', textAlign: 'left', borderBottom: '1px solid #e6e6e6' }}>Q3 2025 Revenue</th>
              <th style={{ background: '#f1f3f4', color: '#444', padding: '0.40em 0.65em', textAlign: 'left', borderBottom: '1px solid #e6e6e6' }}>YoY Growth</th>
              <th style={{ background: '#f1f3f4', color: '#444', padding: '0.40em 0.65em', textAlign: 'left', borderBottom: '1px solid #e6e6e6' }}>Key Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>Google Services</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>$87.1 billion</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>+14%</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>Search, YouTube, subscriptions growth</td>
            </tr>
            <tr>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>Google Cloud</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>$15.2 billion</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>+34%</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>AI demand, record backlog ($155B)</td>
            </tr>
            <tr>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>YouTube Ads</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>$10.3 billion</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>+15%</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>Leads U.S. streaming watch time</td>
            </tr>
            <tr>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>Subscriptions/Devices</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>$12.9 billion</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>+21%</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>300M+ paid users, One & YouTube Premium</td>
            </tr>
            <tr>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>Other Bets</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>$344 million</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>-</td>
              <td style={{ padding: '0.40em 0.65em', borderBottom: '1px solid #e6e6e6' }}>Waymo, new business initiatives</td>
            </tr>
          </tbody>
        </table>
        <h2 style={{ color: '#333', borderBottom: '1px solid #e2e2e2', paddingBottom: '0.3em', marginTop: '1.5em' }}>Strategic Focus</h2>
        <ul style={{ marginTop: '0.7em' }}>
          <li>Investing heavily in generative AI, cloud, and global data centers.</li>
          <li>Expanding internationally with multi-billion projects in Europe.</li>
          <li>Leadership is balancing rapid growth with risk management in the fast-evolving AI market.</li>
        </ul>
        <div style={{ marginTop: '2em', fontSize: '0.97em', color: '#555' }}>
          <strong>Sources:</strong> Q3 2025 Google/Alphabet earnings transcripts, recent financial news, analyst updates, and official press releases.
        </div>
      </div>
    </div>
  );
}

export default App;
