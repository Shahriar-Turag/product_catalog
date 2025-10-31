'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useProductStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

const productSchema = z.object({
	title: z
		.string()
		.min(1, 'Название обязательно')
		.min(3, 'Название должно содержать минимум 3 символа'),
	description: z
		.string()
		.min(1, 'Описание обязательно')
		.min(10, 'Описание должно содержать минимум 10 символов'),
	price: z
		.string()
		.min(1, 'Цена обязательна')
		.refine(
			(val) => {
				const num = parseFloat(val);
				return !isNaN(num) && num > 0;
			},
			{ message: 'Цена должна быть положительным числом' }
		),
	image: z.string().url('Некорректный URL изображения'),
	category: z.string().optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

export default function CreateProductPage() {
	const router = useRouter();
	const { addProduct } = useProductStore();

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<ProductFormData>({
		resolver: zodResolver(productSchema),
	});

	const onSubmit = (data: ProductFormData) => {
		addProduct({
			title: data.title,
			description: data.description,
			price: parseFloat(data.price),
			image: data.image,
			category: data.category || undefined,
		});
		router.push('/products');
	};

	return (
		<div className='container mx-auto px-4 py-8 max-w-2xl'>
			<Button
				variant='ghost'
				onClick={() => router.push('/products')}
				className='mb-6'
			>
				<ArrowLeft className='mr-2 h-4 w-4' />
				Вернуться к каталогу
			</Button>

			<Card>
				<CardHeader>
					<CardTitle className='text-2xl'>
						Создать новый товар
					</CardTitle>
				</CardHeader>
				<CardContent>
					<form
						onSubmit={handleSubmit(onSubmit)}
						className='space-y-6'
					>
						<div className='space-y-2'>
							<Label htmlFor='title'>Название товара *</Label>
							<Input
								id='title'
								{...register('title')}
								placeholder='Введите название товара'
							/>
							{errors.title && (
								<p className='text-sm text-red-500'>
									{errors.title.message}
								</p>
							)}
						</div>

						<div className='space-y-2'>
							<Label htmlFor='description'>Описание *</Label>
							<textarea
								id='description'
								{...register('description')}
								placeholder='Введите описание товара'
								className='w-full min-h-[120px] px-3 py-2 text-sm border border-input bg-background rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring'
							/>
							{errors.description && (
								<p className='text-sm text-red-500'>
									{errors.description.message}
								</p>
							)}
						</div>

						<div className='space-y-2'>
							<Label htmlFor='price'>Цена (руб.) *</Label>
							<Input
								id='price'
								type='number'
								step='0.01'
								{...register('price')}
								placeholder='Введите цену'
							/>
							{errors.price && (
								<p className='text-sm text-red-500'>
									{errors.price.message}
								</p>
							)}
						</div>

						<div className='space-y-2'>
							<Label htmlFor='image'>URL изображения *</Label>
							<Input
								id='image'
								type='url'
								{...register('image')}
								placeholder='https://example.com/image.jpg'
							/>
							{errors.image && (
								<p className='text-sm text-red-500'>
									{errors.image.message}
								</p>
							)}
						</div>

						<div className='space-y-2'>
							<Label htmlFor='category'>Категория</Label>
							<Input
								id='category'
								{...register('category')}
								placeholder='Введите категорию (необязательно)'
							/>
							{errors.category && (
								<p className='text-sm text-red-500'>
									{errors.category.message}
								</p>
							)}
						</div>

						<div className='flex gap-4'>
							<Button
								type='button'
								variant='outline'
								onClick={() => router.push('/products')}
								className='flex-1'
							>
								Отмена
							</Button>
							<Button
								type='submit'
								disabled={isSubmitting}
								className='flex-1'
							>
								{isSubmitting ? 'Создание...' : 'Создать товар'}
							</Button>
						</div>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
