import styles from './footer.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { Logo } from '@ELEMENT/svgIcons';
import ToggleLanguage from '@ELEMENT/switchLang';
import { getDictionary } from '@JSON/index'

const Footer = async ({ LANG }) => {
    let footerNav, socialLinks;
    footerNav = await getDictionary(await LANG || 'en', `general.navs`);
    socialLinks = await getDictionary(await LANG || 'en', `general.socialLinks`);

    return (
        <footer className={styles.footer}>
            <section className={styles.container}>
                <div className={styles.brand}>
                    <Link href="/" className={styles.logo}>
                        <Image
                            src={`/raster/logo-512.webp`}
                            alt={'Innovative Medical Wellness - Logo'}
                            width={512} height={256}
                        />
                    </Link>
                    <div className={styles.locationInfo}>
                        <p>1899 NE 164th St,<br />North Miami Beach, FL 33162</p>
                        <p><a href="tel:3058641373">(305) 864-1373</a></p>
                    </div>
                </div>
                <nav className={styles.nav}>
                    {footerNav.map((x, i) => {
                        return (
                            <div key={i} className={styles.navItem}>
                                <h3>{x.label}</h3>
                                <ul>
                                    {x.nav.map((y, j) => (
                                        <li key={j}>
                                            <Link href={y.href}>{y.label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </nav>
            </section>
            <section className={styles.bottom} >
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', padding: '12px 16px', textAlign: 'center', fontSize: '11px', lineHeight: 1.8, opacity: 0.8 }}>
                    <span style={{ fontWeight: 600, marginRight: 8 }}>Sister Network:</span>
                    <a href="https://www.aidynamic.pro/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 6px' }}>AI Dynamics</a>·
                    <a href="https://medicalbillingmb.com/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 6px' }}>Medical Billing Miami Beach</a>·
                    <a href="https://hotelrateintel.com/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 6px' }}>HotelRateIntel</a>·
                    <a href="https://305business.llc/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 6px' }}>305 Business</a>·
                    <a href="https://www.cedexx.net/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 6px' }}>CEDEXX</a>·
                    <a href="https://buildingapp.us/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 6px' }}>Building Innovation AI</a>·
                    <a href="https://jasmiamimethod.fit/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 6px' }}>JAS Miami Method</a>·
                    <a href="https://pocketscribe.online/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 6px' }}>PocketScribe</a>·
                    <a href="https://aimedicalscriber.com/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 6px' }}>AI Medical Scriber</a>
                </div>
                <footer className={styles.footer}>
                    <section className={styles.footerLinks}>
                        <p>© All Rights Reserved.</p>
                        <Link href={"/terms"}>Terms</Link>
                        <ToggleLanguage lang={LANG} />
                    </section>
                    <ul className={styles.socialLinks}>
                        {socialLinks.map((y, j) => (
                            <li key={j}>
                                <Link href={y.href}>
                                    <Image
                                        className=""
                                        src={`/svg/${y.icon}-white.svg`}
                                        width={50}
                                        height={50}
                                        alt={y.label + 'Innovative Medical Wellness'}
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </footer>
            </section>
        </footer>
    );
};

export default Footer;
