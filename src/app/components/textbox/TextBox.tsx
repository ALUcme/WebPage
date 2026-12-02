import styles from './textbox.module.css'
interface TextBox {
    Title?: string,
    Content: string
    list?: boolean
    small?: boolean
}
export default function TextBox({Title, Content, list = false, small = false}:TextBox){
    return(
        <div>
            {Title && !small ? <h2 className='title'>{Title}</h2> : null}
            {Title && small ? <p className={styles.smallTitle}>{Title}</p> : null}
            {list?
                <p className={
                    small? `${styles.small} vin` 
                    : `${styles.content} vin`
                }>{Content}</p>
            :
                <p className={
                    small? `${styles.small} ${styles.text}` 
                    : `${styles.content} ${styles.text}`
                }>{Content}</p>
            }
        </div>
    )
}