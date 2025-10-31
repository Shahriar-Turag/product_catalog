import { Product } from './store';

export const mockProducts: Product[] = [
	{
		id: '1',
		title: 'Ноутбук MacBook Pro',
		description:
			'Мощный ноутбук для профессиональной работы с процессором M3 и дисплеем Retina. Идеален для дизайнеров и разработчиков.',
		price: 129990,
		image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
		category: 'Электроника',
		liked: false,
		createdAt: new Date().toISOString(),
	},
	{
		id: '2',
		title: 'Смартфон iPhone 15',
		description:
			'Новейший смартфон от Apple с камерой 48 МП и чипом A17 Pro. Отличная производительность и качество съемки.',
		price: 89990,
		image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500',
		category: 'Электроника',
		liked: false,
		createdAt: new Date().toISOString(),
	},
	{
		id: '3',
		title: 'Наушники AirPods Pro',
		description:
			'Беспроводные наушники с активным шумоподавлением и пространственным звуком. Отличное качество звука.',
		price: 24990,
		image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500',
		category: 'Аудио',
		liked: false,
		createdAt: new Date().toISOString(),
	},
	{
		id: '4',
		title: 'Умные часы Apple Watch',
		description:
			'Фитнес-трекер с мониторингом здоровья, GPS и водонепроницаемостью. Отслеживание тренировок и активности.',
		price: 34990,
		image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
		category: 'Гаджеты',
		liked: false,
		createdAt: new Date().toISOString(),
	},
	{
		id: '5',
		title: 'Планшет iPad Air',
		description:
			'Многофункциональный планшет для работы и развлечений. Поддержка Apple Pencil и клавиатуры Magic Keyboard.',
		price: 59990,
		image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
		category: 'Электроника',
		liked: false,
		createdAt: new Date().toISOString(),
	},
	{
		id: '6',
		title: 'Камера Canon EOS R6',
		description:
			'Профессиональная беззеркальная камера для фотографии и видеосъемки. Отличное качество изображения и видео 4K.',
		price: 189990,
		image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500',
		category: 'Фото и видео',
		liked: false,
		createdAt: new Date().toISOString(),
	},
];
