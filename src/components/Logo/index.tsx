import { Timer, TimerIcon } from 'lucide-react'
import styles from './styles.module.css';
type LogoProps = {
    children: React.ReactNode;
};
export function Logo() {
    return (<div>
        <a href="#" ><TimerIcon /></a>
    </div>)
}