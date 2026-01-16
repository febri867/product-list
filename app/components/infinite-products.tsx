'use client'

import { useEffect, useRef, useState } from 'react'
import ProductFilter from './product-filter'

type Product = {
  id: number
  title: string
  price: number
  category: string
  thumbnail: string
  rating: number
  brand: string
}

const LIMIT = 12

export default function InfiniteProducts({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)

  const loadMoreRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!loadMoreRef.current) return

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (entry.isIntersecting && !loading) {
          setLoading(true)

          const res = await fetch(
            `https://dummyjson.com/products?limit=${LIMIT}&skip=${page * LIMIT}`,
          )
          const data = await res.json()

          setProducts((prev) => [...prev, ...data.products])
          setPage((p) => p + 1)
          setLoading(false)
        }
      },
      { rootMargin: '200px' }, // preload sebelum terlihat
    )

    observer.observe(loadMoreRef.current)

    return () => observer.disconnect()
  }, [page, loading])

  return (
    <>
      <ProductFilter products={products} />
      <div ref={loadMoreRef} className="h-10 flex justify-center items-center">
        {loading && <span className="text-sm text-zinc-500">Loading more...</span>}
      </div>
    </>
  )
}
