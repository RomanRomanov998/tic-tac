import React from 'react';
import PropTypes from 'prop-types';
import Information from '../Information/Information';
import Field from '../Field/Field';
import styles from '../../App.module.css';

function GameLayout({
	currentPlayer,
	isGameEnded,
	isDraw,
	field,
	onCellClick,
	onRestart,
}) {
	return (
		<div className={styles.gameWrapper}>
			<Information
				currentPlayer={currentPlayer}
				isGameEnded={isGameEnded}
				isDraw={isDraw}
			/>
			<Field field={field} onCellClick={onCellClick} />
			<button className={styles.restartBtn} onClick={onRestart}>
				Начать заново
			</button>
		</div>
	);
}

GameLayout.propTypes = {
	currentPlayer: PropTypes.string.isRequired,
	isGameEnded: PropTypes.bool.isRequired,
	isDraw: PropTypes.bool.isRequired,
	field: PropTypes.arrayOf(PropTypes.string).isRequired,
	onCellClick: PropTypes.func.isRequired,
	onRestart: PropTypes.func.isRequired,
};

export default GameLayout;
