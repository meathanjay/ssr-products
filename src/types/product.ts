export type ProductType = {
    id: string
    name: string
    description: string
    photoUrl: string
    category: string
    price: number
}

export type ProductsFilters = {
    name?: string
    price?: number
}

export type ProductsApiResponse = {
    data: ProductType[]
    page: number
    pageSize: number
    total: number
    totalPages: number
    hasNextPage: boolean
    hasPrevPage: boolean
}


