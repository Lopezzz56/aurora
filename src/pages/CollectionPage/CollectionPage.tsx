import { useState, useMemo } from 'react';
import { Container } from '../../components/Container/Container';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import productsData from '../../data/products.json';
import styles from './CollectionPage.module.css';

export function CollectionPage() {
    const [sortOrder, setSortOrder] = useState<'default' | 'price-asc' | 'price-desc'>('default');
    const [isSortOpen, setIsSortOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState<string>('All');

    // Derive categories from data or mock them if not present. Let's mock them broadly based on the collection name for robust filtering
    const categories = ['All', 'Woody', 'Floral', 'Oriental', 'Fresh'];

    // Mapping products to these mock categories since data doesn't have a category field explicitly
    const productCategoryMap: Record<string, string> = {
        'aurora-01': 'Woody',
        'aurora-02': 'Floral',
        'aurora-03': 'Oriental',
        'aurora-04': 'Floral',
        'aurora-05': 'Fresh'
    };

    const filteredAndSortedProducts = useMemo(() => {
        let result = [...productsData];

        // Filter by Category
        if (activeCategory !== 'All') {
            result = result.filter(p => productCategoryMap[p.id] === activeCategory);
        }

        // Sort by Price
        result.sort((a, b) => {
            if (sortOrder === 'price-asc') return a.price - b.price;
            if (sortOrder === 'price-desc') return b.price - a.price;
            return 0;
        });

        return result;
    }, [activeCategory, sortOrder]);

    return (
        <div className={styles.page}>
            <Container>
                <header className={styles.header}>
                    <h1 className={styles.title}>The Collection</h1>
                    <p className={styles.subtitle}>Discover our complete range of artisanal fragrances.</p>
                </header>

                <div className={styles.toolbar}>
                    {/* Category Tabs */}
                    <div className={styles.tabs}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`${styles.tabBtn} ${activeCategory === cat ? styles.activeTab : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Sort Dropdown custom styled */}
                    <div className={styles.customSelectWrapper}>
                        <div
                            className={`${styles.selectTrigger} ${isSortOpen ? styles.selectOpen : ''}`}
                            onClick={() => setIsSortOpen(!isSortOpen)}
                        >
                            <span>
                                {sortOrder === 'default' ? 'Sort by: Featured' :
                                    sortOrder === 'price-asc' ? 'Sort by: Price Low to High' :
                                        'Sort by: Price High to Low'}
                            </span>
                            <span className={styles.arrow}>▼</span>
                        </div>

                        {isSortOpen && (
                            <div className={styles.optionsList}>
                                <div
                                    className={`${styles.optionItem} ${sortOrder === 'default' ? styles.selectedOption : ''}`}
                                    onClick={() => { setSortOrder('default'); setIsSortOpen(false); }}
                                >
                                    Featured
                                </div>
                                <div
                                    className={`${styles.optionItem} ${sortOrder === 'price-asc' ? styles.selectedOption : ''}`}
                                    onClick={() => { setSortOrder('price-asc'); setIsSortOpen(false); }}
                                >
                                    Price: Low to High
                                </div>
                                <div
                                    className={`${styles.optionItem} ${sortOrder === 'price-desc' ? styles.selectedOption : ''}`}
                                    onClick={() => { setSortOrder('price-desc'); setIsSortOpen(false); }}
                                >
                                    Price: High to Low
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className={styles.grid}>
                    {filteredAndSortedProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </Container>
        </div>
    );
}
