import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Container } from '../Container/Container';
import styles from './Header.module.css';

export function Header() {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Simple scroll-to-top on route change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <Container className={styles.inner}>
                <nav className={styles.nav}>
                    <Link to="/collection" className={styles.link}>Collection</Link>
                </nav>

                <Link to="/" className={styles.logo}>
                    AURORA
                </Link>

                <div className={styles.actions}>
                    <button className={styles.iconButton} aria-label="Cart">Cart (0)</button>
                </div>
            </Container>
        </header>
    );
}
