import Image from 'next/image'
import { notFound } from 'next/navigation'

type Props = {
  params: { id: string }
}

export default async function ProductDetail({ params }: Props) {
  const { id } = await params
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: 'force-cache',
    next: { revalidate: 60 },
  })

  if (!res.ok) return notFound()

  const product = await res.json()

  return (
    <main className="min-h-screen bg-zinc-100 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <section>
            <div className="flex snap-x snap-mandatory overflow-x-auto gap-4 rounded-2xl bg-white p-4 shadow-sm dark:bg-zinc-900">
              {product.images.map((img: string, i: number) => (
                <div
                  key={img}
                  id={`img-${i}`}
                  className="relative aspect-square min-w-full snap-center rounded-xl bg-zinc-100 dark:bg-zinc-800"
                >
                  <Image
                    src={img}
                    alt={`${product.title} image ${i + 1}`}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-6"
                  />
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-3 overflow-x-auto">
              {product.images.map((img: string, i: number) => (
                <a
                  key={img}
                  href={`#img-${i}`}
                  className="relative h-20 w-20 shrink-0 rounded-lg border bg-white hover:ring-2 hover:ring-emerald-500 dark:bg-zinc-900"
                >
                  <Image src={img} alt="thumbnail" fill className="object-contain p-2" />
                </a>
              ))}
            </div>
          </section>

          <section className="flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">{product.title}</h1>

              <p className="mt-1 text-sm text-zinc-500">
                Brand: {product.brand} • Category: {product.category}
              </p>

              <div className="mt-3 flex items-center gap-2">
                <span className="text-yellow-500">★</span>
                <span className="text-sm font-medium">{product.rating}</span>
              </div>

              <div className="mt-4 flex gap-2">
                {product.stock > 0 ? (
                  <span className="rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-700">
                    In Stock
                  </span>
                ) : (
                  <span className="rounded-full bg-red-100 px-4 py-1 text-sm font-medium text-red-700">
                    Out of Stock
                  </span>
                )}

                {product.discountPercentage > 0 && (
                  <span className="rounded-full bg-orange-100 px-4 py-1 text-sm font-medium text-orange-700">
                    {product.discountPercentage}% OFF
                  </span>
                )}
              </div>

              <p className="mt-6 leading-relaxed text-zinc-700 dark:text-zinc-300">
                {product.description}
              </p>
            </div>

            <div className="sticky bottom-0 mt-10 border-t bg-zinc-100 pt-6 dark:bg-zinc-950">
              <p className="text-sm text-zinc-500">Price</p>
              <div className="flex items-end gap-3">
                <p className="text-4xl font-bold text-emerald-600">${product.price}</p>
                {product.discountPercentage > 0 && (
                  <p className="text-sm line-through text-zinc-400">
                    ${(product.price / (1 - product.discountPercentage / 100)).toFixed(0)}
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
