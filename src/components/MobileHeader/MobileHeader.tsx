import { allNavigationSteps } from '../../data/steps'
import { translate } from '../../domain/i18n'
import { ArrowLeft } from '../Icons/Icons'
import { LanguageSelect } from '../LanguageSelect/LanguageSelect'
import type { Language, Screen } from '../../types/brief'
import './mobile-header-style.css'

interface Props { language: Language; screen: Screen; currentStep: number; progress: number; onBack: () => void; onLanguageChange: (language: Language) => void }

export function MobileHeader({ language, screen, currentStep, progress, onBack, onLanguageChange }: Props) {
  const en = language === 1
  const total = allNavigationSteps.length
  const label = screen === 'flow' ? translate(allNavigationSteps[currentStep].label, language) : screen === 'review' ? translate(allNavigationSteps.at(-1)!.label, language) : 'PROJECT_BRIEF.md'
  const count = screen === 'flow' ? `${currentStep + 1}/${total}` : screen === 'review' ? `${total}/${total}` : null
  const value = screen === 'review' || screen === 'brief' ? 100 : progress
  return <header className="mobile-header">
    <div className="mobile-header__row">
      <button onClick={onBack} aria-label={en ? 'Back' : 'Voltar'}><ArrowLeft /></button>
      <strong>{label}{count && <span>{count}</span>}</strong>
      <LanguageSelect language={language} onChange={onLanguageChange} />
    </div>
    <div className="mobile-header__progress"><span style={{ transform: `scaleX(${value / 100})` }} /></div>
  </header>
}
