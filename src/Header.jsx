import styles from './Header.module.css';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const employeeName = user?.employeeName || 'ユーザー';

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <header className={styles.header}>
      <div className={styles.user}>ユーザー: {employeeName}</div>
      <button className={styles.logout} onClick={handleLogout}>ログアウト</button>
    </header>
  );
};

export default Header;
