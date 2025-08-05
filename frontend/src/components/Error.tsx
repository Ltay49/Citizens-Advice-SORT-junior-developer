import styles from '../app/styling/Error.module.css'

export default function Error (){

    return(
        <div className={styles.errorBox}>
        <p className={styles.errorMessage}>
            Sorry, we haven't been able to find what you're looking for. If this problem persists, please contact us{" "}
            <a
                href="https://www.research.net/r/J8PLH2H?p=%2Fabout-us%2Fcontact-us&u=Mozilla%2F5.0+%28Macintosh%3B+Intel+Mac+OS+X+10_15_7%29+AppleWebKit%2F537.36+%28KHTML%2C+like+Gecko%29+Chrome%2F138.0.0.0+Safari%2F537.36"
                className={styles.errorLinkText}
            >
                here
            </a>
        </p>
    </div>
    )
}