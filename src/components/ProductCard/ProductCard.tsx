
import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';

interface Product {
    id: string;
    name: string;
    shortDescription: string;
    price: number;
    image: string;
}

interface ProductCardProps {
    product: Product;
    featured?: boolean;
}

export function ProductCard({ product, featured = false }: ProductCardProps) {
    return (
        <Link to={`/product/${product.id}`} className={`${styles.card} ${featured ? styles.featured : ''}`}>
            <div className={styles.imageWrapper}>
                <img src={product.image} alt={product.name} className={styles.image} loading="lazy" />
                <div className={styles.overlay}>
                    <span className={styles.viewDetails}>View Details</span>
                </div>
            </div>
            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.name}>{product.name}</h3>
                    <span className={styles.price}>${product.price}</span>
                </div>
                <p className={styles.description}>{product.shortDescription}</p>
            </div>
        </Link>
    );
}
