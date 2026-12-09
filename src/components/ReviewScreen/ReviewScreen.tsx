import { recommendArchitecture } from '../../domain/architecture'
import { buildReviewGroups } from '../../domain/review'
import type { Answers, Language } from '../../types/brief'
import { allNavigationSteps } from '../../data/steps'
import { ArrowRight } from '../Icons/Icons'
import './review-screen-style.css'

interface Props { language: Language; answers: Answers; onEdit: (step: number) => void; onGenerate: () => void; onBack: () => void }

export function ReviewScreen({ language, answers, onEdit, onGenerate, onBack }: Props) {
  const en = language === 1
  const groups = buildReviewGroups(answers, language)
  const architecture = recommendArchitecture(answers, language)
  return <main className="review-screen">
    <div className="review-screen__inner">
      <header className="review-screen__head">
        <span className="review-screen__numeral tabular" aria-hidden="true">{allNavigationSteps.length}</span>
        <h1>{en ? 'Your website, assembled' : 'Seu site, montado'}</h1>
      </header>
      <p className="review-screen__intro">{en ? 'Everything you told us, grouped. Edit anything before generating the brief.' : 'Tudo o que você respondeu, agrupado. Edite o que quiser antes de gerar o briefing.'}</p>
      {groups.length ? <div className="review-screen__cards">{groups.map((group) => <article key={group.title}>
        <header><span><b className="tabular">{group.step + 1}</b>{group.title}</span><button onClick={() => onEdit(group.step)}>{en ? 'Edit' : 'Editar'}</button></header>
        {group.rows.map((row) => <div className="review-screen__row" key={row.label}><small>{row.label}</small><p>{row.value}</p></div>)}
      </article>)}</div> : <div className="review-screen__empty">{en ? 'No answers yet. Go back and start your brief.' : 'Ainda não há respostas. Volte e comece seu briefing.'}</div>}
      <section className="review-screen__architecture">
        <div className="review-screen__architecture-head">
          <h2>{en ? 'Recommended architecture' : 'Arquitetura recomendada'}</h2>
          <p>{en ? 'Derived from your answers. These are suggestions, not irreversible decisions.' : 'Derivada das suas respostas. São sugestões, não decisões irreversíveis.'}</p>
        </div>
        <div className="review-screen__stack">{architecture.map((item) => <article key={item.role}><small>{item.role}</small><strong>{item.pick}</strong><p>{item.why}</p></article>)}</div>
      </section>
      <div className="review-screen__actions">
        <button className="btn btn--ghost" onClick={onBack}>{en ? 'Back' : 'Voltar'}</button>
        <button className="btn btn--primary" onClick={onGenerate}>{en ? 'Generate project brief' : 'Gerar briefing do projeto'}<ArrowRight /></button>
      </div>
    </div>
  </main>
}
