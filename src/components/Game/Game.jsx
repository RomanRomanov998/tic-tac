import React, { useState } from 'react';
import GameLayout from './GameLayout';
import { WIN_PATTERNS } from '../../constants/winPatterns';

function Game() {
	const [currentPlayer, setCurrentPlayer] = useState('X');
	const [isGameEnded, setIsGameEnded] = useState(false);
	const [isDraw, setIsDraw] = useState(false);
	const [field, setField] = useState(Array(9).fill(''));

	const handleCellClick = (index) => {
		if (field[index] !== '' || isGameEnded) return;

		const updatedField = [...field];
		updatedField[index] = currentPlayer;
		setField(updatedField);

		const isWinner = WIN_PATTERNS.some(([a, b, c]) => {
			return (
				updatedField[a] &&
				updatedField[a] === updatedField[b] &&
				updatedField[b] === updatedField[c]
			);
		});

		if (isWinner) {
			setIsGameEnded(true);
			return;
		}

		if (!updatedField.includes('')) {
			setIsDraw(true);
			setIsGameEnded(true);
			return;
		}

		setCurrentPlayer(currentPlayer === 'X' ? '0' : 'X');
	};

	const restartGame = () => {
		setCurrentPlayer('X');
		setIsGameEnded(false);
		setIsDraw(false);
		setField(Array(9).fill(''));
	};

	return (
		<GameLayout
			currentPlayer={currentPlayer}
			isGameEnded={isGameEnded}
			isDraw={isDraw}
			field={field}
			onCellClick={handleCellClick}
			onRestart={restartGame}
		/>
	);
}

export default Game;
