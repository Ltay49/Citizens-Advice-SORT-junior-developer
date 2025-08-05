import styles from '../app/styling/Catagory.module.css';

type Source = {
    id: string;
    title: string;
    source: string;
    favicon_url: string;
};

type DataItem = {
    category: string;
    content: string;
    sources: Source[];
};

type SelectorProps = {
    data: DataItem[];
    visibleContent: string | null;
    onCategorySelect: (category: string) => void;
};

export default function Selector({ data, visibleContent, onCategorySelect }: SelectorProps) {

    const formatCategoryName = (category: string) =>
        category.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

    const selectedItem = data.find(item => item.category === visibleContent);

    const sortedData = [...data].sort((a, b) => a.category.localeCompare(b.category));

    return (
        <div className={styles.topicsWrapper}>
            <div className={styles.topicsLinkFull}>
                {sortedData.map((item) => (
                    <div key={item.category}>
                        <button
                            onClick={() => onCategorySelect(item.category)}
                            className={`${styles.catBtn} ${visibleContent === item.category ? styles.active : ''}`}
                        >
                            {formatCategoryName(item.category)}
                        </button>
                    </div>
                ))}
            </div>

            <div className={styles.dropdownContainer}>
                <div className={styles.dropdown} id={styles.catDropdown}>
                    <input
                        type="checkbox"
                        id="dropdown-toggle-topics"
                        className={styles.dropdownToggle}
                    />
                    <label htmlFor="dropdown-toggle-topics" className={styles.dropdownButton}>
                        Topics
                        <span className={styles.dropdownArrow}>▼</span>
                    </label>
                    <div className={styles.dropdownMenu}>
                        {data.map((item) => (
                            <div key={item.category} className={styles.dropdownItem}>
                                <button onClick={() => onCategorySelect(item.category)}>
                                    {formatCategoryName(item.category)}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.dropdown}>
                    <input
                        type="checkbox"
                        id="dropdown-toggle-links"
                        className={styles.dropdownToggle}
                    />
                    <label htmlFor="dropdown-toggle-links" className={styles.dropdownButton}>
                        Quick links
                        <span className={styles.dropdownArrow}>▼</span>
                    </label>
                    <div className={styles.dropdownMenu}>
                        {selectedItem?.sources.map((source) => (
                            <p key={source.id} className={styles.linkDropdown}>
                                <a href={source.source} target="_blank" rel="noopener noreferrer">
                                <img
                                    src={source.favicon_url}
                                    alt={`link to ${source.title}`}
                                    width={30}
                                    className={styles.favicon}
                                />
                                    {source.title}
                                </a>
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}