import { useEffect, useRef, useState, type FormEvent } from 'react'
import { howItWorks, plainWordsPoints } from '../../data/landing'
import { stepPiece } from '../../data/pieces'
import { sampleAnswers } from '../../data/sample'
import { steps } from '../../data/steps'
import { translate } from '../../domain/i18n'
import { generateMarkdown, markdownLineKind } from '../../domain/markdown'
import { BrandMark, BrickIcon } from '../Brick/Brick'
import { ArrowRight, Check, Question } from '../Icons/Icons'
import { LanguageSelect } from '../LanguageSelect/LanguageSelect'
import type { Language } from '../../types/brief'
import { FinishedModel, HeroScene, KEY_PIECES, PIECES, STAGE_NEW, StageScene, type PieceId } from './scenes'
import './landing-page-style.css'

interface Props {
  language: Language
  onLanguageChange: (language: Language) => void
  onStart: (name?: string) => void
  onDemo: () => void
}

/* Each numbered piece of the finished model, and the brief section it becomes */
const KEY_SECTIONS: Record<PieceId, { heading: string; label: string }> = {
  hero: { heading: '## Project Overview', label: 'O projeto em poucas linhas|The project in a few lines' },
  header: { heading: '## Goals', label: 'O que o site precisa conseguir|What the site has to achieve' },
  image: { heading: '## Content Strategy', label: 'Textos, fotos e tom de voz|Copy, photos and tone of voice' },
  text: { heading: '## Sitemap', label: 'As páginas do site|The pages of the site' },
  footer: { heading: '## Recommended Stack', label: 'Tecnologia sugerida|Suggested technology' },
}
const EXCERPT_LINES = 3

interface DocLine { n: number; text: string }

function excerptsFrom(markdown: string) {
  const lines = markdown.split('\n')
  return KEY_PIECES.flatMap((id, index) => {
    const start = lines.findIndex((line) => line.trim() === KEY_SECTIONS[id].heading)
    if (start < 0) return []
    const body: DocLine[] = []
    for (let i = start + 1; i < lines.length && body.length < EXCERPT_LINES; i += 1) {
      if (lines[i].startsWith('## ')) break
      if (lines[i].trim()) body.push({ n: i + 1, text: lines[i] })
    }
    return [{ id, key: index + 1, heading: { n: start + 1, text: lines[start] }, body }]
  })
}

function PieceCallout({ ids, size = 36 }: { ids: PieceId[]; size?: number }) {
  return (
    <span className="callout" aria-hidden="true">
      {ids.map((id) => {
        const spec = PIECES[id]
        return <span key={id} className="callout__item"><BrickIcon color={spec.color} w={spec.w} d={spec.d} h={spec.h} studs={spec.studs} size={size} /><b>1x</b></span>
      })}
    </span>
  )
}

