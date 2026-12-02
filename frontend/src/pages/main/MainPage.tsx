import { logger } from '../../../logger/logger';
import { config } from '../../config/config';
import { Scale, PanelLeftOpen, Shuffle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function MainPage() {
  const { t } = useTranslation('main');

  return (
    <div className="mx-auto max-w-xl p-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          {t('welcome.welcome-to')}
          <span className="text-indigo-600">SkoreFlow</span>
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          {t('welcome.natural-lifecycle')}
        </p>
      </div>

      {/* Separator */}
      <hr className="my-6 border-gray-200" />

      {/* Acronym S-K-O-R-E */}
      <dl className="space-y-4">
        <div className="flex items-start gap-3">
          <dt className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-indigo-600 text-sm font-bold text-white">
            S
          </dt>
          <dd>
            <strong className="text-sm font-semibold text-gray-900">
              {t('skore.score')} —{' '}
            </strong>
            <span className="text-xs text-gray-600">{t('skore.score-t')}</span>
          </dd>
        </div>

        <div className="flex items-start gap-3">
          <dt className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-indigo-600 text-sm font-bold text-white">
            K
          </dt>
          <dd>
            <strong className="text-sm font-semibold text-gray-900">
              {t('skore.keep')} —{' '}
            </strong>
            <span className="text-xs text-gray-600">{t('skore.keep-t')}</span>
          </dd>
        </div>

        <div className="flex items-start gap-3">
          <dt className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-indigo-600 text-sm font-bold text-white">
            O
          </dt>
          <dd>
            <strong className="text-sm font-semibold text-gray-900">
              {t('skore.organize')} —{' '}
            </strong>
            <span className="text-xs text-gray-600">
              {t('skore.organize-t')}
            </span>
          </dd>
        </div>

        <div className="flex items-start gap-3">
          <dt className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-indigo-600 text-sm font-bold text-white">
            R
          </dt>
          <dd>
            <strong className="text-sm font-semibold text-gray-900">
              {t('skore.remark')} —{' '}
            </strong>
            <span className="text-xs text-gray-600">{t('skore.remark-t')}</span>
          </dd>
        </div>

        <div className="flex items-start gap-3">
          <dt className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-indigo-600 text-sm font-bold text-white">
            E
          </dt>
          <dd>
            <strong className="text-sm font-semibold text-gray-900">
              {t('skore.exchange')} —{' '}
            </strong>
            <span className="text-xs text-gray-600">
              {t('skore.exchange-t')}
            </span>
          </dd>
        </div>
      </dl>

      {/* Summary feed */}
      <div className="mt-8 rounded-lg bg-gray-50 p-4 text-sm text-center border border-gray-200">
        <div className="flex items-center gap-1.5 font-semibold text-gray-800">
          <Shuffle className="h-3.5 w-3.5 shrink-0 text-gray-500" />
          <span>{t('flow')}</span>
        </div>

        <p className="mt-1 text-sm font-semibold text-indigo-900">
          Score <span className="text-indigo-400">→</span> Keep{' '}
          <span className="text-indigo-400">→</span> Organize{' '}
          <span className="text-indigo-400">→</span> Remark{' '}
          <span className="text-indigo-400">→</span> Exchange
        </p>
      </div>
    </div>
  );
}
