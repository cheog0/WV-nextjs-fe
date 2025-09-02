import { css } from '@emotion/react';
import styled from '@emotion/styled';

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
  color: #1a1a1a;
  margin: 0;
  cursor: pointer;

  &:hover {
    color: #333;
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
      color: #1a1a1a;
    }
  }
`;
