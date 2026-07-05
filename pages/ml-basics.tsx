import React from 'react'

const Section = ({ id, title, children }: any) => (
  <section id={id} style={{ marginBottom: 32 }}>
    <h2>{title}</h2>
    <p style={{ lineHeight: 1.6 }}>{children}</p>
  </section>
)

export default function MLBasics() {
  return (
    <div style={{ maxWidth: 760, margin: '40px auto', padding: '0 16px' }}>
      <h1>Machine Learning Basics</h1>

      <nav style={{ margin: '16px 0 24px' }}>
        <a href="#what" style={{ marginRight: 12 }}>What is ML</a>
        <a href="#supervised" style={{ marginRight: 12 }}>Supervised</a>
        <a href="#unsupervised" style={{ marginRight: 12 }}>Unsupervised</a>
        <a href="#comparison">Comparison</a>
      </nav>

      <Section id="what" title="What is Machine Learning?">
        Machine learning is a way for computers to learn patterns from data instead of being explicitly programmed. You give the system examples, and it improves its ability to make predictions or decisions over time.
      </Section>

      <Section id="supervised" title="Supervised Learning">
        In supervised learning, the model learns from labeled data. Each example comes with the correct answer, and the goal is to learn a mapping from inputs to outputs. For example, predicting house prices based on past sales where the prices are already known.
      </Section>

      <Section id="unsupervised" title="Unsupervised Learning">
        In unsupervised learning, the data has no labels. The model tries to find structure or patterns on its own, such as grouping similar items together or identifying hidden relationships in the data.
      </Section>

      <Section id="comparison" title="Supervised vs Unsupervised">
        Supervised learning uses known answers to guide learning, while unsupervised learning explores data without guidance. The choice depends on whether labeled data is available and what kind of problem you are trying to solve.
      </Section>
    </div>
  )
}
