import { useLanguage } from '../LanguageContext'

// mêmes coordonnées que l'icône de l'app Orion
const stars = [
  { x: 20.39, y: 15.36, r: 3.68, color: '#ffb35c' },
  { x: 37.55, y: 17.78, r: 3.06 },
  { x: 31.84, y: 9.6, r: 2.15 },
  { x: 28.62, y: 36.73, r: 2.99 },
  { x: 31.22, y: 35.04, r: 3.04 },
  { x: 33.62, y: 32.98, r: 2.74 },
  { x: 24.62, y: 54.4, r: 2.84 },
  { x: 43.61, y: 51.04, r: 3.88, color: '#9cc4ff' },
]

const links = [[2, 0], [2, 1], [0, 3], [1, 5], [3, 4], [4, 5], [3, 6], [5, 7]]

const repos = [
  { name: 'API', stack: 'Java 25 · Spring Boot 4', commits: 309, tests: 757 },
  { name: 'Web', stack: 'React · TypeScript', commits: 91, tests: 349 },
  { name: 'Mobile', stack: 'Flutter · Dart', commits: 161, tests: 245 },
]

function OrionPanel() {
  const { lang, t } = useLanguage()
  const o = t.projects.orion
  const format = (n) => n.toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA')
  const totalTests = repos.reduce((sum, repo) => sum + repo.tests, 0)

  return (
    <div className="mission-visual orion-panel">
      <svg className="orion-sky" viewBox="12 4 40 56" aria-hidden="true">
        {links.map(([a, b], i) => (
          <line
            key={i}
            x1={stars[a].x}
            y1={stars[a].y}
            x2={stars[b].x}
            y2={stars[b].y}
            pathLength="1"
            style={{ '--i': i }}
          />
        ))}
        {stars.map((star, i) => (
          <circle
            key={i}
            cx={star.x}
            cy={star.y}
            r={star.r * 0.6}
            fill="currentColor"
            style={{ '--i': i, color: star.color || '#e8eeff' }}
          />
        ))}
      </svg>

      <div className="orion-telemetry">
        <p className="orion-total">
          3 {o.repos} · ~560 commits · {format(totalTests)} {o.tests}
        </p>
        <p className="orion-caption">{o.testsShare}</p>
        <ul>
          {repos.map((repo) => {
            const share = Math.round((repo.tests / totalTests) * 100)
            return (
              <li key={repo.name}>
                <div className="orion-repo">
                  <strong>{repo.name}</strong>
                  <span>{repo.stack}</span>
                </div>
                <div className="orion-bar">
                  <span style={{ '--w': `${share}%` }} />
                </div>
                <span className="orion-count">
                  <b>{format(repo.tests)} {o.tests}</b> ({lang === 'fr' ? `${share} %` : `${share}%`}) · {repo.commits} commits
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default OrionPanel
