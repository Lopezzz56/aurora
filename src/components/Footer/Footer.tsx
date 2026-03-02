import { Link } from 'react-router-dom';
import { Container } from '../Container/Container';
import styles from './Footer.module.css';

export function Footer() {
    return (
        <footer className={styles.footer}>
            <Container>
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <h2 className={styles.title}>AURORA</h2>
                        <p className={styles.desc}>
                            Modern Parisian niche fragrance house. Minimal, sensual, refined.
                        </p>
                    </div>
                    <div className={styles.linksBlock}>
                        <h4 className={styles.heading}>Explore</h4>
                        <Link to="/collection" className={styles.link}>Collection</Link>
                        <span className={styles.link}>Our Story</span>
                        <span className={styles.link}>Journal</span>
                    </div>
                    <div className={styles.linksBlock}>
                        <h4 className={styles.heading}>Assistance</h4>
                        <span className={styles.link}>Contact</span>
                        <span className={styles.link}>Shipping</span>
                        <span className={styles.link}>Returns</span>
                    </div>
                    <div className={styles.linksBlock}>
                        <h4 className={styles.heading}>Social</h4>
                        <span className={styles.link}>Instagram</span>
                        <span className={styles.link}>Pinterest</span>
                        <span className={styles.link}>TikTok</span>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p>© {new Date().getFullYear()} Aurora Luxe. All rights reserved.</p>
                </div>
            </Container>
        </footer>
    );
}
