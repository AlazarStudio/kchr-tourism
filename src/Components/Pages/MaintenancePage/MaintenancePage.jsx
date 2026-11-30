import React from 'react'

import styles from './MaintenancePage.module.css'

// Заглушка на время техработ: сайт закрыт для всех, кроме авторизованных.
// Включается флагом VITE_MAINTENANCE_MODE (см. src/serverConfig.js).
function MaintenancePage() {
	return (
		<main className={styles.page}>
			<section className={styles.body}>
				<header className={styles.head}>
					<img className={styles.ornament} src='/images/left_pic.png' alt='' />
					<p className={styles.kicker}>Технические работы</p>
					<img
						className={styles.ornamentMirrored}
						src='/images/left_pic.png'
						alt=''
					/>
				</header>

				<h1 className={styles.title}>Сайт скоро вернётся</h1>

				<p className={styles.text}>
					Мы обновляем портал: проверяем и готовим материалы. Загляните чуть
					позже — приносим извинения за временные неудобства.
				</p>

				<div className={styles.progress} aria-hidden='true'>
					<span className={styles.progressBar} />
				</div>
			</section>
		</main>
	)
}

export default MaintenancePage
