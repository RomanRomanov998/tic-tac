import React from 'react';
import PropTypes from 'prop-types';
import styles from '../../App.module.css';

function FieldLayout({ field, onCellClick }) {
	return (
		<div className={styles.fieldGrid}>
			{field.map((cell, idx) => (
				<button
					key={idx}
					className={styles.cellBtn}
					onClick={() => onCellClick(idx)}
				>
					{cell}
				</button>
			))}
		</div>
	);
}

FieldLayout.propTypes = {
	field: PropTypes.arrayOf(PropTypes.string).isRequired,
	onCellClick: PropTypes.func.isRequired,
};

export default FieldLayout;