export function LandingPage({ language, onLanguageChange, onStart, onDemo }: Props) {
  const en = language === 1
  const rootRef = useRef<HTMLDivElement>(null)
  const [name, setName] = useState('')
  const [focused, setFocused] = useState(false)
  const placed = focused || name.trim().length > 0
  const excerpts = excerptsFrom(generateMarkdown(sampleAnswers, language))

  // Frames already on screen at load stay drawn; only those below the fold wait to drop in.
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.removeAttribute('data-pending')
        entry.target.setAttribute('data-revealed', '')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -15% 0px' })
    root.querySelectorAll('[data-reveal]').forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return
      element.setAttribute('data-pending', '')
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onStart(name)
  }

  return (
    <div className="landing stud-grid" ref={rootRef}>
      <header className="landing__header">
        <a className="landing__brand" href="#top"><BrandMark size={28} />Brief Builder</a>
        <span className="landing__count tabular">{steps.length} {en ? 'steps' : 'passos'}</span>
        <nav className="landing__nav" aria-label={en ? 'Page sections' : 'Seções da página'}>
          <a href="#how">{en ? 'How it works' : 'Como funciona'}</a>
          <a href="#plain-words">{en ? 'No jargon' : 'Sem jargão'}</a>
          <a href="#result">{en ? 'What you get' : 'O que você recebe'}</a>
        </nav>
        <LanguageSelect language={language} onChange={onLanguageChange} />
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__copy">
            <div className="hero__step" aria-hidden="true">
              <span className="hero__numeral">1</span>
              <PieceCallout ids={['hero']} size={64} />
            </div>
            <h1>{en ? 'Your website, piece by piece.' : 'Seu site, peça por peça.'}</h1>
            <p className="hero__lead">{en ? `Describe the site the way you talk about it. Every answer becomes a piece of the brief a developer needs: ${steps.length} plain steps, about 12 minutes.` : `Descreva o site do jeito que você fala sobre ele. Cada resposta vira uma peça do briefing que o desenvolvedor precisa: ${steps.length} passos simples, cerca de 12 minutos.`}</p>

            <form className="hero__form" onSubmit={submit}>
              <label htmlFor="hero-name">{en ? 'What is the project called?' : 'Qual é o nome do projeto?'}</label>
              <div className="hero__field">
                <input
                  id="hero-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder={en ? 'Aurora Clinic' : 'Clínica Aurora'}
                  autoComplete="off"
                />
                <button className="btn btn--primary" type="submit">{en ? 'Step 1' : 'Passo 1'}<ArrowRight /></button>
              </div>
              <p className="hero__hint">{en ? 'No sign-up. Your answers stay on this device.' : 'Sem cadastro. Suas respostas ficam neste dispositivo.'}</p>
            </form>
            <button className="btn btn--quiet hero__demo" onClick={onDemo}>{en ? 'Or see a finished brief first' : 'Ou veja antes um briefing montado'}</button>
          </div>

          <div className="hero__build">
            <HeroScene placed={placed} label={en ? 'A website drawn as bricks on a baseplate: a header plate, an image tile and a text tile, a footer plate. The red hero block waits above its place on a dashed arrow.' : 'Um site desenhado como peças sobre uma base: placa de cabeçalho, uma peça de imagem e uma de texto, placa de rodapé. O bloco vermelho principal espera acima do seu lugar, sobre uma seta tracejada.'} />
            <aside className="inventory" aria-label={en ? 'In this brief' : 'Neste briefing'}>
              <h2>{en ? 'In this brief' : 'Neste briefing'}</h2>
              <ul className="inventory__pieces" aria-hidden="true">
                {steps.map((step, index) => <li key={step.key}><BrickIcon color={stepPiece(index)} w={2} d={1} size={24} /></li>)}
              </ul>
              <dl>
                <div><dt>{en ? 'Steps' : 'Passos'}</dt><dd className="tabular">{steps.length}x</dd></div>
                <div><dt>{en ? 'Review' : 'Revisão'}</dt><dd className="tabular">1x</dd></div>
                <div><dt>{en ? 'Final document' : 'Documento final'}</dt><dd className="tabular">1x</dd></div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="how" className="how">
          <div className="how__head">
            <h2>{en ? 'Four steps, not one technical word.' : 'Quatro passos, nenhuma palavra técnica.'}</h2>
            <p>{en ? 'The brief is built the way a model is: one piece at a time, in order, and you always see where the next one goes.' : 'O briefing é montado como um modelo: uma peça por vez, em ordem, e você sempre vê onde entra a próxima.'}</p>
          </div>
          <ol className="spread">
            {howItWorks.map((item, index) => (
              <li key={item.title} className="spread__frame" data-reveal>
                <div className="spread__top">
                  <span className="spread__numeral" aria-hidden="true">{index + 1}</span>
                  <PieceCallout ids={STAGE_NEW[index]} size={34} />
                </div>
                <StageScene stage={index} />
                <div className="spread__text">
                  <h3>{translate(item.title, language)}</h3>
                  <p>{translate(item.text, language)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="plain-words" className="plain">
          <div className="plain__copy">
            <h2>{en ? 'Stuck on a question? Tap the question mark.' : 'Travou numa pergunta? Toque no ponto de interrogação.'}</h2>
            <p>{en ? 'Not sure what a CMS, SEO or hosting is? That is fine. Every step has a button that opens a window explaining what is being asked, and why, with an everyday example.' : 'Não sabe o que é CMS, SEO ou hospedagem? Tudo bem. Toda etapa tem um botão que abre uma janela explicando o que está sendo perguntado, e por quê, com um exemplo do dia a dia.'}</p>
            <ul>{plainWordsPoints.map((point) => <li key={point}><span className="plain__tick" aria-hidden="true"><Check /></span>{translate(point, language)}</li>)}</ul>
          </div>
          <div className="plain__demo" aria-hidden="true">
            <div className="zoom">
              <span className="zoom__lens"><span className="help-chip"><span><Question /></span>{en ? 'Explain this step' : 'Explicar esta etapa'}</span></span>
            </div>
            <div className="plain__card">
              <strong>{en ? 'Who will edit the content?' : 'Quem vai editar o conteúdo?'}</strong>
              <span className="plain__card-label">{en ? 'In plain words · Technology' : 'Em palavras simples · Tecnologia'}</span>
              <p>{en ? 'A CMS is the dashboard where text and photos are changed without touching code. Here you say who will use it.' : 'CMS é o painel onde se trocam textos e fotos sem mexer em código. Aqui você diz quem vai usá-lo.'}</p>
              <p className="plain__example"><b>{en ? 'Example' : 'Exemplo'}</b>{en ? 'The receptionist updates opening hours in two clicks.' : 'A recepcionista atualiza o horário de atendimento em dois cliques.'}</p>
            </div>
          </div>
        </section>

        <section id="result" className="result">
          <h2>{en ? 'Every piece of the model becomes a section of the document.' : 'Cada peça do modelo vira uma seção do documento.'}</h2>
          <div className="result__page">
            <figure className="result__model">
              <FinishedModel keys label={en ? 'The finished website model, with numbered call-outs on the header, hero, image, text and footer pieces.' : 'O modelo do site pronto, com chamadas numeradas no cabeçalho, bloco principal, imagem, texto e rodapé.'} />
              <figcaption>{en ? 'Excerpts of the brief generated from the example answers (Aurora Clinic). You copy it or download it as PROJECT_BRIEF.md.' : 'Trechos do briefing gerado com as respostas de exemplo (Clínica Aurora). Você copia ou baixa como PROJECT_BRIEF.md.'}</figcaption>
            </figure>
            <ol className="result__doc">
              {excerpts.map((excerpt) => (
                <li key={excerpt.id} className="result__section">
                  <div className="result__key"><span className="key-badge" aria-hidden="true">{excerpt.key}</span><strong>{translate(KEY_SECTIONS[excerpt.id].label, language)}</strong></div>
                  <div className="result__lines" aria-hidden="true">
                    {[excerpt.heading, ...excerpt.body].map((line) => (
                      <div key={line.n} className={`doc-line doc-line--${markdownLineKind(line.text)}`}><span className="doc-line__n tabular">{line.n}</span>{line.text}</div>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="final">
          <div className="final__copy">
            <h2>{en ? 'Ready to build yours?' : 'Pronto para montar o seu?'}</h2>
            <p>{en ? 'It takes about 12 minutes. Your progress is saved on this device.' : 'Leva cerca de 12 minutos. Seu progresso fica salvo neste dispositivo.'}</p>
            <div className="final__actions">
              <button className="btn btn--primary" onClick={() => onStart()}>{en ? 'Start a brief' : 'Começar um briefing'}<ArrowRight /></button>
              <button className="btn btn--ghost" onClick={onDemo}>{en ? 'See a filled example' : 'Ver exemplo preenchido'}</button>
            </div>
          </div>
          <span className="final__numeral tabular" aria-hidden="true">{steps.length}</span>
        </section>
      </main>

      <footer className="landing__footer">
        <span className="landing__brand"><BrandMark size={24} />Brief Builder</span>
        <span>{en ? 'Plain questions in. Developer-ready brief out.' : 'Perguntas simples entram. Briefing pronto sai.'}</span>
      </footer>
    </div>
  )
}
