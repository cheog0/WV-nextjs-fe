'use client';

import React, { useState } from 'react';
import {
  ProductsSection,
  SectionTitle,
  ProductsContainer,
  ProductsSlider,
  ProductCard,
  ProductImage,
  ProductInfo,
  SliderButton,
} from './ProductsStyle';

interface Product {
  name: string;
  desc: string;
  price: string;
  icon: string;
}

interface ProductsProps {
  products: Product[];
}

function Products({ products }: ProductsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 6; // 한 번에 보이는 제품 수
  const maxIndex = Math.max(0, products.length - itemsPerView);

  const nextSlide = () => {
    setCurrentIndex(prev => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex(prev => Math.max(prev - 1, 0));
  };

  const translateX = -currentIndex * (200 + 16); // 제품 너비 + 간격

  return (
    <ProductsSection>
      <SectionTitle>베스트 상품</SectionTitle>
      <ProductsContainer>
        {currentIndex > 0 && (
          <SliderButton direction="left" onClick={prevSlide}>
            ‹
          </SliderButton>
        )}

        <ProductsSlider translateX={translateX}>
          {products.map((product, index) => (
            <ProductCard key={index}>
              <ProductImage>{product.icon}</ProductImage>
              <ProductInfo>
                <h4>{product.name}</h4>
                <p>{product.desc}</p>
                <div className="price">{product.price}</div>
              </ProductInfo>
            </ProductCard>
          ))}
        </ProductsSlider>

        {currentIndex < maxIndex && (
          <SliderButton direction="right" onClick={nextSlide}>
            ›
          </SliderButton>
        )}
      </ProductsContainer>
    </ProductsSection>
  );
}

export default Products;
