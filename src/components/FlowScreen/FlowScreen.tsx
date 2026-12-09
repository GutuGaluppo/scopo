import { useState } from 'react'
import { guides } from '../../data/guides'
import { steps } from '../../data/steps'
import { translate } from '../../domain/i18n'
import type { Answers, AnswerValue, Language, Question } from '../../types/brief'
import { stepPiece } from '../../data/pieces'
import { BrickIcon } from '../Brick/Brick'
import { ArrowRight, Question as QuestionIcon } from '../Icons/Icons'
import { GuideModal } from '../GuideModal/GuideModal'
import { QuestionField } from '../QuestionField/QuestionField'
import './flow-screen-style.css'

interface Props {
  language: Language
  step: number
  answers: Answers
  questions: Question[]
  onSet: (id: string, value: AnswerValue) => void
  onToggle: (id: string, value: string, max?: number) => void
  onNext: () => void
  onBack: () => void
}

export function FlowScreen({ language, step, answers, questions, onSet, onToggle, onNext, onBack }: Props) {
  const en = language === 1
  const current = steps[step]
  const [guideOpen, setGuideOpen] = useState(false)

  // Remember the previous step during render so the new one can enter from the side the user is heading to.
  const [shownStep, setShownStep] = useState(step)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  if (step !== shownStep) {
    setDirection(step > shownStep ? 'forward' : 'back')
    setShownStep(step)
  }

  return <main className="flow-screen">
    <div key={step} className="flow-screen__inner" data-direction={direction}>
      <header className="flow-screen__head">
        <span className="flow-screen__numeral tabular" aria-hidden="true">{step + 1}</span>
        <span className="flow-screen__callout" aria-hidden="true"><BrickIcon color={stepPiece(step)} w={2} d={1} size={34} /><b>1x</b></span>
        <h1><span className="sr-only">{en ? `Step ${step + 1} of ${steps.length}: ` : `Passo ${step + 1} de ${steps.length}: `}</span>{translate(current.title, language)}</h1>
      </header>
      {current.intro && <p className="flow-screen__intro">{translate(current.intro, language)}</p>}
      <button className="flow-screen__help" onClick={() => setGuideOpen(true)} aria-haspopup="dialog"><span aria-hidden="true"><QuestionIcon /></span>{en ? 'Explain this step in plain words' : 'Explicar esta etapa em palavras simples'}</button>
      {questions.map((question) => <QuestionField key={question.id} question={question} value={answers[question.id]} language={language} onSet={(value) => onSet(question.id, value)} onToggle={(value, max) => onToggle(question.id, value, max)} />)}
    </div>

    {/* Static while the step content changes above it */}
    <div className="flow-screen__bar">
      <div className="flow-screen__actions">
        <button className="btn btn--ghost" onClick={onBack}>{en ? 'Back' : 'Voltar'}</button>
        <button className="btn btn--quiet flow-screen__skip" onClick={onNext}>{en ? 'Skip this step' : 'Pular esta etapa'}</button>
        <button className="btn btn--primary flow-screen__next" onClick={onNext}>{step === steps.length - 1 ? (en ? 'Review' : 'Revisar') : (en ? 'Continue' : 'Continuar')}<ArrowRight /></button>
      </div>
    </div>

    <GuideModal open={guideOpen} language={language} context={`${en ? 'In plain words' : 'Em palavras simples'} · ${en ? 'Step' : 'Passo'} ${step + 1}`} title={translate(current.title, language)} guide={guides[current.key]} onClose={() => setGuideOpen(false)} />
  </main>
}
