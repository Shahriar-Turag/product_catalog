import { create } from 'zustand';

export interface Product {
	id: string;
	title: string;
	description: string;
	price: number;
	image: string;
	category?: string;
	liked: boolean;
	createdAt: string;
}

interface ProductStore {
	products: Product[];
	filter: 'all' | 'liked';
	categoryFilter: string;
	searchQuery: string;
	currentPage: number;
	itemsPerPage: number;
	setFilter: (filter: 'all' | 'liked') => void;
	setCategoryFilter: (category: string) => void;
	setSearchQuery: (query: string) => void;
	setCurrentPage: (page: number) => void;
	toggleLike: (id: string) => void;
	deleteProduct: (id: string) => void;
	addProduct: (product: Omit<Product, 'id' | 'liked' | 'createdAt'>) => void;
	updateProduct: (id: string, product: Partial<Product>) => void;
	getProduct: (id: string) => Product | undefined;
	getFilteredProducts: () => Product[];
	getCategories: () => string[];
}

export const useProductStore = create<ProductStore>((set, get) => ({
	products: [],
	filter: 'all',
	categoryFilter: 'all',
	searchQuery: '',
	currentPage: 1,
	itemsPerPage: 12,

	setFilter: (filter) =>
		set((state) => ({
			filter,
			currentPage: 1,
			// Reset category filter when changing main filter to avoid invalid selections
			categoryFilter: 'all',
		})),

	setCategoryFilter: (category) =>
		set({ categoryFilter: category, currentPage: 1 }),

	setSearchQuery: (query) => set({ searchQuery: query, currentPage: 1 }),

	setCurrentPage: (page) => set({ currentPage: page }),

	toggleLike: (id) =>
		set((state) => ({
			products: state.products.map((product) =>
				product.id === id
					? { ...product, liked: !product.liked }
					: product
			),
		})),

	deleteProduct: (id) =>
		set((state) => ({
			products: state.products.filter((product) => product.id !== id),
		})),

	addProduct: (productData) => {
		const newProduct: Product = {
			...productData,
			id: `product-${Date.now()}-${Math.random()
				.toString(36)
				.substr(2, 9)}`,
			liked: false,
			createdAt: new Date().toISOString(),
		};
		set((state) => ({
			products: [newProduct, ...state.products],
		}));
	},

	updateProduct: (id, productData) =>
		set((state) => ({
			products: state.products.map((product) =>
				product.id === id ? { ...product, ...productData } : product
			),
		})),

	getProduct: (id) => {
		return get().products.find((product) => product.id === id);
	},

	getFilteredProducts: () => {
		const { products, filter, categoryFilter, searchQuery } = get();
		let filtered = products;

		if (filter === 'liked') {
			filtered = filtered.filter((p) => p.liked);
		}

		if (categoryFilter !== 'all' && categoryFilter) {
			filtered = filtered.filter((p) => p.category === categoryFilter);
		}

		if (searchQuery.trim()) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter(
				(p) =>
					p.title.toLowerCase().includes(query) ||
					p.description.toLowerCase().includes(query) ||
					p.category?.toLowerCase().includes(query)
			);
		}

		return filtered;
	},

	getCategories: () => {
		const { products, filter } = get();
		// Get products based on current filter
		let filtered = products;
		if (filter === 'liked') {
			filtered = filtered.filter((p) => p.liked);
		}

		const categories = new Set<string>();
		filtered.forEach((p) => {
			if (p.category) {
				categories.add(p.category);
			}
		});
		return Array.from(categories).sort();
	},
}));
