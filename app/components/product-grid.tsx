import Image from 'next/image'
import Link from 'next/link'

type Product = {
  id: number
  title: string
  price: number
  thumbnail: string
  rating: number
  brand: string
}

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <li key={p.id}>
          <Link
            href={`/products/${p.id}`}
            className="group block overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900"
          >
            <div className="relative h-56 bg-zinc-100 dark:bg-zinc-800">
              <Image
                src={p.thumbnail}
                alt={p.title}
                fill
                className="object-contain p-4 transition-transform group-hover:scale-105"
              />
            </div>

            <div className="p-4">
              <h2 className="line-clamp-2 text-lg font-semibold">{p.title}</h2>
              <p className="mt-1 text-sm text-zinc-500">{p.brand}</p>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-emerald-600">${p.price}</span>
                <span className="text-xs">⭐ {p.rating}</span>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
