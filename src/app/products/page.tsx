import ProductsClient from './ProductsClient'
import type { ProductsApiResponse, ProductsFilters } from '@/types/product'

async function getInitialData(searchParams: Record<string, string | string[] | undefined>): Promise<{ filters: ProductsFilters & { page?: number }, data: ProductsApiResponse }> {
    const usp = new URLSearchParams()
    if (typeof searchParams.name === 'string' && searchParams.name.trim() !== '') usp.set('name', searchParams.name.trim())
    if (typeof searchParams.price === 'string' && searchParams.price) usp.set('price', searchParams.price)
    if (typeof searchParams.page === 'string' && searchParams.page) usp.set('page', searchParams.page)

    const qs = usp.toString()
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL
    const url = qs ? `${baseUrl}/api/products?${qs}` : `${baseUrl}/api/products`

    const filters: ProductsFilters & { page?: number } = {
        name: usp.get('name') ?? undefined,
        price: usp.get('price') ? Number(usp.get('price')) : undefined,
        page: usp.get('page') ? Number(usp.get('page')) : undefined,
    }
    
    const res = await fetch(url, { cache: 'no-store' })
    const json = (await res.json()) as ProductsApiResponse

    return { filters, data: json }
}

export default async function ProductsPage({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
    const { filters, data } = await getInitialData(searchParams)
    return <ProductsClient initialFilters={filters} initialData={data} />
}