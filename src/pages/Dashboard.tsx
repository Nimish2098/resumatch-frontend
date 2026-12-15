import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  IconArrowUpRight,
  IconChartLine,
  IconFileText,
  IconTrendingUp,
  IconUpload,
} from '@tabler/icons-react'
import { apiFetch } from '../api/apiFetch'
import { formatDate } from '../utils/format'
import type { AnalysisResult } from '../types'
import './Dashboard.css'

const clean = (value: string) => value.replaceAll('_', ' ')

type DashboardPageProps = {
  token: string
  userName?: string
}

export default function Dashboard({ token, userName }: DashboardPageProps) {
  const navigate = useNavigate()
  const [reports, setReports] = useState<AnalysisResult[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadDashboard = async () => {
      setIsLoading(true)
      setError('')
      try {
        const history = await apiFetch<AnalysisResult[]>('/api/v1/resume-analysis', {}, token)
        setReports(history)
      } catch (requestError) {
        setError(requestError instanceof Error ? requestError.message : 'Unable to load your recent analyses.')
      } finally {
        setIsLoading(false)
      }
    }
    void loadDashboard()
  }, [token])

  const stats = useMemo(() => {
    const scores = reports.map((report) => report.overallScore)
    const latest = reports[0] ?? null
    const previous = reports[1] ?? null
    return {
      count: reports.length,
      average: scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : 0,
      best: scores.length ? Math.max(...scores) : 0,
      latest,
      delta: previous && latest ? latest.overallScore - previous.overallScore : null,
    }
  }, [reports])

  const firstName = userName?.trim().split(/\s+/)[0]
  const goUpload = () => navigate('/analysis')
  const goHistory = () => navigate('/analysis/history')

  return (
    <div className="page-shell db-page">
      {isLoading ? (
        <div className="db-loading" aria-label="Loading dashboard">
          <div className="db-skeleton db-skeleton-title" />
          <div className="db-skeleton db-skeleton-stats" />
          <div className="db-skeleton db-skeleton-panels" />
        </div>
      ) : error ? (
        <div className="db-error" role="alert">
          <h2>We couldn't load your dashboard</h2>
          <p>{error}</p>
          <button type="button" className="db-upload neo-button neo-primary" onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      ) : (
        <main className="db-dashboard">
          <section className="db-overview-head">
            <div>
              <h1>Overview</h1>
              <p>{firstName ? `${firstName}, track ` : 'Track '}your resume scores and progress in one place.</p>
            </div>
            <button type="button" className="db-upload neo-button neo-primary" onClick={goUpload}>
              <IconUpload size={16} stroke={2} />
              Analyze New Resume
            </button>
          </section>

          <section className="db-stat-grid" aria-label="Dashboard statistics">
            <article className="db-stat">
              <div className="db-stat-label">Average Score</div>
              <span className="db-stat-icon"><IconChartLine size={16} /></span>
              <div className="db-stat-value">{stats.average}<small>/100</small></div>
              <div className="db-stat-note">
                {stats.delta === null ? 'Across all analyses' : `${stats.delta >= 0 ? '+' : ''}${stats.delta} pts vs last analysis`}
              </div>
            </article>

            <article className="db-stat">
              <div className="db-stat-label">Resumes Analyzed</div>
              <span className="db-stat-icon"><IconFileText size={16} /></span>
              <div className="db-stat-value">{stats.count}</div>
              <div className="db-stat-note">{stats.latest ? `Latest: ${formatDate(stats.latest.createdAt)}` : 'No analyses yet'}</div>
            </article>

            <article className="db-stat">
              <div className="db-stat-label">Highest Score</div>
              <span className="db-stat-icon"><IconTrendingUp size={16} /></span>
              <div className="db-stat-value">{stats.best}</div>
              <div className="db-stat-note">Personal best</div>
            </article>

            <article className="db-stat">
              <div className="db-stat-label">Latest Score</div>
              <span className="db-stat-icon"><IconArrowUpRight size={16} /></span>
              <div className="db-stat-value">{stats.latest?.overallScore ?? 0}<small>%</small></div>
              <div className="db-stat-note">{stats.latest ? clean(stats.latest.scoreLabel) : 'Ready to analyze'}</div>
            </article>
          </section>

          <section className="db-data-grid">
            <article className="db-panel db-resumes">
              <div className="db-panel-head">
                <h2>Resumes &amp; Scores</h2>
                <button type="button" onClick={goUpload}>+ Upload version</button>
              </div>
              <div className="db-table" role="table" aria-label="Resume scores">
                <div className="db-table-head" role="row">
                  <span role="columnheader">Resume</span>
                  <span role="columnheader">Score</span>
                </div>
                {reports.slice(0, 4).map((report) => (
                  <button
                    type="button"
                    className="db-table-row"
                    key={report.id ?? report.originalFilename}
                    onClick={goHistory}
                    role="row"
                  >
                    <span role="cell" className="db-resume-cell">
                      <strong>{report.originalFilename}</strong>
                      <small>Analyzed {formatDate(report.createdAt)}</small>
                    </span>
                    <span role="cell" className="db-score">{report.overallScore}/100</span>
                  </button>
                ))}
                {reports.length === 0 ? (
                  <button type="button" className="db-empty-row" onClick={goUpload}>
                    Upload your first resume to begin
                  </button>
                ) : null}
              </div>
            </article>

            <article className="db-panel db-recent">
              <div className="db-panel-head">
                <h2>Recent Analyses</h2>
                <button type="button" onClick={goHistory}>Open full history <IconArrowUpRight size={13} /></button>
              </div>
              <div className="db-table" role="table" aria-label="Recent analyses">
                <div className="db-table-head db-table-head-right" role="row">
                  <span role="columnheader">Resume</span>
                  <span role="columnheader">Analyzed</span>
                  <span role="columnheader">Status</span>
                </div>
                {reports.slice(0, 4).map((report) => (
                  <button
                    type="button"
                    className="db-table-row db-table-row-right"
                    key={report.id ?? report.originalFilename}
                    onClick={goHistory}
                    role="row"
                  >
                    <span role="cell" className="db-recent-main">
                      <strong>{report.originalFilename}</strong>
                      <small>{clean(report.scoreLabel)}</small>
                    </span>
                    <span role="cell">{formatDate(report.createdAt)}</span>
                    <span role="cell">
                      <span className="db-status">{report.overallScore >= 80 ? 'Strong' : report.overallScore >= 60 ? 'Review' : 'Needs work'}</span>
                    </span>
                  </button>
                ))}
                {reports.length === 0 ? (
                  <button type="button" className="db-empty-row" onClick={goUpload}>
                    No recent analyses
                  </button>
                ) : null}
              </div>
            </article>
          </section>
        </main>
      )}
    </div>
  )
}
