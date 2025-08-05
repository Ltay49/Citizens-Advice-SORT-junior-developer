import Image from "next/image";
import styles from '@/app/styling/Footer.module.css'

export default function Footer() {

    return (
        <footer className={styles.footerContainer}>
            <div className={styles.footerBox}>
                <div className={styles.logoBox}>
                    <Image
                        src="/logo.png"
                        alt="Citizens Advice SORT"
                        width={200}
                        height={200}
                        className={styles.logoImage} 
                    ></Image>
                </div>
                <div className={styles.textBox}>
                    <p className={styles.copyriteText}>Copyright ©2025 Citizens Advice. All rights reserved.</p>
                    <br></br>
                    <p className={styles.copyriteText}>Citizens Advice is an operating name of the National Association of Citizens Advice Bureaux. Registered charity number 279057. VAT number 726 0202 76. Company limited by guarantee. Registered number 01436945 England. Registered office: Citizens Advice, 3rd Floor, 1 Easton Street, London, WC1X 0DW</p>
                </div>
            </div>
        </footer>
    )
}
