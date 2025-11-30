import React from 'react';
import Game from './components/Game/Game';
import styles from './App.module.css';

function App() {
	return (
		<div className={styles.appWrapper}>
			<Game />
		</div>
	);
}

export default App;
