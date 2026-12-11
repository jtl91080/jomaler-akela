import { useMemo, useState } from 'react'
import './App.css'

type Player = {
  id: number
  name: string
  country: string
  code: string
  flag: string
  position: 'Attaquant' | 'Milieu' | 'Défenseur' | 'Gardien'
  club: string
  caps: number
  goals: number
  age: number
  status: 'Icône' | 'Étoile' | 'À suivre'
  accent: string
  moment: string
  year: string
  description: string
  momentStats?: { value: string; label: string }[]
}

const countries = [
  { name: 'Tous', code: 'ALL', flag: '◎' },
  { name: 'Cameroun', code: 'CM', flag: '🇨🇲' },
  { name: 'France', code: 'FR', flag: '🇫🇷' },
  { name: 'Sénégal', code: 'SN', flag: '🇸🇳' },
  { name: 'Maroc', code: 'MA', flag: '🇲🇦' },
  { name: 'Algérie', code: 'DZ', flag: '🇩🇿' },
  { name: 'Brésil', code: 'BR', flag: '🇧🇷' },
  { name: 'Argentine', code: 'AR', flag: '🇦🇷' },
]

const players: Player[] = [
  { id: 1, name: 'Samuel Eto’o', country: 'Cameroun', code: 'CM', flag: '🇨🇲', position: 'Attaquant', club: 'FC Barcelone', caps: 118, goals: 56, age: 44, status: 'Icône', accent: '#f2c94c', moment: 'Double buteur face à l’Espagne', year: '2003', description: 'Champion d’Afrique, quadruple vainqueur du Ballon d’Or africain et capitaine emblématique des Lions indomptables.', momentStats: [{ value: '2', label: 'Buts' }, { value: '90\'', label: 'Temps joué' }, { value: '5', label: 'Tirs cadrés' }] },
  { id: 2, name: 'Rigobert Song', country: 'Cameroun', code: 'CM', flag: '🇨🇲', position: 'Défenseur', club: 'Liverpool FC', caps: 137, goals: 5, age: 49, status: 'Icône', accent: '#4caf50', moment: 'Record de sélections africaines', year: '1997–2010', description: 'Le roc de la défense camerounaise, meneur charismatique des générations dorées.' },
  { id: 3, name: 'Franck Zambo Anguissa', country: 'Cameroun', code: 'CM', flag: '🇨🇲', position: 'Milieu', club: 'SSC Napoli', caps: 61, goals: 5, age: 30, status: 'Étoile', accent: '#1d9bf0', moment: 'Pilier du sacre napolitain', year: '2023', description: 'Milieu complet reconnu pour sa puissance, sa récupération et son jeu en triangle.' },
  { id: 4, name: 'Nathanaël Kany', country: 'Cameroun', code: 'CM', flag: '🇨🇲', position: 'Attaquant', club: 'Akwa United', caps: 4, goals: 1, age: 21, status: 'À suivre', accent: '#d94a38', moment: 'Premier but international', year: '2025', description: 'Un attaquant rapide issu du championnat local, encore peu connu du grand public.' },
  { id: 5, name: 'Kylian Mbappé', country: 'France', code: 'FR', flag: '🇫🇷', position: 'Attaquant', club: 'Real Madrid', caps: 92, goals: 52, age: 27, status: 'Icône', accent: '#276ef1', moment: 'Hat-trick en finale du monde', year: '2022', description: 'Champion du monde 2018 et l’un des attaquants les plus décisifs de sa génération.', momentStats: [{ value: '3', label: 'Buts' }, { value: '8,1', label: 'Note moyenne' }, { value: '2', label: 'Penaltys réussis' }] },
  { id: 6, name: 'Zinedine Zidane', country: 'France', code: 'FR', flag: '🇫🇷', position: 'Milieu', club: 'Real Madrid', caps: 108, goals: 31, age: 53, status: 'Icône', accent: '#3b82f6', moment: 'Volée mémorable à Glasgow', year: '2002', description: 'Maître à jouer légendaire, champion du monde et d’Europe avec les Bleus.' },
  { id: 7, name: 'Lilian Thuram', country: 'France', code: 'FR', flag: '🇫🇷', position: 'Défenseur', club: 'Juventus', caps: 142, goals: 2, age: 54, status: 'Icône', accent: '#8b5cf6', moment: 'Double but face à la Croatie', year: '1998', description: 'Défenseur polyvalent, recordman du nombre de sélections françaises à son époque.' },
  { id: 8, name: 'Sadio Mané', country: 'Sénégal', code: 'SN', flag: '🇸🇳', position: 'Attaquant', club: 'Al Nassr', caps: 113, goals: 47, age: 33, status: 'Icône', accent: '#0f9d58', moment: 'Penalty décisif à la CAN', year: '2022', description: 'Capitaine charismatique ayant mené les Lions de la Teranga vers leur premier titre continental.', momentStats: [{ value: '1', label: 'Penalty décisif' }, { value: '120+', label: 'Minutes jouées' }, { value: '7', label: 'Matchs disputés' }] },
  { id: 9, name: 'El Hadji Diouf', country: 'Sénégal', code: 'SN', flag: '🇸🇳', position: 'Attaquant', club: 'Liverpool FC', caps: 70, goals: 24, age: 45, status: 'Icône', accent: '#f59e0b', moment: 'Finaliste surprise de la Coupe du monde', year: '2002', description: 'Ailier explosif qui a porté le Sénégal jusqu’en quart de finale en 2002.' },
  { id: 10, name: 'Achraf Hakimi', country: 'Maroc', code: 'MA', flag: '🇲🇦', position: 'Défenseur', club: 'Paris SG', caps: 85, goals: 11, age: 27, status: 'Étoile', accent: '#b91c1c', moment: 'Demie mondiale historique', year: '2022', description: 'Latéral moderne rapide, précieux dans la progression et les actions à haute intensité.', momentStats: [{ value: '1', label: 'Latéral droit' }, { value: '90+', label: 'Minutes jouées' }, { value: '4', label: 'Courses décisives' }] },
  { id: 11, name: 'Riyad Mahrez', country: 'Algérie', code: 'DZ', flag: '🇩🇿', position: 'Attaquant', club: 'Al-Ahli', caps: 102, goals: 32, age: 34, status: 'Icône', accent: '#ec4899', moment: 'But contre le Nigéria en 2019', year: '2019', description: 'Dribbleur inspiré ayant conduit l’Algérie au titre continental en Égypte.' },
  { id: 12, name: 'Ronaldinho', country: 'Brésil', code: 'BR', flag: '🇧🇷', position: 'Milieu', club: 'FC Barcelone', caps: 97, goals: 33, age: 46, status: 'Icône', accent: '#facc15', moment: 'Ovations au Bernabéu', year: '2005', description: 'Génie du dribble et joueur de spectacle, Ballon d’Or et champion du monde.' },
  { id: 13, name: 'Lionel Messi', country: 'Argentine', code: 'AR', flag: '🇦🇷', position: 'Attaquant', club: 'Inter Miami', caps: 193, goals: 112, age: 38, status: 'Icône', accent: '#60a5fa', moment: 'Soulevant la Coupe du monde', year: '2022', description: 'Champion du monde 2022 et Ballon d’Or recordman, référence absolue du football moderne.', momentStats: [{ value: '7', label: 'Buts au tournoi' }, { value: '3', label: 'Passes décisives' }, { value: '3', label: 'Homme du match' }] },
]

