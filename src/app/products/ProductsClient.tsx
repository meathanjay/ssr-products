'use client';

import { useCallback, useEffect, useMemo, useState } from 'react'
import ProductSearch from './ProductSearch'
import ProductCard from './ProductCard'
import { useProducts } from './useProducts'
import type { ProductsApiResponse, ProductsFilters } from '@/types/product'

type Props = {
    initialFilters?: ProductsFilters & { page?: number }
    initialData?: ProductsApiResponse
}

export default function ProductsClient({ initialFilters, initialData }: Props) {
    const [filters, setFilters] = useState<ProductsFilters>({
        name: initialFilters?.name,
        price: initialFilters?.price,
    })
    const [page, setPage] = useState<number>(initialFilters?.page ?? 1)

    // Read URL params on mount (client-only) to override initial filters/page
    useEffect(() => {
        if (typeof window === 'undefined') return
        const usp = new URLSearchParams(window.location.search)
        const name = usp.get('name') ?? undefined
        const price = usp.get('price') ? Number(usp.get('price')) : undefined
        const pageFromUrl = usp.get('page') ? Number(usp.get('page')) : undefined

        setFilters((prev) => {
            if (prev.name === name && prev.price === price) return prev
            return { name, price }
        })
        if (pageFromUrl && pageFromUrl !== page) setPage(pageFromUrl)
    }, [])

    const params = useMemo(() => ({ ...filters, page }), [filters, page])
    const { data, loading, error, pagination } = useProducts(params, { initialData })

    // Sync URL with current filters + page
    useEffect(() => {
        const usp = new URLSearchParams()
        if (filters.name && filters.name.trim() !== '') usp.set('name', filters.name.trim())
        if (typeof filters.price === 'number' && !Number.isNaN(filters.price)) usp.set('price', String(filters.price))
        if (page && page > 1) usp.set('page', String(page))
        const qs = usp.toString()
        const url = qs ? `?${qs}` : ''
        window.history.replaceState(null, '', url)
    }, [filters, page])

    const onSearchChange = useCallback((next: ProductsFilters) => {
        setFilters(next)
        setPage(1)
    }, [])

    return (
        <div className="p-6 space-y-6">
            <ProductSearch value={filters} onChange={onSearchChange} loading={loading} />

            <div className="max-w-2xl mx-auto space-y-3">
                {error && !loading && (
                    <div role="alert" className="text-red-500 mb-4">{error}</div>
                )}

                {data.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}

                <div className="flex items-center justify-between pt-2">
                    <button
                        type="button"
                        className="px-3 py-2 rounded-md border border-input disabled:opacity-50"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={!pagination.hasPrevPage || loading}
                    >
                        Prev
                    </button>
                    <div className="text-sm text-muted-foreground">
                        Page {pagination.page} of {pagination.totalPages}
                    </div>
                    <button
                        type="button"
                        className="px-3 py-2 rounded-md border border-input disabled:opacity-50"
                        onClick={() => setPage((p) => (pagination.hasNextPage ? p + 1 : p))}
                        disabled={!pagination.hasNextPage || loading}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    )
}


