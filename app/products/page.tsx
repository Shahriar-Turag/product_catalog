'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useProductStore } from '@/lib/store';
import { mockProducts } from '@/lib/mock-data';
import { formatPrice } from '@/lib/format';
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Heart, Trash2, Search } from 'lucide-react';

export default function ProductsPage() {
	const router = useRouter();
	const {
		products,
		filter,
		categoryFilter,
		searchQuery,
		currentPage,
		itemsPerPage,
		setFilter,
		setCategoryFilter,
		setSearchQuery,
		setCurrentPage,
		toggleLike,
		deleteProduct,
		getFilteredProducts,
		getCategories,
	} = useProductStore();

	const [isClient, setIsClient] = useState(false);
	const [categorySelectOpen, setCategorySelectOpen] = useState(false);

	// Initialize store with mock data on mount
	useEffect(() => {
		setIsClient(true);
		if (products.length === 0) {
			useProductStore.setState({ products: mockProducts });
		}
	}, [products.length]);

	const filteredProducts = getFilteredProducts();
	const categories = useMemo(
		() => getCategories(),
		[products, filter, getCategories]
	);

	// Ensure categoryFilter is always valid before rendering Select
	// This prevents the DOM error by ensuring value is always valid
	const safeCategoryFilter = useMemo(() => {
		if (categoryFilter === 'all') return 'all';
		if (categories.includes(categoryFilter)) return categoryFilter;
		return 'all';
	}, [categoryFilter, categories]);

	// Sync invalid values back to store (after render to avoid conflicts)
	useEffect(() => {
		if (
			safeCategoryFilter !== categoryFilter &&
			safeCategoryFilter === 'all'
		) {
			setCategoryFilter('all');
		}
	}, [safeCategoryFilter, categoryFilter, setCategoryFilter]);

	// Close category select when filter changes to prevent DOM conflicts
	useEffect(() => {
		setCategorySelectOpen(false);
	}, [filter]);

	const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
	const startIndex = (currentPage - 1) * itemsPerPage;
	const paginatedProducts = filteredProducts.slice(
		startIndex,
		startIndex + itemsPerPage
	);

	const handleCardClick = (id: string, e: React.MouseEvent) => {
		const target = e.target as HTMLElement;
		if (!target.closest('button') && !target.closest('svg')) {
			router.push(`/products/${id}`);
		}
	};

	const handleDelete = (id: string, e: React.MouseEvent) => {
		e.stopPropagation();
		if (confirm('Вы уверены, что хотите удалить этот товар?')) {
			deleteProduct(id);
		}
	};

	if (!isClient) {
		return (
			<div className='container mx-auto px-4 py-8'>
				<div className='text-center'>Загрузка...</div>
			</div>
		);
	}

	return (
		<div className='container mx-auto px-4 py-8'>
			<div className='mb-8'>
				<h1 className='text-3xl font-bold mb-6'>Каталог товаров</h1>

				<div className='flex flex-col gap-4 mb-6'>
					<div className='flex flex-col sm:flex-row gap-4'>
						<div className='flex-1 relative'>
							<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4' />
							<Input
								type='text'
								placeholder='Поиск товаров...'
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className='pl-10'
							/>
						</div>

						<Select
							value={filter}
							onValueChange={(value: 'all' | 'liked') =>
								setFilter(value)
							}
						>
							<SelectTrigger className='w-full sm:w-[180px]'>
								<SelectValue placeholder='Фильтр' />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value='all'>Все товары</SelectItem>
								<SelectItem value='liked'>Избранное</SelectItem>
							</SelectContent>
						</Select>

						<Select
							value={safeCategoryFilter}
							onValueChange={(value) => setCategoryFilter(value)}
							open={categorySelectOpen}
							onOpenChange={setCategorySelectOpen}
							disabled={categories.length === 0}
						>
							<SelectTrigger className='w-full sm:w-[200px]'>
								<SelectValue placeholder='Категория' />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value='all'>
									Все категории
								</SelectItem>
								{categories.map((category) => (
									<SelectItem key={category} value={category}>
										{category}
									</SelectItem>
								))}
							</SelectContent>
						</Select>

						<Button onClick={() => router.push('/create-product')}>
							Добавить товар
						</Button>
					</div>
				</div>
			</div>

			{paginatedProducts.length === 0 ? (
				<div className='text-center py-12 text-gray-500'>
					<p className='text-lg'>Товары не найдены</p>
					{filter === 'liked' && (
						<p className='mt-2 text-sm'>
							Попробуйте изменить фильтр или добавить товары в
							избранное
						</p>
					)}
				</div>
			) : (
				<>
					<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8'>
						{paginatedProducts.map((product) => (
							<Card
								key={product.id}
								className='cursor-pointer hover:shadow-lg transition-shadow h-full flex flex-col'
								onClick={(e) => handleCardClick(product.id, e)}
							>
								<CardHeader className='p-0'>
									<div className='relative w-full h-48 bg-gray-100 rounded-t-lg overflow-hidden'>
										<img
											src={product.image}
											alt={product.title}
											className='w-full h-full object-cover'
											loading='lazy'
										/>
									</div>
								</CardHeader>
								<CardContent className='flex-1 flex flex-col p-4'>
									<div className='flex items-start justify-between mb-2'>
										<h3 className='font-semibold text-lg line-clamp-2 flex-1'>
											{product.title}
										</h3>
									</div>
									{product.category && (
										<Badge
											variant='secondary'
											className='mb-2 w-fit'
										>
											{product.category}
										</Badge>
									)}
									<p className='text-sm text-gray-600 line-clamp-3 mb-2 flex-1'>
										{product.description}
									</p>
									<p className='text-xl font-bold text-primary mt-auto'>
										{formatPrice(product.price)}
									</p>
								</CardContent>
								<CardFooter className='flex justify-between items-center p-4 pt-0'>
									<Button
										variant='ghost'
										size='icon'
										onClick={(e) => {
											e.stopPropagation();
											toggleLike(product.id);
										}}
										className={
											product.liked
												? 'text-red-500 hover:text-red-600'
												: ''
										}
									>
										<Heart
											className={`h-5 w-5 ${
												product.liked
													? 'fill-current'
													: ''
											}`}
										/>
									</Button>
									<Button
										variant='ghost'
										size='icon'
										onClick={(e) =>
											handleDelete(product.id, e)
										}
										className='text-red-500 hover:text-red-600 hover:bg-red-50'
									>
										<Trash2 className='h-5 w-5' />
									</Button>
								</CardFooter>
							</Card>
						))}
					</div>

					{totalPages > 1 && (
						<div className='flex justify-center items-center gap-2 mt-8'>
							<Button
								variant='outline'
								onClick={() =>
									setCurrentPage(Math.max(1, currentPage - 1))
								}
								disabled={currentPage === 1}
							>
								Назад
							</Button>
							<span className='text-sm text-gray-600'>
								Страница {currentPage} из {totalPages}
							</span>
							<Button
								variant='outline'
								onClick={() =>
									setCurrentPage(
										Math.min(totalPages, currentPage + 1)
									)
								}
								disabled={currentPage === totalPages}
							>
								Вперёд
							</Button>
						</div>
					)}
				</>
			)}
		</div>
	);
}
