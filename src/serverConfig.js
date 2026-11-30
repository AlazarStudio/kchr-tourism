// function serverConfig() {
// 	// const server = 'http://localhost:4000/api'
// 	const server = import.meta.env.VITE_API
// 	return server
// }

// export default serverConfig()


export const API = import.meta.env.VITE_API
export const UPLOAD = import.meta.env.VITE_UPLOAD

// Технические работы: публичная часть закрыта заглушкой, открыта только админка.
// Вернуть сайт — VITE_MAINTENANCE_MODE = "false" и пересборка.
export const MAINTENANCE = import.meta.env.VITE_MAINTENANCE_MODE === 'true'