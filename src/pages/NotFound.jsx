export default function NotFound(){
  return (
    <div className="min-h-screen grid place-items-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold">404</h1>
        <p className="text-slate-600 mt-2">Page not found</p>
        <a href="/dashboard" className="btn-primary mt-4 inline-block">Go Home</a>
      </div>
    </div>
  )
}
