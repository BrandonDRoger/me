import { useLanguage } from '../LanguageContext'
import useReveal from '../useReveal'
import java from '../assets/logos/java.svg'
import csharp from '../assets/logos/csharp.svg'
import kotlin from '../assets/logos/kotlin.svg'
import javascript from '../assets/logos/javascript.svg'
import html5 from '../assets/logos/html5.svg'
import css3 from '../assets/logos/css3.svg'
import c from '../assets/logos/c.svg'
import spring from '../assets/logos/spring.svg'
import dotnet from '../assets/logos/dotnet.svg'
import react from '../assets/logos/react.svg'
import flutter from '../assets/logos/flutter.svg'
import sqlserver from '../assets/logos/sqlserver.svg'
import mysql from '../assets/logos/mysql.svg'
import postgresql from '../assets/logos/postgresql.svg'
import linux from '../assets/logos/linux.svg'
import windows from '../assets/logos/windows.svg'
import git from '../assets/logos/git.svg'
import gitlab from '../assets/logos/gitlab.svg'
import github from '../assets/logos/github.svg'
import cisco from '../assets/logos/cisco.svg'
import claude from '../assets/logos/claude.svg'
import google from '../assets/logos/google.svg'
import microsoft from '../assets/logos/microsoft.svg'
import typescript from '../assets/logos/typescript.svg'
import dart from '../assets/logos/dart.svg'
import hibernate from '../assets/logos/hibernate.svg'
import vite from '../assets/logos/vite.svg'
import ubuntu from '../assets/logos/ubuntu.svg'
import nginx from '../assets/logos/nginx.svg'
import githubactions from '../assets/logos/githubactions.svg'
import firebase from '../assets/logos/firebase.svg'
import junit from '../assets/logos/junit.svg'
import vitest from '../assets/logos/vitest.svg'
import Astro from './Astro'

function Skills() {
  const { t } = useLanguage()
  const ref = useReveal()
  const s = t.skills

  const categories = [
    {
      title: s.languages,
      items: [
        { name: 'Java', logo: java },
        { name: 'C#', logo: csharp },
        { name: 'Kotlin', logo: kotlin },
        { name: 'JavaScript', logo: javascript },
        { name: 'TypeScript', logo: typescript },
        { name: 'Dart', logo: dart },
        { name: 'HTML5', logo: html5 },
        { name: 'CSS', logo: css3 },
        { name: 'C', logo: c },
      ],
    },
    {
      title: s.frameworks,
      items: [
        { name: 'Spring Boot', logo: spring },
        { name: 'ASP.NET', logo: dotnet },
        { name: 'React', logo: react },
        { name: 'Flutter', logo: flutter },
        { name: 'Hibernate', logo: hibernate },
        { name: 'Vite', logo: vite },
      ],
      extras: s.frameworksExtras,
    },
    {
      title: s.databases,
      items: [
        { name: 'PostgreSQL', logo: postgresql },
        { name: 'SQL Server', logo: sqlserver },
        { name: 'MySQL', logo: mysql },
      ],
      extras: s.databasesExtras,
    },
    {
      title: s.network,
      items: [
        { name: 'Linux', logo: linux },
        { name: 'Ubuntu', logo: ubuntu },
        { name: 'Nginx', logo: nginx },
        { name: 'Windows Server', logo: windows },
        { name: 'Cisco', logo: cisco },
      ],
      extras: s.networkExtras,
    },
    {
      title: s.ai,
      items: [{ name: 'Claude', logo: claude }],
      extras: s.aiExtras,
    },
    {
      title: s.tools,
      items: [
        { name: 'Git', logo: git },
        { name: 'GitHub', logo: github },
        { name: 'GitLab', logo: gitlab },
        { name: 'GitHub Actions', logo: githubactions },
        { name: 'Firebase', logo: firebase },
        { name: 'JUnit', logo: junit },
        { name: 'Vitest', logo: vitest },
      ],
      extras: s.toolsExtras,
    },
    {
      title: s.security,
      items: [],
      extras: s.securityExtras,
      wide: true,
    },
  ]

  const certifications = [
    { name: s.googleCert, issuer: 'Google', logo: google },
    { name: 'Microsoft Certified: DevOps Engineer Expert', issuer: 'Microsoft', logo: microsoft },
  ]

  return (
    <section id="skills" className="section reveal" ref={ref}>
      <Astro id="moon" />
      <Astro id="mercury" />
      <Astro id="uranus" />
      <Astro id="quasar" />
      <h2 data-ghost={s.ghost}>{s.title}</h2>
      <div className="skills-grid">
        {categories.map((cat) => (
          <div className={cat.wide ? 'skill-card wide' : 'skill-card'} key={cat.title}>
            <h3>{cat.title}</h3>
            {cat.items.length > 0 && (
              <ul className="logo-grid">
                {cat.items.map((item) => (
                  <li key={item.name}>
                    <img src={item.logo} alt="" />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            )}
            {cat.extras && (
              <ul className="tags">
                {cat.extras.map((extra) => (
                  <li key={extra}>{extra}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <div className="skill-card certs">
          <h3>{s.certs}</h3>
          <ul className="cert-list">
            {certifications.map((cert) => (
              <li key={cert.issuer}>
                <span className="cert-patch">
                  <img src={cert.logo} alt="" />
                </span>
                <div>
                  <strong>{cert.name}</strong>
                  <span className="cert-issuer">{cert.issuer}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Skills
