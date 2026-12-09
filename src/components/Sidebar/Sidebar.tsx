import { allNavigationSteps, steps } from '../../data/steps'
import { translate } from '../../domain/i18n'
import { stepPiece } from '../../data/pieces'
import { BrandMark } from '../Brick/Brick'
import { Check } from '../Icons/Icons'
import { LanguageSelect } from '../LanguageSelect/LanguageSelect'
import type { Answers, Language, Screen } from '../../types/brief'
import './sidebar-style.css'

interface Props {
  language: Language
  screen: Screen
  currentStep: number
  answers: Answers
  progress: number
  onGo: (step: number) => void
  onLanguageChange: (language: Language) => void
  onHome: () => void
}

export function Sidebar({ language, screen, currentStep, answers, progress, onGo, onLanguageChange, onHome }: Props) {
  const en = language === 1
  const isComplete = (index: number) => index < steps.length && steps[index].questions.some((question) => {
    const answer = answers[question.id]
    return Array.isArray(answer) ? answer.length > 0 : Boolean(answer)
  })
  return (
    <aside className="sidebar">
      <div className="sidebar__summary">
        <button className="sidebar__brand" onClick={onHome} aria-label={en ? 'Brief Builder, back to start page' : 'Brief Builder, voltar à página inicial'}><BrandMark size={26} />Brief Builder</button>
        <div className="sidebar__progress-label">
          <span>{en ? 'Built so far' : 'Montado até agora'}</span>
          <strong className="tabular">{progress}<small>%</small></strong>
        </div>
        <div className="sidebar__progress" role="progressbar" aria-label={en ? 'Brief progress' : 'Progresso do briefing'} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          {steps.map((step, index) => <span key={step.key} className={`sidebar__slot sidebar__slot--${stepPiece(index)}`} data-placed={isComplete(index) || undefined} />)}
        </div>
      </div>
      <nav className="sidebar__nav" aria-label={en ? 'Brief steps' : 'Etapas do briefing'}>
        {allNavigationSteps.map((step, index) => {
          const active = screen === 'flow' ? index === currentStep : index === steps.length
          return <button key={step.key} className={active ? 'sidebar__item sidebar__item--active' : 'sidebar__item'} onClick={() => index < steps.length ? onGo(index) : undefined} disabled={index === steps.length && screen === 'flow'} aria-current={active ? 'step' : undefined}>
            <span className="sidebar__number tabular">{index + 1}</span>
            <span className="sidebar__label">{translate(step.label, language)}</span>
            <span className={isComplete(index) ? 'sidebar__tick sidebar__tick--visible' : 'sidebar__tick'} aria-hidden="true"><Check /></span>
            {isComplete(index) && <span className="sr-only">{en ? '(answered)' : '(respondido)'}</span>}
          </button>
        })}
      </nav>
      <footer className="sidebar__footer">
        <LanguageSelect language={language} onChange={onLanguageChange} />
        <button className="sidebar__restart" onClick={onHome}>{en ? 'Start over' : 'Recomeçar'}</button>
      </footer>
    </aside>
  )
}
