export function ProvenanceScore({ score, status, className = 'resell-overview__score' }) {
  const numericScore = score == null ? null : Number(score)
  const hasScore = status !== 'insufficient' && Number.isFinite(numericScore)
  const displayScore = hasScore ? numericScore : 0

  return (
    <p
      className={className}
      aria-label={`프로비넌스 점수 ${displayScore}점`}
    >
      {displayScore}
    </p>
  )
}
