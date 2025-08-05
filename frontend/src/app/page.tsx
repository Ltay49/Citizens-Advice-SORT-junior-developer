import Content from "@/components/Content";
import styles from "./styling/Home.module.css"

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

export default async function Home() {

  let data: DataItem[] = [];
  let error = false;

  try {
    const res = await fetch("http://127.0.0.1:8000/data", {
      next: { revalidate: 0 },
    });

    if (!res.ok) throw new Error("Fetch failed");

    data = await res.json();
    if (data.length === 0) error = true;
  } catch (err) {
    error = true;
  }

  return (
    <div className={styles.mainContainer}>
        <Content data={data} error={error} />
    </div>
  );
}
