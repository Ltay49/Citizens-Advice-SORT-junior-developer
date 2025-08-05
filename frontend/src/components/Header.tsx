import styles from '../app/styling/Header.module.css'
import Image from 'next/image'

export default function Haeder(){

    return(
<div className={styles.header}>
<div className={styles.logoContainer}>
  <Image
  className={styles.homeLogo}
    src="/logo.png"
    alt="Citizens Advice SORT"
    width={150}
    height={150}
    priority
  />
  <div className={styles.logoText}>
    <h1 className={styles.row1Text}>
      Citizens Advice SORT
    </h1>
    <h2 className={styles.row2Text}>
      Junior Developer Practical
    </h2>
  </div>
</div>
<div className={styles.hero}>
  <h1 className={styles.heroText}>
    We are <strong>Citizens Advice</strong>, we are <strong>the people&apos;s champion</strong>
  </h1>
  <p className={styles.subText}>"Transforming <strong>together: </strong>trusted advice <strong>in times of change</strong>".</p>
</div>
</div>
    )
}