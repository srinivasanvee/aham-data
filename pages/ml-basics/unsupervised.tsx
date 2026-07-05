import Link from 'next/link'

export default function Unsupervised() {
  return (
    <div style={{ maxWidth: 760, margin: '40px auto', padding: '0 16px' }}>
      <h1>Unsupervised Learning</h1>
      <nav style={{ margin: '12px 0 20px' }}>
        <Link href="/ml-basics">Overview</Link>{' '}
        <Link href="/ml-basics/what">What</Link>{' '}
        <Link href="/ml-basics/supervised">Supervised</Link>{' '}
        <Link href="/ml-basics/unsupervised">Unsupervised</Link>
      </nav>

      <p>
        Unsupervised learning works with unlabeled data. The model finds patterns or structure without explicit answers.
      </p>

      <h3>Common problem types</h3>
      <ul>
        <li>Clustering: group similar items</li>
        <li>Dimensionality reduction: simplify data while keeping important structure</li>
      </ul>

      <h3>Typical algorithms (high level)</h3>
      <ul>
        <li>K-means clustering</li>
        <li>Hierarchical clustering</li>
        <li>PCA (Principal Component Analysis)</li>
      </ul>

      <p>
        Use unsupervised learning when you don’t have labels and want to explore patterns or structure.
      </p>

      
    </div>
  )
}
