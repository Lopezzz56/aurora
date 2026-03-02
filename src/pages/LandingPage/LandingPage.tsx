
import { Container } from '../../components/Container/Container';
import { Button } from '../../components/Button/Button';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import productsData from '../../data/products.json';
import styles from './LandingPage.module.css';

export function LandingPage() {
    const featuredProducts = productsData.slice(0, 3);

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroBg}>
                    <img
                        src="https://as2.ftcdn.net/v2/jpg/04/17/62/35/1000_F_417623503_1Ajo8g9Wqdczt0PD8mAymkO1Y3RPnEwf.jpg"
                        alt="Dark moody perfume bottle silhouette"
                        className={styles.heroImage}
                        loading="eager"
                    />
                    <div className={styles.heroOverlay} />
                </div>
                <Container className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>The Art of Scent</h1>
                    <p className={styles.heroTagline}>Minimal, sensual, refined. A new era of Parisian perfumery.</p>
                    <Button to="/collection" variant="primary" className={styles.heroCta}>Explore Collection</Button>
                </Container>
            </section>

            {/* Brand Introduction */}
            <section className={styles.intro}>
                <Container className={styles.introContainer}>
                    <h2 className={styles.introText}>
                        “More than a fragrance, Aurora is a breathtaking memory woven into bare skin.
                        Sensual, dark, and deeply personal—each bottle rests in the quiet intersection
                        of intimacy and timeless elegance.”
                    </h2>
                </Container>
            </section>

            {/* Featured Products */}
            <section className={styles.featured}>
                <Container>
                    <div className={styles.featuredHeader}>
                        <h2 className={styles.featuredTitle}>Curated Selection</h2>
                        <Button to="/collection" variant="outline">View All</Button>
                    </div>
                    <div className={styles.featuredGrid}>
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} featured />
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    );
}
