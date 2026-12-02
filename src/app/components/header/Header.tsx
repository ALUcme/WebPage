import Hamburger from '@/app/components/hamburger/Hamburger'
import styles from './header.module.css'
export default function Header() {
    return(
        <header id={styles.header}>
          <div className={`${styles.leftcase} pointer`}>
            <a 
              href='https://github.com/ALUcme'
              className={styles.link}
            >ALUcme</a>
          </div>
          <div />
          <div>
            <Hamburger/>
          </div>
        </header>
    )
}