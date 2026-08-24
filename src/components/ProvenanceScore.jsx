export function ProvenanceScore({ score, status, className = 'resell-overview__score' }) {
  const numericScore = score == null ? null : Number(score)
  const hasScore = status !== 'insufficient' && Number.isFinite(numericScore)

  return (
    <p
      className={`${className}${hasScore ? '' : ' is-insufficient'}`}
      aria-label={hasScore ? `프로비넌스 점수 ${numericScore}점` : '프로비넌스 점수 산출을 위해 여정을 더 기록해주세요'}
    >
      {hasScore ? numericScore : <>여정을 더<br />기록해주세요</>}
    </p>
  )
}
