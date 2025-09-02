'use client';

import React from 'react';
import {
  Container,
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
} from './MainStyle';
import Header from '@/components/main_page_compo/header_compo/Header';
import Products from '@/components/main_page_compo/product_compo/Products';
import Footer from '@/components/main_page_compo/footer_compo/Footer';

// Main Component
const MainPage = () => {
  const products = [
    {
      name: '2단 이동식 카트',
      desc: '다양한 용도로 활용 가능한 실용적인 이동식 카트',
      price: '89,000원',
      icon: '🛒',
    },
    {
      name: '심플 금속 행거',
      desc: '미니멀한 디자인의 실용적인 옷걸이',
      price: '45,000원',
      icon: '👕',
    },
    {
      name: '3단 이동식 카트',
      desc: '넉넉한 수납공간을 제공하는 3단 카트',
      price: '120,000원',
      icon: '📦',
    },
    {
      name: '원목 도마',
      desc: '천연 원목으로 제작된 프리미엄 도마',
      price: '35,000원',
      icon: '🔪',
    },
    {
      name: '원목 벤치',
      desc: '자연스러운 원목의 따뜻함을 느낄 수 있는 벤치',
      price: '180,000원',
      icon: '🪑',
    },
    {
      name: '3단 금속 선반',
      desc: '미니멀하고 실용적인 금속 선반',
      price: '75,000원',
      icon: '📚',
    },
    {
      name: '견고한 금속 선반',
      desc: '안정적인 구조의 다목적 금속 선반',
      price: '95,000원',
      icon: '🗄️',
    },
  ];

  return (
    <Container>
      <Header />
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
          <FeatureCard>
            <FeatureIcon>🌳</FeatureIcon>
            <h4>100% 천연 원목</h4>
            <p>
              화학 처리 없는 순수한 천연 원목만을 사용하여 건강하고 안전한
              가구를 제작합니다.
            </p>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>🔨</FeatureIcon>
            <h4>수작업 제작</h4>
            <p>
              숙련된 장인들이 하나하나 정성스럽게 수작업으로 제작하는 프리미엄
              가구입니다.
            </p>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>♻️</FeatureIcon>
            <h4>친환경 소재</h4>
            <p>
              지속가능한 산림에서 나온 원목을 사용하여 환경을 생각하는 가구를
              만듭니다.
            </p>
          </FeatureCard>
        </FeaturesGrid>
      </FeaturesSection>

      <Products products={products} />

      <Footer />
    </Container>
  );
};

export default MainPage;
