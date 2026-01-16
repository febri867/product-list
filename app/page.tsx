import InfiniteProducts from './components/infinite-products'
import { Suspense } from 'react'
import SkeletonGrid from './components/skeleton-grid'

export default async function Home() {
  const res = await fetch('https://dummyjson.com/products?limit=12&skip=0', {
    cache: 'force-cache',
    next: { revalidate: 60 },
  })

  const data = await res.json()

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-950">
      <main className="mx-auto max-w-7xl px-6 py-16">
        <h1 className="text-3xl font-bold mb-8 text-zinc-900 dark:text-white">Product List</h1>
        <Suspense fallback={<SkeletonGrid />}>
          <InfiniteProducts initialProducts={data.products} />
        </Suspense>
      </main>
    </div>
  )
}
