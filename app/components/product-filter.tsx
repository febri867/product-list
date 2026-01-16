'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import ProductGrid from './product-grid'

export default function ProductFilter({ products }: { products: any[] }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const category = searchParams.get('category') || 'all'
  const sort = searchParams.get('sort') || 'asc'

  const categories = useMemo(() => {
    return ['all', ...Array.from(new Set(products.map((p) => p.category)))]
  }, [products])

  const filteredProducts = useMemo(() => {
    const result = category === 'all' ? products : products.filter((p) => p.category === category)

    return [...result].sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price))
  }, [products, category, sort])

  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set(key, value)
    router.push(`?${params.toString()}`, { scroll: false })
  }

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => updateParams('category', cat)}
            className={`rounded-full px-4 py-2 text-sm cursor-pointer
              ${category === cat ? 'bg-emerald-600 text-white' : 'bg-green-100 text-black'}
            `}
          >
            {cat}
          </button>
        ))}

        <select
          value={sort}
          onChange={(e) => updateParams('sort', e.target.value)}
          className="rounded-lg border px-4 py-2 text-sm"
        >
          <option className={'cursor-pointer'} value="asc">
            Price: Low → High
          </option>
          <option className={'cursor-pointer'} value="desc">
            Price: High → Low
          </option>
        </select>
      </div>

      <ProductGrid products={filteredProducts} />
    </>
  )
}
