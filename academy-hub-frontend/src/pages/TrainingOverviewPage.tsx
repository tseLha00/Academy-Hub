import {
  CheckCircle2,
  ChevronDown,
  Circle,
  Ellipsis,
  Play,
  Plus,
  Search,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import './TrainingOverviewPage.css'

const STATUS_COLUMNS = [
  { id: 'planned', labelKey: 'trainingOverview.columns.planned', icon: Circle },
  { id: 'in-progress', labelKey: 'trainingOverview.columns.inProgress', icon: Play },
  { id: 'completed', labelKey: 'trainingOverview.columns.completed', icon: CheckCircle2 },
] as const

export function TrainingOverviewPage() {
  const { t } = useTranslation()

  return (
    <section className="training-overview">
      <header className="training-overview-header">
        <div>
          <h1>{t('trainingOverview.title')}</h1>
          <p>{t('trainingOverview.subtitle')}</p>
        </div>
        <button type="button" className="training-add-button">
          <Plus size={20} aria-hidden="true" />
          {t('trainingOverview.addTraining')}
        </button>
      </header>

      <div className="training-tabs" role="tablist" aria-label={t('trainingOverview.tabsLabel')}>
        <button type="button" role="tab" aria-selected="true" className="training-tab is-active">
          {t('trainingOverview.myTrainings')}
        </button>
        <button type="button" role="tab" aria-selected="false" className="training-tab">
          {t('trainingOverview.myRequests')}
        </button>
      </div>

      <div className="training-overview-toolbar">
        <label className="training-category-filter">
          <span>{t('trainingOverview.category')}</span>
          <div className="training-category-select">
            <select aria-label={t('trainingOverview.category')} defaultValue="all">
              <option value="all">{t('trainingOverview.allCategories')}</option>
            </select>
            <ChevronDown size={18} aria-hidden="true" />
          </div>
        </label>

        <label className="training-search">
          <Search size={19} aria-hidden="true" />
          <input
            type="search"
            aria-label={t('trainingOverview.searchPlaceholder')}
            placeholder={t('trainingOverview.searchPlaceholder')}
          />
        </label>
      </div>

      <div className="training-status-board">
        {STATUS_COLUMNS.map(({ id, labelKey, icon: Icon }) => {
          const label = t(labelKey)

          return (
            <section
              key={id}
              className={`training-status-column training-status-column--${id}`}
              aria-labelledby={`training-status-${id}`}
            >
              <header className="training-status-heading">
                <Icon size={20} aria-hidden="true" />
                <h2 id={`training-status-${id}`}>
                  {label} <span>(0)</span>
                </h2>
                <button
                  type="button"
                  className="training-status-options"
                  aria-label={`${t('trainingOverview.columnOptions')} ${label}`}
                >
                  <Ellipsis size={20} aria-hidden="true" />
                </button>
              </header>
              <div className="training-status-content">
                <p className="training-status-empty">{t('trainingOverview.empty')}</p>
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}
