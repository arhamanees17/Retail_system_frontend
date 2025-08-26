export default function Card({ title, children, actions }) {
  return (
    <section className="card">
      <header className="flex items-center justify-between mb-2">
        <h3 className="font-semibold">{title}</h3>
        <div>{actions}</div>
      </header>
      <div>{children}</div>
    </section>
  )
}
