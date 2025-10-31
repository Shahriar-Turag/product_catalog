'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useProductStore } from '@/lib/store';
import { formatPrice, formatDate } from '@/lib/format';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, ArrowLeft, Edit } from 'lucide-react';
import Link from 'next/link';

export default function ProductDetailPage() {
	const router = useRouter();
	const params = useParams();
	const id = params.id as string;

	const { getProduct, toggleLike, deleteProduct } = useProductStore();
	const [isClient, setIsClient] = useState(false);

	useEffect(() => {
		setIsClient(true);
	}, []);

	const product = getProduct(id);

	if (!isClient) {
		return (
			<div className='container mx-auto px-4 py-8'>
				<div className='text-center'>Загрузка...</div>
			</div>
		);
	}

	if (!product) {
		return (
			<div className='container mx-auto px-4 py-8'>
				<div className='text-center py-12'>
					<h1 className='text-2xl font-bold mb-4'>Товар не найден</h1>
					<Button onClick={() => router.push('/products')}>
						Вернуться к каталогу
					</Button>
				</div>
			</div>
		);
	}

	return (
		<div className='container mx-auto px-4 py-8 max-w-4xl'>
			<Button
				variant='ghost'
				onClick={() => router.push('/products')}
				className='mb-6'
			>
				<ArrowLeft className='mr-2 h-4 w-4' />
				Вернуться к каталогу
			</Button>

			<Card>
				<CardContent className='p-6'>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
						<div className='relative w-full h-96 bg-gray-100 rounded-lg overflow-hidden'>
							<img
								src={product.image}
								alt={product.title}
								className='w-full h-full object-cover'
								loading='lazy'
							/>
						</div>

						<div className='flex flex-col'>
							<div className='flex items-start justify-between mb-4'>
								<div className='flex-1'>
									<h1 className='text-3xl font-bold mb-2'>
										{product.title}
									</h1>
									{product.category && (
										<Badge
											variant='secondary'
											className='mb-4'
										>
											{product.category}
										</Badge>
									)}
								</div>
								<Button
									variant='ghost'
									size='icon'
									onClick={() => toggleLike(product.id)}
									className={
										product.liked
											? 'text-red-500 hover:text-red-600'
											: ''
									}
								>
									<Heart
										className={`h-6 w-6 ${
											product.liked ? 'fill-current' : ''
										}`}
									/>
								</Button>
							</div>

							<div className='mb-6'>
								<p className='text-4xl font-bold text-primary mb-4'>
									{formatPrice(product.price)}
								</p>
								<p className='text-gray-700 leading-relaxed whitespace-pre-wrap'>
									{product.description}
								</p>
							</div>

							<div className='mt-auto pt-4 border-t space-y-2'>
								<p className='text-sm text-gray-500'>
									<span className='font-medium'>
										Дата создания:
									</span>{' '}
									{formatDate(product.createdAt)}
								</p>
								<div className='flex gap-2'>
									<Button asChild className='flex-1'>
										<Link
											href={`/products/${product.id}/edit`}
										>
											<Edit className='mr-2 h-4 w-4' />
											Редактировать
										</Link>
									</Button>
									<Button
										variant='destructive'
										onClick={() => {
											if (
												confirm(
													'Вы уверены, что хотите удалить этот товар?'
												)
											) {
												deleteProduct(product.id);
												router.push('/products');
											}
										}}
									>
										Удалить
									</Button>
								</div>
							</div>
						</div>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
