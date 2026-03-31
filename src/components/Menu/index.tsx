import { HistoryIcon, HouseIcon, SettingsIcon, SunIcon, MoonIcon } from 'lucide-react'
import styles from './styles.module.css'
import { useEffect, useState } from 'react';
type AvaliableThemes = 'dark' | 'light';
export function Menu(){
    //aqui farei meu hook interação com funções aqui
    const[theme, setTheme]=useState<AvaliableThemes>('dark');
    function handleThemeChange(
    event:React.MouseEvent<HTMLAnchorElement, MouseEvent>
    ){
        event.preventDefault();
        setTheme(prevTheme =>{
            const nextTheme = prevTheme === 'dark' ? 'light' : 'dark';
            return nextTheme;
        });
}
useEffect(()=>{
  document.documentElement.setAttribute('data-theme', theme);
    return()=>{
        console.log('O tema foi alterado para: ', Date.now());
    };
},[theme]);
  return (
    <nav className = {styles.menu}>
      <a className={styles.menuLink} href="#"
      aria-label="Ir para a home"
      title='Ir para a home'
      ><HouseIcon/></a>

      <a className={styles.menuLink} href="#"
      aria-label="Histórico"
      title='Histórico'><HistoryIcon/></a>

      <a className={styles.menuLink} href="#"
      aria-label="Configurações"
      title='Configurações'><SettingsIcon/></a>

      <a className={styles.menuLink} href="#"
      aria-label="Mudar Tema"
      title='Mudar Tema'
      onClick={handleThemeChange}
      >{theme === 'light' ? <MoonIcon /> : <SunIcon />}</a>
    </nav>
  );
}