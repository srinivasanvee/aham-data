import Link from 'next/link'

export default function MLBasicsHome() {
  return (
    <div style={{ maxWidth: 760, margin: '40px auto', padding: '0 16px' }}>
      <h1>Machine Learning Basics</h1>
      <p>Start here. Short lessons you can read in minutes.</p>

      <ul>
        <li><Link href="/ml-basics/what">What is Machine Learning</Link></li>
        <li><Link href="/ml-basics/supervised">Supervised Learning</Link></li>
        <li><Link href="/ml-basics/unsupervised">Unsupervised Learning</Link></li>
      </ul>
    </div>
  )
}
