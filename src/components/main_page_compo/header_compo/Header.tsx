'use client';

import React from 'react';
import { Header as StyledHeader, Nav, Logo, NavLinks } from './HeaderStyle';

function Header() {
  return (
    <StyledHeader>
      <Nav>
        <Logo>WoodValleta</Logo>
        <NavLinks>
          <li>홈</li>
          <li>제품</li>
          <li>소개</li>
          <li>문의</li>
        </NavLinks>
      </Nav>
    </StyledHeader>
  );
}

export default Header;
