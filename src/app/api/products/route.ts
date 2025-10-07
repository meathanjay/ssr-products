import type { NextRequest } from 'next/server'

export type ProductType = {
  id: string
  name: string
  description: string
  photoUrl: string
  category: string
  price: number
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl

  const nameParam = searchParams.get('name')
  const priceParam = searchParams.get('price')
  const minPriceParam = searchParams.get('minPrice')
  const maxPriceParam = searchParams.get('maxPrice')
  const pageParam = searchParams.get('page')

  const { default: products } = await import('./products.json')
  const PRODUCTS = products as ProductType[]

  let results = PRODUCTS

  if (nameParam && nameParam.trim() !== '') {
    const query = nameParam.trim().toLowerCase()
    results = results.filter((p) => p.name.toLowerCase().includes(query))
  }

  const price = priceParam !== null ? parseFloat(priceParam) : NaN
  const minPrice = minPriceParam !== null ? parseFloat(minPriceParam) : NaN
  const maxPrice = maxPriceParam !== null ? parseFloat(maxPriceParam) : NaN

  if (!Number.isNaN(price)) {
    results = results.filter((p) => p.price === price)
  } else {
    if (!Number.isNaN(minPrice)) {
      results = results.filter((p) => p.price >= minPrice)
    }
    if (!Number.isNaN(maxPrice)) {
      results = results.filter((p) => p.price <= maxPrice)
    }
  }

  // Pagination: default page=1, size fixed at 10
  const page = pageParam ? Math.max(1, parseInt(pageParam, 10) || 1) : 1
  const pageSize = 10
  const total = results.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const start = (page - 1) * pageSize
  const end = start + pageSize
  const data = results.slice(start, end)

  return Response.json(
    {
      data,
      page,
      pageSize,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}


