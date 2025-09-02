import styled from '@emotion/styled';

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

export const HeroSection = styled.section`
  background: linear-gradient(135deg, #f8f6f0 0%, #f0ede5 100%);
  padding: 5rem 2rem;
  text-align: center;
`;

export const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export const HeroTitle = styled.h2`
  font-size: 3rem;
  font-weight: 300;
  color: #1a1a1a;
  margin-bottom: 1rem;

  span {
    font-weight: 700;
  }
`;

export const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
`;

export const CTAButton = styled.button`
  background: #1a1a1a;
  color: white;
  border: none;
  padding: 1rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 500;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #333;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(26, 26, 26, 0.3);
  }
`;

export const FeaturesSection = styled.section`
  padding: 5rem 2rem;
  background: white;
`;

export const SectionTitle = styled.h3`
  text-align: center;
  font-size: 2.5rem;
  color: #1a1a1a;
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

export const FeatureCard = styled.div`
  text-align: center;
  padding: 2rem;
  border-radius: 10px;
  background: #fafafa;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
  }
`;

export const FeatureIcon = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #1a1a1a, #333);
  border-radius: 50%;
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
`;
