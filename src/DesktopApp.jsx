import "./App.css";

const ASSET = "/assets/";

const assets = {
  logoGenerale: `${ASSET}icon-ceridigubbio.png`,
  logoCero: `${ASSET}logo-menu-home.png`,

  ceraiolo: `${ASSET}icon-ceraiolo.png`,
  user: `${ASSET}icon-user.png`,
  mute: `${ASSET}icon-barella.png`,
  manicchie: `${ASSET}icon-manicchie.png`,
  importa: `${ASSET}icon-importa.png`,
  admin: `${ASSET}icon-admin.png`,
  calendar: `${ASSET}icon-calendar.png`,
  pezzi: `${ASSET}icon-pezzi.png`,
};

export default function DesktopApp() {
  return (
    <div className="desktop-shell">
      <aside className="desktop-sidebar">
        <div className="desktop-brand">
          <img className="desktop-brand-logo" src={assets.logoGenerale} alt="Ceri di Gubbio" />
          <div>
            <h2>Ceri di Gubbio</h2>
            <p>Archivio Storico</p>
          </div>
        </div>

        <nav className="desktop-menu">
          <button className="active">
            <img src={assets.logoGenerale} alt="" /> Dashboard
          </button>
          <button>
            <img src={assets.ceraiolo} alt="" /> Ceraioli
          </button>
          <button>
            <img src={assets.mute} alt="" /> Mute
          </button>
          <button>
            <img src={assets.manicchie} alt="" /> Manicchie
          </button>
          <button>
            <img src={assets.pezzi} alt="" /> Pezzi
          </button>
          <button>
            <img src={assets.importa} alt="" /> Importazioni
          </button>
          <button>
            <img src={assets.pezzi} alt="" /> Statistiche
          </button>
          <button>
            <img src={assets.admin} alt="" /> Utenti
          </button>
          <button>
            <img src={assets.user} alt="" /> Impostazioni
          </button>
        </nav>

        <button className="desktop-logout">Esci</button>
      </aside>

      <main className="desktop-main">
        <header className="desktop-header only-logos">
          <div className="cero-selector">
            <button>
              <img className="desktop-cero-logo" src={assets.logoCero} alt="S.Giorgio" />
              <span>S.Giorgio</span>
            </button>

            <button>
              <img className="desktop-cero-logo" src={assets.logoCero} alt="S.Ubaldo" />
              <span>S.Ubaldo</span>
            </button>

            <button className="selected">
              <img className="desktop-cero-logo" src={assets.logoCero} alt="S.Antonio" />
              <span>S.Antonio</span>
            </button>
          </div>
        </header>

        <section className="dashboard-grid">
          <StatCard title="Ceraioli" value="1.245" delta="+23" footer="Totale storico" icon={assets.ceraiolo} />
          <StatCard title="Mute" value="380" delta="+12" footer="Anno 2026" icon={assets.mute} />
          <StatCard title="Manicchie" value="12" delta="+1" footer="Totale storico" icon={assets.manicchie} />
          <StatCard title="Attivi nell'anno" value="842" delta="+18" footer="Attivi 2026" icon={assets.user} />
        </section>

        <section className="desktop-panels">
          <div className="desktop-panel">
            <PanelTitle title="Attività recenti" />
            <Activity icon={assets.importa} title="Ultima importazione" text="Torre dei Calzolari · 2026" date="13 mag 2026" />
            <Activity icon={assets.mute} title="Nuova muta caricata" text="Monte Curva" date="12 mag 2026" />
            <Activity icon={assets.ceraiolo} title="Ceraiolo aggiornato" text="Rossi Marco" date="11 mag 2026" />
            <Activity icon={assets.manicchie} title="Manicchia aggiornata" text="San Martino" date="10 mag 2026" />
          </div>

          <div className="desktop-panel">
            <PanelTitle title="Mute per anno" />
            <div className="bar-chart">
              {[
                ["2021", 210],
                ["2022", 245],
                ["2023", 298],
                ["2024", 342],
                ["2025", 368],
                ["2026", 380],
              ].map(([year, value]) => (
                <div className="bar-item" key={year}>
                  <span>{value}</span>
                  <div style={{ height: `${Number(value) / 4.2}px` }} />
                  <b>{year}</b>
                </div>
              ))}
            </div>
            <div className="chart-pill">Anno 2026 selezionato</div>
          </div>

          <div className="desktop-panel">
            <PanelTitle title="Riepilogo Manicchie" />
            <Summary name="Torre dei Calzolari" value="142" />
            <Summary name="Branca" value="118" />
            <Summary name="San Martino" value="96" />
            <Summary name="Sant’Ubaldo" value="78" />
            <Summary name="San Pietro" value="56" />
          </div>
        </section>

        <section className="history-panel">
          <div className="history-left">
            <div className="history-icon">
              <img src={assets.calendar} alt="" />
            </div>
            <div>
              <h3>Anni di storia</h3>
              <p>Dal 1950 al 2026</p>
            </div>
          </div>

          <div className="history-line">
            <span>1950</span>
            <div>
              <b>76</b>
              <small>ANNI</small>
            </div>
            <span>2026</span>
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({ title, value, delta, footer, icon }) {
  return (
    <div className="dashboard-card">
      <div className="stat-icon-round">
        <img src={icon} alt="" />
      </div>
      <div>
        <span>{title}</span>
        <strong>{value}</strong>
        <small>▲ {delta}<br />rispetto all’anno scorso</small>
        <p>{footer}</p>
      </div>
    </div>
  );
}

function PanelTitle({ title }) {
  return (
    <div className="panel-title">
      <h2>{title}</h2>
      <span />
    </div>
  );
}

function Activity({ icon, title, text, date }) {
  return (
    <div className="activity-row">
      <div>
        <img src={icon} alt="" />
      </div>
      <section>
        <strong>{title}</strong>
        <p>{text}</p>
      </section>
      <span>{date} ›</span>
    </div>
  );
}

function Summary({ name, value }) {
  return (
    <div className="summary-row">
      <span>
        <img src={assets.manicchie} alt="" />
      </span>
      <p>{name}</p>
      <strong>{value} <small>ceraioli</small></strong>
    </div>
  );
}