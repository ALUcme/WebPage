import styles from './org.module.css';

interface OrgProps {
  name: string;
  link: string;
  repos: { text: string; linkref: string }[];
}

export default function Org({ name, link, repos }: OrgProps) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Organizacion:</h2>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.link} pointer`}
      >
        {name}
      </a>
      <ul className={styles.list}>
        {repos.map(({ text, linkref }) => (
          <li key={linkref}>
            <a
              href={linkref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              <span className="pointer">{text}</span>
              <span className={styles.badge}>Public</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}