import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find(
      (product) => product.id === +params.productId,
    )
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f8f3' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '30px 20px' }}>
        <Link to="/" style={{ color: '#2e7d32', textDecoration: 'none', display: 'inline-block', marginBottom: '20px', fontWeight: 600 }}>
          &larr; Kembali ke semua menu
        </Link>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="md:flex-row">
          <div style={{ flex: '1 1 55%' }}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', borderRadius: '16px', objectFit: 'cover', maxHeight: '400px' }}
            />
          </div>

          <div style={{ flex: '1 1 45%', background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 6px 18px rgba(0,0,0,0.08)', borderLeft: '6px solid #2e7d32' }}>
            <h1 style={{ color: '#1b5e20', marginTop: 0 }}>{product.name}</h1>
            <p style={{ lineHeight: 1.7, marginBottom: '20px' }}>{product.description}</p>

            <span style={{ display: 'inline-block', background: '#e8f5e9', color: '#1b5e20', padding: '8px 16px', borderRadius: '20px', fontWeight: 'bold', fontSize: '16px', marginBottom: '20px' }}>
              {product.calories}
            </span>

            <div style={{ borderTop: '1px solid #e0e0e0', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#2e7d32' }}>
                Rp {product.price.toLocaleString('id-ID')}
              </div>
              <button
                style={{ background: '#2e7d32', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '10px', fontWeight: 600, fontSize: '15px', cursor: 'pointer' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#1b5e20')}
                onMouseLeave={e => (e.currentTarget.style.background = '#2e7d32')}
              >
                Pesan Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer style={{ textAlign: 'center', backgroundColor: '#1b5e20', color: 'white', padding: '20px', marginTop: '40px' }}>
        <p style={{ margin: 0 }}>&copy; 2025 Healthy Lifestyle Website. Start your transformation today.</p>
      </footer>
    </div>
  )
}
