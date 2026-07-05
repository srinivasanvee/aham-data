import Link from 'next/link'

export default function WhatIsML() {
  return (
    <div style={{ maxWidth: 760, margin: '40px auto', padding: '0 16px' }}>
      <h1>What is Machine Learning?</h1>
      <nav style={{ margin: '12px 0 20px' }}>
        <Link href="/ml-basics">Overview</Link>{' '}
        <Link href="/ml-basics/what">What</Link>{' '}
        <Link href="/ml-basics/supervised">Supervised</Link>{' '}
        <Link href="/ml-basics/unsupervised">Unsupervised</Link>
      </nav>
      <p>
        Machine learning is a way for computers to learn patterns from data instead of being explicitly programmed.
        You provide examples, and the system improves its predictions over time.
      </p>

      <h3>Key ideas</h3>
      <ul>
        <li>Data: examples used to learn</li>
        <li>Model: the system that learns patterns</li>
        <li>Prediction: output based on learned patterns</li>
      </ul>

      
    </div>
  )
}
