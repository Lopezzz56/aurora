import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container } from '../../components/Container/Container';
import { Button } from '../../components/Button/Button';
import productsData from '../../data/products.json';
import styles from './ProductPage.module.css';

export function ProductPage() {
    const { id } = useParams<{ id: string }>();
    const [selectedSize, setSelectedSize] = useState<string>('');

    const product = productsData.find(p => p.id === id) as any;

    useEffect(() => {
        if (product && product.sizes.length > 0 && !selectedSize) {
            setSelectedSize(product.sizes[0]);
        }
        window.scrollTo(0, 0);
    }, [product, id, selectedSize]);

    if (!product) {
        return (
            <div className={styles.errorPage}>
                <Container className={styles.errorContainer}>
                    <h1 className={styles.errorTitle}>Not Found</h1>
                    <p className={styles.errorMessage}>This fragrance does not exist.</p>
                    <Button to="/collection" variant="outline">Return to Collection</Button>
                </Container>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <Container>
                <div className={styles.layout}>
                    {/* Left: Image Gallery */}
                    <div className={styles.imageColumn}>
                        <img
                            src={product.image}
                            alt={product.name}
                            className={styles.mainImage}
                        />
                    </div>

                    {/* Right: Product Info */}
                    <div className={styles.infoColumn}>
                        <div className={styles.header}>
                            <h1 className={styles.title}>{product.name}</h1>
                            <p className={styles.price}>${product.price} USD</p>
                        </div>

                        <div className={styles.heroDescription}>
                            <p>{product.description}</p>
                        </div>

                        <div className={styles.divider} />

                        {product.mood && (
                            <div className={styles.moodBlock}>
                                <h3 className={styles.sectionTitle}>The Mood</h3>
                                <p className={styles.moodText}>“{product.mood}”</p>
                            </div>
                        )}

                        <div className={styles.ritualNotes}>
                            <div className={styles.noteLayer}>
                                <h4 className={styles.noteTitle}>Top Notes</h4>
                                <p className={styles.noteText}>{product.notesRitual?.top || product.notes?.top.join(', ')}</p>
                            </div>
                            <div className={styles.noteLayer}>
                                <h4 className={styles.noteTitle}>Heart Notes</h4>
                                <p className={styles.noteText}>{product.notesRitual?.heart || product.notes?.heart.join(', ')}</p>
                            </div>
                            <div className={styles.noteLayer}>
                                <h4 className={styles.noteTitle}>Base Notes</h4>
                                <p className={styles.noteText}>{product.notesRitual?.base || product.notes?.base.join(', ')}</p>
                            </div>
                        </div>

                        <div className={styles.divider} />

                        <div className={styles.details}>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Longevity</span>
                                <span className={styles.detailValue}>{product.longevity}</span>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>Designed For</span>
                                <span className={styles.detailValue}>{product.occasion}</span>
                            </div>
                        </div>

                        <div className={styles.sizes}>
                            <h3 className={styles.sectionTitle}>Select Size</h3>
                            <div className={styles.sizeOptions}>
                                {product.sizes.map((size: string) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`${styles.sizeBtn} ${selectedSize === size ? styles.selectedSize : ''}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <Button variant="outline" fullWidth className={styles.addToCart}>
                            Add to Cart
                        </Button>

                        <p className={styles.shippingNotice}>
                            Complimentary shipping and returns on all orders.
                        </p>
                    </div>
                </div>
            </Container>
        </div>
    );
}
