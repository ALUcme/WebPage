'use clientS'
import { Disclaimer } from '@/app/constants/texts'
import TextBox from '../textbox/TextBox'
import styles from './Footer.module.css'
export default function Footer() {
    return(
        <footer id={styles.footer}>
            <TextBox Content={Disclaimer}/>
        </footer>
    )
}