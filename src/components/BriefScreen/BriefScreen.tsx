import { useEffect, useRef, useState } from 'react'
import { generateMarkdown, markdownLineKind } from '../../domain/markdown'
import type { Answers, Language } from '../../types/brief'
import { Check } from '../Icons/Icons'
import { FinishedModel } from '../LandingPage/scenes'
import './brief-screen-style.css'

interface Props { language: Language; answers: Answers; onEdit: () => void; onHome: () => void }

export function BriefScreen({ language, answers, onEdit, onHome }: Props) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(undefined)
  const en = language === 1
  const markdown = generateMarkdown(answers, language)
  const lines = markdown.split('\n')

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    await navigator.clipboard.writeText(markdown)
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }
  const download = () => {
    const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'PROJECT_BRIEF.md'
    link.click()
    URL.revokeObjectURL(url)
  }
  return <main className="brief-screen">
    <div className="brief-screen__inner">
      <header className="brief-screen__header">
        <div>
          <h1>{en ? 'Your brief is built.' : 'Seu briefing está montado.'}</h1>
          <p>{en ? 'Hand this file to whoever builds the site. It is a plain text document, ready to start the work.' : 'Entregue este arquivo a quem vai construir o site. É um documento de texto simples, pronto para começar o trabalho.'}</p>
        </div>
        <div className="brief-screen__actions">
          {/* Both labels share one cell; a blur bridges the swap so it reads as one morph */}
          <button className="btn btn--primary brief-screen__copy" data-copied={copied || undefined} onClick={copy}>
            <span className="brief-screen__copy-label" aria-hidden={copied}>{en ? 'Copy the text' : 'Copiar o texto'}</span>
            <span className="brief-screen__copy-label brief-screen__copy-label--done" aria-hidden={!copied}><Check />{en ? 'Copied' : 'Copiado'}</span>
          </button>
          <button className="btn btn--ghost" onClick={download}>{en ? 'Download the file' : 'Baixar o arquivo'}</button>
          <button className="btn btn--ghost" onClick={onEdit}>{en ? 'Edit answers' : 'Editar respostas'}</button>
          <button className="btn btn--quiet" onClick={onHome}>{en ? 'Start over' : 'Recomeçar'}</button>
        </div>
        <div className="brief-screen__model" aria-hidden="true"><FinishedModel /></div>
        <span className="brief-screen__status" role="status">{copied ? (en ? 'Text copied to clipboard' : 'Texto copiado para a área de transferência') : ''}</span>
      </header>
      <section className="brief-screen__document" aria-label="PROJECT_BRIEF.md">
        <div className="brief-screen__bar"><strong>PROJECT_BRIEF.md</strong><small>{lines.length} {en ? 'lines' : 'linhas'}</small></div>
        <ol className="brief-screen__lines">
          {lines.map((line, index) => <li key={index} className={`brief-screen__line brief-screen__line--${markdownLineKind(line)}`}>{line || ' '}</li>)}
        </ol>
      </section>
    </div>
  </main>
}
