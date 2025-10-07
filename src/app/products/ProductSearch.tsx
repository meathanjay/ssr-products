'use client';

import { useCallback } from 'react'
import type { ProductsFilters } from '@/types/product'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react';

type Props = {
    value: ProductsFilters
    onChange: (next: ProductsFilters) => void
    loading: boolean
}

export default function ProductSearch({ value, onChange, loading }: Props) {
    const update = useCallback(
        (patch: Partial<ProductsFilters>) => onChange({ ...value, ...patch }),
        [value, onChange]
    )

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Search products</CardTitle>
                <CardDescription>Filter by name or exact price.</CardDescription>
                <CardAction>
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={() => onChange({})}
                        className="w-24"
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Clear'}
                    </Button>
                </CardAction>
            </CardHeader>
            <CardContent>
                <form
                    onSubmit={(e) => e.preventDefault()}
                    className="grid gap-3 grid-cols-4"
                >
                    <label className="grid gap-1 col-span-2">
                        <span className="text-sm text-muted-foreground">Name</span>
                        <input
                            type="text"
                            placeholder="Search name..."
                            value={value.name ?? ''}
                            onChange={(e) => update({ name: e.target.value })}
                            className="bg-card text-card-foreground placeholder:text-muted-foreground border border-input rounded-md px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                    </label>
                    <label className="grid gap-1 col-span-2">
                        <span className="text-sm text-muted-foreground">Price</span>
                        <input
                            type="number"
                            inputMode="decimal"
                            step="0.1"
                            placeholder="0.0"
                            value={value.price ?? ''}
                            onChange={(e) => update({ price: e.target.value === '' ? undefined : Number(e.target.value) })}
                            className="bg-card text-card-foreground placeholder:text-muted-foreground border border-input rounded-md px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                    </label>
                </form>
            </CardContent>
        </Card>
    )
}


