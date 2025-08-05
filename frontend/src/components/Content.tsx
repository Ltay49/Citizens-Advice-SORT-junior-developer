'use client'

import { useState, useEffect } from 'react';
import styles from '../app/styling/ContentStyling.module.css';
import Error from './Error';
import Selector from './Selector';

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

type Props = {
    data: DataItem[];
    error: boolean;
};

export default function Content({ data, error }: Props) {
    
    const [visibleContent, setVisibleContent] = useState<string | null>(null);

    useEffect(() => {
        if (data.length > 0 && !visibleContent) {
            setVisibleContent(data[0].category);
        }
    }, [data, visibleContent]);

    const formatCategoryName = (category: string) =>
        category.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

    const selectedItem = data.find(item => item.category === visibleContent);

    const handleCategorySelect = (category: string) => {
        setVisibleContent(category);
    };

    if (error) {
        return (
            <div className={styles.mainContainer}>
                <Error />
            </div>
        );
    }

    return (
        <div className={styles.card_container}>
            <div className={styles.container_left}>
                <Selector 
                    data={data}
                    visibleContent={visibleContent}
                    onCategorySelect={handleCategorySelect}
                />

                {selectedItem && (
                    <>
                        <div className={styles.sourceCard}>
                            <div className={styles.left}>
                                <h2 className={styles.catagoryText}>
                                    {formatCategoryName(selectedItem.category)}
                                </h2>
                                <div
                                    className={styles.content}
                                    dangerouslySetInnerHTML={{ __html: selectedItem.content }}
                                />
                            </div>
                            <div className={styles.border}></div>
                        </div>
                    </>
                )}
            </div>

            <div className={styles.container_right}>
                <div className={styles.quickLinksContainer}>
                    <p className={styles.quickLinksText}>Quick Links:</p>
                    {selectedItem?.sources.map((source) => (
                        <div key={source.id} className={styles.sourceLinks}>
                            <a href={source.source} target="_blank" rel="noopener noreferrer">
                                <img
                                    src={source.favicon_url}
                                    alt={`link to ${source.title}`}
                                    width={30}
                                    className={styles.favicon}
                                />
                                {source.title}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}