function App() {
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('Tous')
  const [position, setPosition] = useState('Toutes')
  const [selected, setSelected] = useState<Player | null>(null)

  const filtered = useMemo(() => players.filter((player) => {
    const matchesCountry = country === 'Tous' || player.country === country
    const matchesPosition = position === 'Toutes' || player.position === position
    const haystack = `${player.name} ${player.country} ${player.club}`.toLowerCase()
    return matchesCountry && matchesPosition && haystack.includes(query.toLowerCase())
  }), [country, position, query])

  const activeCountry = country === 'Tous' ? 'Toutes les nations' : country

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Akela accueil">
          <span className="brand-mark">A</span>
          <span>AKELA</span>
        </a>
        <nav className="nav-links" aria-label="Navigation principale">
          <a className="active" href="#joueurs">Joueurs</a>
          <a href="#nations">Nations</a>
          <a href="#moments">Moments</a>
        </nav>
        <button className="profile-button" type="button" aria-label="Profil">JM</button>
      </header>

      <main>
        <section className="hero" id="nations">
          <div className="hero-copy">
            <p className="eyebrow">Mondes & sélections</p>
            <h1>Chaque joueur<br />a une histoire.</h1>
            <p className="hero-text">Explorez les iconiques, les espoirs et ceux qui bâtissent l’histoire loin des projecteurs.</p>
            <a className="hero-action" href="#joueurs">
              Explorer les joueurs <span>→</span>
            </a>
          </div>
          <div className="hero-world">
            <div className="orbital orbit-one"></div>
            <div className="orbital orbit-two"></div>
            <div className="globe">
              <div className="globe-grid"></div>
              <span className="map-dot dot-one"></span>
              <span className="map-dot dot-two"></span>
              <span className="map-dot dot-three"></span>
            </div>
            <div className="hero-stat stat-top"><strong>213</strong><span>sélections</span></div>
            <div className="hero-stat stat-bottom"><strong>+1M</strong><span>histoires</span></div>
          </div>
        </section>

        <section className="directory" id="joueurs">
          <div className="directory-heading">
            <div>
              <p className="eyebrow">Le vestiaire</p>
              <h2>{activeCountry}</h2>
            </div>
            <span className="result-count">{filtered.length} joueur{filtered.length > 1 ? 's' : ''}</span>
          </div>

          <div className="country-strip" role="list" aria-label="Sélectionner une nation">
            {countries.map((item) => (
              <button
                type="button"
                role="listitem"
                key={item.code}
                className={country === item.name ? 'country-chip active' : 'country-chip'}
                onClick={() => setCountry(item.name)}
              >
                <span className="chip-flag">{item.flag}</span>
                <span>{item.name}</span>
              </button>
            ))}
          </div>

          <div className="filters">
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher un joueur ou un club"
                aria-label="Rechercher un joueur ou un club"
              />
            </label>
            <label className="select-wrap">
              <span>Poste</span>
              <select value={position} onChange={(event) => setPosition(event.target.value)}>
                {['Toutes', 'Attaquant', 'Milieu', 'Défenseur', 'Gardien'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>

          {filtered.length ? (
            <div className="player-grid">
              {filtered.map((player, index) => (
                <article
                  className="player-card"
                  key={player.id}
                  style={{ '--accent': player.accent, '--delay': `${index * 45}ms` } as React.CSSProperties}
                >
                  <button className="card-main" type="button" onClick={() => setSelected(player)}>
                    <div className="player-visual">
                      <span className="player-number">{String(player.id).padStart(2, '0')}</span>
                      <div className="portrait" aria-hidden="true">
                        <span>{player.name.split(' ').map((part) => part[0]).slice(-2).join('')}</span>
                      </div>
                      <span className={`status status-${player.status === 'Icône' ? 'icon' : player.status === 'Étoile' ? 'star' : 'new'}`}>
                        {player.status}
                      </span>
                    </div>
                    <div className="card-info">
                      <div className="nation-line"><span>{player.flag}</span>{player.country}</div>
                      <h3>{player.name}</h3>
                      <p>{player.position} · {player.club}</p>
                      <div className="card-stats">
                        <div><strong>{player.caps}</strong><span>Sélections</span></div>
                        <div><strong>{player.goals}</strong><span>Buts</span></div>
                        <div><strong>{player.age}</strong><span>Ans</span></div>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>◌</span>
              <h3>Aucun joueur trouvé</h3>
              <p>Essayez une autre nation, un autre poste ou une autre recherche.</p>
            </div>
          )}
        </section>
      </main>

      {selected && (
        <div className="drawer-backdrop" role="presentation" onMouseDown={() => setSelected(null)}>
          <aside className="player-drawer" role="dialog" aria-modal="true" aria-label={`Profil de ${selected.name}`} onMouseDown={(event) => event.stopPropagation()}>
            <button className="drawer-close" type="button" onClick={() => setSelected(null)} aria-label="Fermer">×</button>
            <div className="drawer-hero" style={{ '--accent': selected.accent } as React.CSSProperties}>
              <div className="drawer-portrait"><span>{selected.name.split(' ').map((part) => part[0]).slice(-2).join('')}</span></div>
              <div className="drawer-heading">
                <span className="drawer-flag">{selected.flag}</span>
                <p>{selected.country} · {selected.position}</p>
                <h2>{selected.name}</h2>
              </div>
            </div>
            <div className="drawer-body">
              <p className="drawer-description">{selected.description}</p>
              <div className="drawer-stats">
                <div><strong>{selected.caps}</strong><span>Sélections</span></div>
                <div><strong>{selected.goals}</strong><span>Buts</span></div>
                <div><strong>{selected.age}</strong><span>Âge</span></div>
              </div>
              <div className="moment" id="moments">
                <span className="moment-year">{selected.year}</span>
                <div>
                  <p>Moment glorieux</p>
                  <h3>{selected.moment}</h3>
                </div>
              </div>
              <div className="moment-stats" aria-label="Statistiques du moment glorieux">
                {(selected.momentStats ?? [
                  { value: String(selected.caps), label: 'Sélections' },
                  { value: String(selected.goals), label: 'Buts en carrière' },
                  { value: selected.year, label: 'Année' },
                ]).map((stat) => (
                  <div key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
              <div className="club-row">
                <span>Club actuel</span>
                <strong>{selected.club}</strong>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

export default App
