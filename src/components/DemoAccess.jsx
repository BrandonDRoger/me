import { useState } from 'react'
import { useLanguage } from '../LanguageContext'
import copyText from '../copyText'

// comptes de l'école d'essai d'Orion (données fictives)
const accounts = [
  { role: 'principal', login: 'directeur@essai.test', password: 'password123' },
  { role: 'teacher', login: 'prof@essai.test', password: 'password123' },
]

function CopyButton({ value, label }) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  function copy() {
    copyText(value).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <button type="button" className="demo-copy" onClick={copy} aria-label={`${t.demo.copy} ${label}`}>
      {copied ? '✓' : t.demo.copy}
    </button>
  )
}

function DemoAccess() {
  const { t } = useLanguage()
  const d = t.demo

  return (
    <div className="demo-access">
      <span className="demo-title">{d.title}</span>
      <ul>
        {accounts.map((account) => (
          <li key={account.login}>
            <strong>{d[account.role]}</strong>
            <div className="demo-field">
              <span>{d.login}</span>
              <code>{account.login}</code>
              <CopyButton value={account.login} label={d.login} />
            </div>
            <div className="demo-field">
              <span>{d.password}</span>
              <code>{account.password}</code>
              <CopyButton value={account.password} label={d.password} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DemoAccess
