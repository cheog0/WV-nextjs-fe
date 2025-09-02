import styled from '@emotion/styled';

export const FooterContainer = styled.footer`
  background: white;
  color: #1a1a1a;
  border-top: 1px solid #e0e0e0;
`;

export const BottomLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  padding: 1.5rem 2rem;
  border-bottom: 1px solid #e0e0e0;
  background: #f8f8f8;

  a {
    color: #1a1a1a;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.3s ease;

    &:hover {
      color: #666;
    }
  }
`;

export const MainFooter = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem;
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 3rem;
`;

export const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const Logo = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 1rem 0;
`;

export const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  a {
    color: #1a1a1a;
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.3s ease;

    &:hover {
      color: #666;
    }
  }
`;

export const CompanyInfo = styled.div`
  margin-top: 3.5rem;

  p {
    margin: 0 0 0.3rem 0;
    font-size: 0.85rem;
    color: #1a1a1a;
    line-height: 1.4;
  }
`;

export const CustomerService = styled.div`
  margin-top: 3.5rem;
  p {
    margin: 0 0 0.3rem 0;
    font-size: 0.85rem;
    color: #1a1a1a;
    line-height: 1.4;
  }
`;

// 추가 스타일
export const ConsumerProtection = styled.p`
  font-size: 0.8rem;
  color: #666;
  line-height: 1.4;
  margin: 1rem 0;
`;

export const EmployeeAuth = styled.a`
  color: #666;
  text-decoration: none;
  font-size: 0.85rem;
  transition: color 0.3s ease;

  &:hover {
    color: #1a1a1a;
  }
`;
