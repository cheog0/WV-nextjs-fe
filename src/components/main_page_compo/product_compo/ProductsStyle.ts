import styled from '@emotion/styled';

export const ProductsSection = styled.section`
  padding: 3rem 2rem;
  background: white;
  position: relative;
`;

export const SectionTitle = styled.h3`
  text-align: left;
  font-size: 1.8rem;
  color: #1a1a1a;
  margin-bottom: 2rem;
  font-weight: 600;
  width: 100%;
  margin-left: 1rem;
  margin-right: 1rem;
`;

export const ProductsContainer = styled.div`
  width: 100%;
  margin: 0 1rem;
  position: relative;
  overflow: hidden;
  padding: 0 50px; /* 좌우 버튼을 위한 패딩 추가 */
`;

export const ProductsSlider = styled.div<{ translateX: number }>`
  display: flex;
  transition: transform 0.3s ease;
  transform: translateX(${props => props.translateX}px);
  gap: 1rem;
`;

export const ProductCard = styled.div`
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 1px solid #f0f0f0;
  flex: 0 0 200px;
  min-width: 250px;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
  }
`;

export const ProductImage = styled.div<{ bg?: string }>`
  height: 120px;
  background: ${props => props.bg || '#f8f8f8'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #666;
  border-bottom: 1px solid #f0f0f0;
`;

export const ProductInfo = styled.div`
  padding: 0.75rem;

  h4 {
    font-size: 0.9rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 0.3rem;
    line-height: 1.2;
  }

  p {
    color: #666;
    font-size: 0.75rem;
    margin-bottom: 0.5rem;
    line-height: 1.3;
  }

  .price {
    font-size: 0.9rem;
    font-weight: 700;
    color: #1a1a1a;
  }
`;

export const SliderButton = styled.button<{ direction: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${props => (props.direction === 'left' ? 'left: -20px;' : 'right: -20px;')}
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: white;
  border: 1px solid #e0e0e0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  color: #666;
  transition: all 0.3s ease;
  z-index: 10;
  margin-left: 2rem;
  margin-right: 2rem;

  &:hover {
    background: #f8f8f8;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
