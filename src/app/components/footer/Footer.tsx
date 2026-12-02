'use clientS'
import { Disclaimer } from '@/app/constants/texts'
import TextBox from '../textbox/TextBox'
import styles from './Footer.module.css'
import Web from '../web/Web'
export default function Footer() {
    return(
        <footer id={styles.footer}>
            <Web />
            <TextBox small={true} Title='Sobre el uso de IA' Content={Disclaimer}/>
        </footer>
    )
}