import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';

// Animations
export const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const slideIn = keyframes`
  from {
    transform: translateX(-20px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

export const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

// Styled Components
export const Container = styled.div`
  font-family:
    'Noto Sans KR',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    sans-serif;
  color: #333;
  line-height: 1.6;
`;

export const Header = styled.header`
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: all 0.3s ease;
`;

export const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Logo = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #8b4513;
  margin: 0;
  cursor: pointer;

  &:hover {
    color: #a0522d;
    transition: color 0.3s ease;
  }
`;

export const NavLinks = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;

  li {
    cursor: pointer;
    color: #666;
    font-weight: 500;
    transition: color 0.3s ease;

    &:hover {
      color: #8b4513;
    }
  }
`;

export const HeroSection = styled.section`
  background: linear-gradient(135deg, #f8f6f0 0%, #f0ede5 100%);
  padding: 5rem 2rem;
  text-align: center;
  animation: ${fadeInUp} 1s ease-out;
`;

export const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export const HeroTitle = styled.h2`
  font-size: 3rem;
  font-weight: 300;
  color: #8b4513;
  margin-bottom: 1rem;
  animation: ${slideIn} 1s ease-out 0.2s both;

  span {
    font-weight: 700;
  }
`;

export const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
  animation: ${slideIn} 1s ease-out 0.4s both;
`;

export const CTAButton = styled.button`
  background: #8b4513;
  color: white;
  border: none;
  padding: 1rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 500;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: ${slideIn} 1s ease-out 0.6s both;

  &:hover {
    background: #a0522d;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(139, 69, 19, 0.3);
  }
`;

export const FeaturesSection = styled.section`
  padding: 5rem 2rem;
  background: white;
`;

export const SectionTitle = styled.h3`
  text-align: center;
  font-size: 2.5rem;
  color: #8b4513;
  margin-bottom: 3rem;
  font-weight: 300;
`;

export const FeaturesGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
`;

export const FeatureCard = styled.div<{ delay?: number }>`
  text-align: center;
  padding: 2rem;
  border-radius: 10px;
  background: #fafafa;
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.6s ease-out;
  animation-delay: ${props => props.delay || 0}s;
  animation-fill-mode: both;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
  }
`;

export const FeatureIcon = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #8b4513, #a0522d);
  border-radius: 50%;
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  animation: ${float} 3s ease-in-out infinite;
`;

export const ProductsSection = styled.section`
  padding: 5rem 2rem;
  background: #f8f6f0;
`;

export const ProductsGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
`;

export const ProductCard = styled.div<{ delay?: number }>`
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.6s ease-out;
  animation-delay: ${props => props.delay || 0}s;
  animation-fill-mode: both;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
`;

export const ProductImage = styled.div<{ bg?: string }>`
  height: 200px;
  background: ${props => props.bg || '#f0ede5'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #8b4513;
`;

export const ProductInfo = styled.div`
  padding: 1.5rem;

  h4 {
    font-size: 1.2rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 0.5rem;
  }

  p {
    color: #666;
    font-size: 0.9rem;
    margin-bottom: 1rem;
  }

  .price {
    font-size: 1.1rem;
    font-weight: 700;
    color: #8b4513;
  }
`;

export const ContactSection = styled.section`
  padding: 5rem 2rem;
  background: #8b4513;
  color: white;
  text-align: center;
`;

export const ContactContent = styled.div`
  max-width: 800px;
  margin: 0 auto;

  h3 {
    font-size: 2.5rem;
    font-weight: 300;
    margin-bottom: 1rem;
  }

  p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
  }
`;

export const ContactInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  .info-item {
    padding: 1.5rem;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    backdrop-filter: blur(10px);

    h4 {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
    }
  }
`;

export const Footer = styled.footer`
  background: #333;
  color: white;
  text-align: center;
  padding: 2rem;

  p {
    margin: 0;
    opacity: 0.8;
  }
`;
