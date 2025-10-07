'use client';

import useSWR from 'swr'
import { useMemo } from 'react'
import type { ProductType, ProductsFilters, ProductsApiResponse } from '@/types/product'

export function useProducts( params: ProductsFilters & { page?: number } = {}, options?: { initialData?: ProductsApiResponse }) {
    const query = useMemo(() => {
        const search = new URLSearchParams()
        if (params.name && params.name.trim() !== '') search.set('name', params.name.trim())
        if (typeof params.price === 'number' && !Number.isNaN(params.price)) search.set('price', String(params.price))
        if (typeof params.page === 'number' && params.page > 1) search.set('page', String(params.page))
        return search.toString()
    }, [params.name, params.price, params.page])

    const key = query ? `/api/products?${query}` : '/api/products'
    const fetcher = async (url: string): Promise<ProductsApiResponse> => {
        const res = await fetch(url)
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        return res.json()
    }

    const { data: swrData, isLoading, error } = useSWR<ProductsApiResponse>(key, fetcher, {
        fallbackData: options?.initialData,
        revalidateOnFocus: false,
        keepPreviousData: true,
    })

    const pageInfo = useMemo(() => {
        return swrData
            ? {
                page: swrData.page,
                pageSize: swrData.pageSize,
                total: swrData.total,
                totalPages: swrData.totalPages,
                hasNextPage: swrData.hasNextPage,
                hasPrevPage: swrData.hasPrevPage,
            }
            : {
                page: 1,
                pageSize: 10,
                total: 0,
                totalPages: 1,
                hasNextPage: false,
                hasPrevPage: false,
            }
    }, [swrData])

    return { data: (swrData?.data ?? []) as ProductType[], loading: isLoading, error: error?.message ?? null, pagination: pageInfo }
}

