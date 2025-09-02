'use client';

import React, { useState, useEffect } from 'react';
import { css } from '@emotion/react';
import {
  Container,
  Header,
  Nav,
  Logo,
  NavLinks,
  HeroSection,
  HeroContent,
  HeroTitle,
  HeroSubtitle,
  CTAButton,
  FeaturesSection,
  SectionTitle,
  FeaturesGrid,
  FeatureCard,
  FeatureIcon,
  ProductsSection,
  ProductsGrid,
  ProductCard,
  ProductImage,
  ProductInfo,
  ContactSection,
  ContactContent,
  ContactInfo,
  Footer,
} from './MainStyle';

// Main Component
const MainPage = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      name: '원목 다이닝 테이블',
      desc: '천연 원목으로 제작된 고급 다이닝 테이블',
      price: '350,000원',
      icon: '🍽️',
    },
    {
      name: '원목 서재 책상',
      desc: '학습과 업무에 최적화된 원목 책상',
      price: '280,000원',
      icon: '📚',
    },
    {
      name: '원목 침대 프레임',
      desc: '편안한 휴식을 위한 견고한 원목 침대',
      price: '450,000원',
      icon: '🛏️',
    },
    {
      name: '원목 수납장',
      desc: '실용적이고 아름다운 원목 수납가구',
      price: '220,000원',
      icon: '🗄️',
    },
    {
      name: '원목 의자 세트',
      desc: '편안함과 디자인을 겸비한 원목 의자',
      price: '180,000원',
      icon: '🪑',
    },
    {
      name: '원목 선반',
      desc: '공간 활용도를 높이는 원목 선반',
      price: '120,000원',
      icon: '📦',
    },
  ];

  return (
    <Container>
      <Header
        css={css`
          background: ${scrolled ? 'rgba(255,255,255,0.95)' : 'white'};
          backdrop-filter: ${scrolled ? 'blur(10px)' : 'none'};
        `}
      >
        <Nav>
          <Logo>WoodValleta</Logo>
          <NavLinks>
            <li>홈</li>
            <li>제품</li>
            <li>소개</li>
            <li>문의</li>
          </NavLinks>
        </Nav>
      </Header>

      <HeroSection>
        <HeroContent>
          <HeroTitle>
            자연이 주는 <span>따뜻함</span>
          </HeroTitle>
          <HeroSubtitle>
            우드발레타는 최고급 원목만을 사용하여
            <br />
            당신의 공간을 특별하게 만들어드립니다
          </HeroSubtitle>
          <CTAButton>제품 보러가기</CTAButton>
        </HeroContent>
      </HeroSection>

      <FeaturesSection>
        <SectionTitle>왜 우드발레타인가요?</SectionTitle>
        <FeaturesGrid>
          <FeatureCard delay={0}>
            <FeatureIcon>🌳</FeatureIcon>
            <h4>100% 천연 원목</h4>
            <p>
              화학 처리 없는 순수한 천연 원목만을 사용하여 건강하고 안전한
              가구를 제작합니다.
            </p>
          </FeatureCard>
          <FeatureCard delay={0.2}>
            <FeatureIcon>🔨</FeatureIcon>
            <h4>수작업 제작</h4>
            <p>
              숙련된 장인들이 하나하나 정성스럽게 수작업으로 제작하는 프리미엄
              가구입니다.
            </p>
          </FeatureCard>
          <FeatureCard delay={0.4}>
            <FeatureIcon>♻️</FeatureIcon>
            <h4>친환경 소재</h4>
            <p>
              지속가능한 산림에서 나온 원목을 사용하여 환경을 생각하는 가구를
              만듭니다.
            </p>
          </FeatureCard>
        </FeaturesGrid>
      </FeaturesSection>

      <ProductsSection>
        <SectionTitle>인기 제품</SectionTitle>
        <ProductsGrid>
          {products.map((product, index) => (
            <ProductCard key={index} delay={index * 0.1}>
              <ProductImage>{product.icon}</ProductImage>
              <ProductInfo>
                <h4>{product.name}</h4>
                <p>{product.desc}</p>
                <div className="price">{product.price}</div>
              </ProductInfo>
            </ProductCard>
          ))}
        </ProductsGrid>
      </ProductsSection>

      <ContactSection>
        <ContactContent>
          <h3>문의하기</h3>
          <p>
            원목 가구에 대한 궁금한 점이나 맞춤 제작 문의는 언제든 연락주세요.
          </p>
          <ContactInfo>
            <div className="info-item">
              <h4>📞 전화 문의</h4>
              <p>
                02-1234-5678
                <br />
                평일 9:00 - 18:00
              </p>
            </div>
            <div className="info-item">
              <h4>✉️ 이메일</h4>
              <p>
                info@woodvalleta.com
                <br />
                24시간 접수
              </p>
            </div>
            <div className="info-item">
              <h4>🏠 매장 방문</h4>
              <p>
                서울시 강남구 테헤란로 123
                <br />
                월-금 10:00-19:00
              </p>
            </div>
          </ContactInfo>
        </ContactContent>
      </ContactSection>

      <Footer>
        <p>
          &copy; 2025 WoodValleta. All rights reserved. | 원목 가구 전문 브랜드
        </p>
      </Footer>
    </Container>
  );
};

export default MainPage;
