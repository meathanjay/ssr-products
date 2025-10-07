import styles from './Products.module.scss'
import type { ProductType } from '@/types/product'
import { Card, CardContent } from '@/components/ui/card'

type Props = {
    product: ProductType
}

export default function ProductCard({ product }: Props) {
    return (
        <Card>
            <CardContent>
                <div className="flex items-center sm:items-start gap-4">
                    <div className="shrink-0">
                        <img
                            src={product.photoUrl}
                            alt={product.name}
                            width={96}
                            height={96}
                            className="h-20 w-20 sm:h-24 sm:w-24 rounded-md object-cover border border-input bg-muted"
                        />
                    </div>
                    <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                            <h3 className={`${styles.title} truncate`}>{product.name}</h3>
                            <p className={styles.price}>${product.price}</p>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                            {product.description}
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

