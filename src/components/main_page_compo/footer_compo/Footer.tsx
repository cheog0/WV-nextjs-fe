'use client';

import React from 'react';
import {
  FooterContainer,
  BottomLinks,
  MainFooter,
  FooterColumn,
  Logo,
  FooterLinks,
  CompanyInfo,
  CustomerService,
} from './FooterStyle';

function Footer() {
  return (
    <FooterContainer>
      <MainFooter>
        <FooterColumn>
          <Logo>WoodValleta</Logo>
          <FooterLinks>
            <a href="#">고객센터</a>
            <a href="#">공지사항</a>
            <a href="#">1:1문의</a>
            <a href="#">제휴문의</a>
          </FooterLinks>
        </FooterColumn>

        <FooterColumn>
          <CompanyInfo>
            <p>상호명 : 우드발레타(주)</p>
            <p>대표: 김우드</p>
            <p>주소 : 서울 강남구 테헤란로 123</p>
            <p>(역삼동, 우드빌딩)</p>
            <p>사업자번호 : 123-45-67890</p>
            <p>통신판매업신고: 2024-서울강남-1234</p>
          </CompanyInfo>
        </FooterColumn>

        <FooterColumn>
          <CustomerService>
            <p>고객만족센터 : 02-1234-5678</p>
            <p>운영시간 : 평일 09:30~18:30 (주말, 공휴일 휴무)</p>
            <p>점심시간 12:30 ~ 13:30</p>
          </CustomerService>
        </FooterColumn>
      </MainFooter>
      <BottomLinks>
        <a href="#">About WoodValleta</a>
        <a href="#">채용공고</a>
        <a href="#">매장안내</a>
        <a href="#">이용약관</a>
        <a href="#">개인정보처리방침</a>
      </BottomLinks>
    </FooterContainer>
  );
}

export default Footer;
