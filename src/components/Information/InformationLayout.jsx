import React from 'react';
import PropTypes from 'prop-types';
import styles from '../../App.module.css';

function InformationLayout({ currentPlayer, isGameEnded, isDraw }) {
	let text = '';
	if (isDraw) text = 'Ничья';
	else if (isGameEnded) text = `Победа: ${currentPlayer}`;
	else text = `Ходит: ${currentPlayer}`;

	return <div className={styles.status}>{text}</div>;
}

InformationLayout.propTypes = {
	currentPlayer: PropTypes.string.isRequired,
	isGameEnded: PropTypes.bool.isRequired,
	isDraw: PropTypes.bool.isRequired,
};

export default InformationLayout;
