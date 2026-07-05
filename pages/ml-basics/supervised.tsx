import Link from 'next/link'

export default function Supervised() {
  return (
    <div style={{ maxWidth: 760, margin: '40px auto', padding: '0 16px' }}>
      <h1>Supervised Learning</h1>
      <nav style={{ margin: '12px 0 20px' }}>
        <Link href="/ml-basics">Overview</Link>{' '}
        <Link href="/ml-basics/what">What</Link>{' '}
        <Link href="/ml-basics/supervised">Supervised</Link>{' '}
        <Link href="/ml-basics/unsupervised">Unsupervised</Link>
      </nav>

      <p>
        Supervised learning uses labeled data. Each input has a known output, and the goal is to learn the mapping between them.
      </p>

      <h3>Common problem types</h3>
      <ul>
        <li>Regression: predict a number (e.g. price)</li>
        <li>Classification: predict a category (e.g. spam or not)</li>
      </ul>

      <h3>Typical algorithms (high level)</h3>
      <ul>
        <li>Linear models</li>
        <li>Decision trees</li>
        <li>k-nearest neighbors</li>
        <li>Neural networks</li>
      </ul>

      <p>
        You don't need to know how these work yet. Focus on when to use supervised learning: when you have labeled data.
      </p>

      
    </div>
  )
}
