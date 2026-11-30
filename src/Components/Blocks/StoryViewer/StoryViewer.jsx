import { useEffect, useMemo, useState } from 'react'
import Stories from 'react-insta-stories'

import styles from './StoryViewer.module.css'

const STORY_DURATION = 5000

// Кадр как в сторис Instagram: сама картинка вписана целиком (contain), а под ней
// размытая копия того же кадра — фон заполняет вертикальный экран без обрезки.
function StoryImage({ story }) {
	return (
		<div className={styles.frame}>
			<img
				className={styles.backdrop}
				src={story.url}
				alt=''
				aria-hidden='true'
				draggable={false}
			/>
			<img className={styles.photo} src={story.url} alt='' draggable={false} />
		</div>
	)
}

function StoryViewer({ stories, onClose }) {
	const [ready, setReady] = useState(false)

	// Предзагружаем кадры: без этого на каждой сторис мелькал чёрный экран,
	// пока библиотека ждала onLoad, — отсюда и дёрганность.
	useEffect(() => {
		let cancelled = false
		Promise.all(
			stories.map(
				story =>
					new Promise(resolve => {
						const img = new Image()
						img.onload = img.onerror = () => resolve()
						img.src = story.url
					})
			)
		).then(() => {
			if (!cancelled) setReady(true)
		})

		return () => {
			cancelled = true
		}
	}, [stories])

	// Пока просмотр открыт, страница под ним не прокручивается
	useEffect(() => {
		const previous = document.body.style.overflow
		document.body.style.overflow = 'hidden'

		const onKeyDown = event => {
			if (event.key === 'Escape') onClose()
		}
		document.addEventListener('keydown', onKeyDown)

		return () => {
			document.body.style.overflow = previous
			document.removeEventListener('keydown', onKeyDown)
		}
	}, [onClose])

	const prepared = useMemo(
		() =>
			stories.map(story => ({
				url: story.url,
				duration: STORY_DURATION,
				content: StoryImage
			})),
		[stories]
	)

	// Клик по затемнению вокруг кадра закрывает просмотр (как в вебе у Instagram)
	const handleOverlayClick = event => {
		if (event.target === event.currentTarget) onClose()
	}

	return (
		<div className={styles.storyViewerOverlay} onClick={handleOverlayClick}>
			<div className={styles.storyViewerContainer}>
				{ready ? (
					<Stories
						stories={prepared}
						defaultInterval={STORY_DURATION}
						width='100%'
						height='100%'
						preloadCount={4}
						keyboardNavigation
						onAllStoriesEnd={onClose}
						storyInnerContainerStyles={{ background: '#000' }}
						progressContainerStyles={{ padding: '10px 10px 0' }}
						progressStyles={{ background: '#fff', borderRadius: 2 }}
						progressWrapperStyles={{
							background: 'rgba(255, 255, 255, 0.35)',
							height: 3,
							borderRadius: 2
						}}
					/>
				) : (
					<div className={styles.loading}>
						<span className={styles.spinner} />
					</div>
				)}

				<button
					type='button'
					className={styles.closeButton}
					onClick={onClose}
					aria-label='Закрыть'
				>
					<img src='/images/stories_exit.png' alt='' />
				</button>
			</div>
		</div>
	)
}

export default StoryViewer
